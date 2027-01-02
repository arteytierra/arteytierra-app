/**
 * Qué crece y qué se cultiva donde está el predio, para el asistente.
 *
 * Es lo que contesta «qué me conviene plantar». Hasta el 02/01/2027 el contrato
 * hablaba de «lo que el catálogo sabe de la ecorregión» y el contexto no lo
 * traía: el asistente, sin nada con qué contestar, mandaba a dibujar la huerta.
 *
 * No calcula nada nuevo. Junta la ficha que muestra el panel de Contexto, la
 * lista de cultivos del calendario (`bloqueEcorregion`), la deriva climática y
 * lo mapeado en Entorno, cada cosa con su módulo.
 *
 * ## Qué plan lee qué
 *
 * Los cultivos salen del clima, que tienen todos. La ecorregión y su ficha son
 * de `analisis.contexto`: sin ese plan no se consultan, igual que en la pantalla.
 *
 * ## Las coordenadas se usan acá y no viajan
 *
 * Sirven para buscar la ecorregión. Al modelo le llega el nombre y no el punto,
 * que es lo que promete la política de privacidad; por lo mismo, de lo que hay
 * alrededor se dice qué es y no a qué distancia ni hacia dónde.
 */
import type { InformeData } from '../informe';
import type { Plan } from '../entitlements';
import { can } from '../entitlements';
import { centroide } from '../clima';
import { resolverBioma } from '../contexto';
import type { Ecorregion } from '../ecorregiones';
import { ecorregionDelPuntoServidor } from '../ecorregionServidor';
import { bloqueEcorregion, LABEL_ROL, type EvaluacionEspecie } from '../especies';
import { fichaClimaFuturo } from '../climaFuturo';
import { cantidadTexto, titulo, RADIO_CULTIVO_KM } from '../contextoActual';
import { paraLeer, textoDeAviso, textoDeParrafo } from '../aviso';

/** La ecorregión, o por qué no está. */
export type EcorregionDelPredio =
  | { estado: 'ok'; eco: Ecorregion }
  | { estado: 'no_se_pudo' }
  | { estado: 'otro_plan' };

const VIGENCIA = {
  en_uso: 'se practica hoy',
  en_retroceso: 'se está perdiendo',
  historica: 'histórica, hoy abandonada',
} as const;

function centroDe(informe: InformeData): { lat: number; lng: number } | null {
  if (!Array.isArray(informe.mojones) || informe.mojones.length < 3) return null;
  const c = centroide(informe.mojones);
  return Number.isFinite(c.lat) && Number.isFinite(c.lng) ? c : null;
}

/** Consulta la ecorregión. Queda guardada un año, así que casi nunca sale a la red. */
export async function ecorregionDelPredio(informe: InformeData, plan: Plan): Promise<EcorregionDelPredio> {
  if (!can(plan, 'analisis.contexto')) return { estado: 'otro_plan' };
  const c = centroDe(informe);
  if (!c) return { estado: 'no_se_pudo' };
  const r = await ecorregionDelPuntoServidor(c.lat, c.lng);
  return r.ok ? { estado: 'ok', eco: r.eco } : { estado: 'no_se_pudo' };
}

const renglon = (e: EvaluacionEspecie) =>
  `- ${e.especie.nombre} (${LABEL_ROL[e.especie.rol].toLowerCase()}): `
  + textoDeParrafo(e.razon.map(a => paraLeer(a)));

/** Los bloques de texto. Vacío si falta la clase climática, que es de donde sale todo. */
export function bloquesDelTerritorio(informe: InformeData, donde: EcorregionDelPredio): string[] {
  const clima = informe.clima;
  const c = centroDe(informe);
  if (!clima?.koppen || !c) return [];

  const bloques: string[] = [];
  const res = resolverBioma(clima.koppen, c.lat, c.lng, informe.topo?.elev_media,
    donde.estado === 'ok' ? donde.eco : null);
  const ficha = res.ficha;

  if (donde.estado === 'otro_plan') {
    bloques.push('# El ecosistema del lugar\nLa ecorregión, sus saberes y sus prácticas no están en el plan de esta '
      + 'persona, así que no los tenés: si te los piden, decilo y no los completes de memoria.');
  } else if (ficha) {
    bloques.push([
      '# El ecosistema del lugar',
      `${res.titulo}${res.ecorregion ? ` — ecorregión ${res.ecorregion.eco_name}` : ''}. ${ficha.resumen}`,
      donde.estado === 'no_se_pudo'
        ? 'OJO: no se pudo consultar la ecorregión; esta ficha se eligió por el clima y puede no ser la del lugar. Decilo si la usás.'
        : '',
      res.aviso ? textoDeAviso(res.aviso) : '',
      `Vegetación: ${ficha.vegetacion}`,
      `Suelos de la región (no los del predio): ${ficha.suelos}`,
      ficha.especies.length ? `Flora nativa, lo que crece sin que nadie lo plante: ${ficha.especies.join(', ')}.` : '',
      ...ficha.saberes.map(s => `Saber de ${s.cultura}: ${s.practicas}`),
      ...(ficha.practicas ?? []).map(p =>
        `Práctica documentada en la región — ${p.practica} (${p.periodo}; ${VIGENCIA[p.vigencia]}): ${p.detalle}`),
      'Módulo: contexto ecológico (RESOLVE Ecoregions 2017 y la ficha de acequia). '
      + 'Describe la región, no el predio.',
    ].filter(Boolean).join('\n'));
  }

  const cultivos = bloqueEcorregion(clima.meses, clima.koppen.codigo, ficha?.cultivos, ficha?.sinCultivos);
  if (cultivos) {
    const van = cultivos.evaluadas.filter(e => e.viable);
    const noVan = cultivos.evaluadas.filter(e => !e.viable);
    bloques.push([
      '# Qué se cultiva acá, evaluado contra el clima del predio',
      cultivos.origen === 'ficha'
        ? 'La lista es la de cultivos documentados para este ecosistema.'
        : textoDeParrafo(cultivos.aviso),
      van.length ? 'Van con este clima:' : 'Ninguno de la lista va con este clima.',
      ...van.map(renglon),
      ...(noVan.length ? ['No van, y por qué:', ...noVan.map(renglon)] : []),
      ...(cultivos.tambienPorClima.length
        ? ['No están documentados acá, pero el clima los permite, que es más flojo:',
           ...cultivos.tambienPorClima.map(renglon)]
        : []),
      'Módulo: calendario y especies (lib/especies.ts). Mira frío, calor y agua, con los '
      + 'promedios del mes. NO mira el suelo, ni las heladas de un año malo, ni el mercado, ni '
      + 'cuánto rinde. El riego está en milímetros sobre la superficie que se plante.',
    ].filter(Boolean).join('\n'));
  }

  const alrededor = informe.entorno?.contexto_actual;
  if (alrededor?.consultado) {
    const suyos = alrededor.presencias.filter(p => p.clase === 'cultivo');
    bloques.push([
      '# Qué se cultiva alrededor hoy',
      ...(suyos.length
        ? suyos.map(p => `- ${textoDeAviso(titulo(p))}: ${textoDeAviso(cantidadTexto(p))}`)
        : ['No hay cultivos mapeados. Eso no quiere decir que no los haya.']),
      `Módulo: entorno, sobre OpenStreetMap, a ${RADIO_CULTIVO_KM} km. Es lo que alguien mapeó, `
      + 'no un censo: no alcanza para decir qué es lo que MÁS se cultiva.',
    ].join('\n'));
  }

  const futuro = fichaClimaFuturo(clima.koppen, clima.koppen_deriva);
  if (futuro) {
    bloques.push([
      '# Hacia dónde va el clima',
      futuro.estable
        ? `La clase climática no cambia: sigue ${futuro.presente.codigo} en 2071-2099.`
        : `Pasa de ${futuro.presente.codigo} (${futuro.presente.descripcion}) a ${futuro.futuro.codigo} (${futuro.futuro.descripcion}) en 2071-2099.`,
      futuro.queCambia ?? '',
      ...futuro.consecuencias.map(x => `- ${x}`),
      'Módulo: clima futuro (Beck et al. 2023, SSP2-4.5). Es un escenario, no un pronóstico; '
      + 'importa para lo que se planta a veinte o treinta años.',
    ].filter(Boolean).join('\n'));
  }

  return bloques;
}
