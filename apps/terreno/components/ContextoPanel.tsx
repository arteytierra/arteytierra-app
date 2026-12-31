'use client';

/**
 * El contexto del predio: qué lugar es, qué se hizo acá, quién vive acá y a
 * qué se parece en el mundo.
 *
 * ── Las tres clases de texto sin traducir, y sólo una es una deuda ─────────
 *
 * Es el único panel donde la **cáscara** y el **contenido** se tocan en la
 * misma pantalla, y por eso es el primero que tuvo que decidir qué dice la
 * pantalla cuando el marco habla portugués y lo de adentro no. La respuesta
 * empieza por no tratar como una sola cosa a tres que son distintas.
 *
 * 1. **Nombres propios.** «Mapuche», «Qom», «Santiago del Estero»,
 *    «Lés-nordeste», el `eco_name` de RESOLVE, el nombre de cada organismo y
 *    de cada ley. No se traducen en ninguna fase y **no llevan marca**: nadie
 *    espera leer «Mapuche» en portugués, y marcarlo sería ruido.
 * 2. **Citas.** La pregunta que hizo un censo —«{paisNac.pregunta}»—, el
 *    nombre del operativo y la frase textual que Statistics Canada exige en
 *    cualquier producto derivado. Tampoco se traducen, y **tampoco son una
 *    deuda**: traducir la pregunta que hizo un censo sería falsificar la
 *    fuente. Van entre comillas, y las comillas **son** la marca. Lo que
 *    escribimos nosotros alrededor —a quién se le preguntó, qué dice la
 *    licencia, por qué falta el dato local, qué no dice el número— sí se
 *    traduce.
 * 3. **Contenido pendiente.** La ficha de la ecorregión —vegetación, fauna,
 *    suelos, especies—, las prácticas fechadas, los saberes y los análogos del
 *    mundo. Es prosa que escribimos nosotros, se va a traducir, y hoy no está:
 *    son las ~158.000 palabras del renglón de contenido del plan. **Ésta es la
 *    única que lleva marca**, porque es la única donde el silencio se lee como
 *    una falla.
 *
 * La marca es un «ES» chico al lado del título de la sección, con la
 * explicación en su `title`, más una oración en la nota al pie. Sólo aparece
 * cuando el idioma no es el de la casa: en castellano no hay nada que avisar.
 * Y va por sección y no por párrafo porque, en una columna de 300 px que
 * scrollea, seis marcas se leen como seis disculpas.
 *
 * ── Lo que no lleva marca y tampoco se traduce todavía ─────────────────────
 *
 * Los números. `formatearNumero` sin `locale` escribe con las reglas de
 * es-AR, y eso es un pendiente de la fase 1 repartido en 376 llamadas, no de
 * este panel. Para el portugués no se nota —pt-BR separa los miles con punto
 * y el decimal con coma, igual que el castellano—; el día que haya inglés,
 * cada cifra de este panel va a estar mal, y por mil.
 */

import { formatearNumero, reescribirNumero } from '@arteytierra/i18n/numeros';
import { DEFAULT_LOCALE } from '@arteytierra/i18n/config';
import { useState } from 'react';
import { Leaf, Sprout, Users, Globe2, ExternalLink, Cloud, BookOpen, Bird, Mountain, Compass, AlertTriangle, MapPin, History, Landmark } from 'lucide-react';
import { centroide, type DatosClima } from '@/lib/clima';
import { resolverBioma, analogosDeKoppen } from '@/lib/contexto';
import { fichaClimaFuturo } from '@/lib/climaFuturo';
import { ATRIBUCION_RESOLVE } from '@/lib/ecorregiones';
import { Cautela } from './Cautela';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { MarcaCastellano } from '@/components/MarcaCastellano';
import { useEcorregion } from '@/lib/useEcorregion';
import { useSaberes } from '@/lib/useSaberes';
import {
  registroDelPunto, censoDelPunto, censoChilenoDelPunto, censoParaguayoDelPunto,
  censoPeruanoDelPunto, censoBrasilenoDelPunto, censoMexicanoDelPunto,
  porcentaje, pueblosDestacados, pueblosDelDepartamentoPy, pueblosDeLocalidadPy,
  localidadesDestacadas, lenguasDelDepartamentoPe,
  FECHA_REGISTRO_AR, FUENTE_REGISTRO_AR, MAPA_INAI, FUENTE_CENSO_2022,
  FUENTE_CENSO_2024_CL, REGISTRO_CL_FALTANTE, PORCENTAJE_PAIS_CL,
  FUENTE_CENSO_2022_PY, REGISTRO_PY_FALTANTE, PORCENTAJE_PAIS_PY,
  FUENTE_CENSO_2017_PE, REGISTRO_PE_FALTANTE, PORCENTAJE_PAIS_PE,
  FUENTE_CENSO_2022_BR, REGISTRO_BR_FALTANTE, PORCENTAJE_PAIS_BR, municipiosDestacadosBr,
  FUENTE_CENSO_2020_MX, REGISTRO_MX_FALTANTE, PORCENTAJE_PAIS_MX, municipiosDestacadosMx,
  FUENTE_CENSO_2018_GT, REGISTRO_GT_FALTANTE, PORCENTAJES_PAIS_GT, ROTULO_PUEBLO_GT,
  censoGuatemaltecoDelPunto, municipiosDestacadosGt, comunidadesDestacadasGt, puebloMayorGt,
  hayDatoDePueblos,
} from '@/lib/pueblosOriginarios';
import { paisNacionalDelPunto, porcentajeNacional } from '@/lib/pueblosOriginariosNacional';
import { CENSO_PAIS } from '@/lib/censoIndigena2022Ar';
import { CENSO_CL_PAIS } from '@/lib/censoIndigena2024Cl';
import { CENSO_PY_PAIS } from '@/lib/censoIndigena2022Py';
import { CENSO_PE_PAIS } from '@/lib/censoIndigena2017Pe';
import { CENSO_BR_PAIS } from '@/lib/censoIndigena2022Br';
import { CENSO_MX_PAIS, AUTOADSCRIPCION_MX } from '@/lib/censoIndigena2020Mx';
import { CENSO_GT_PAIS } from '@/lib/censoIndigena2018Gt';
import type { DatosTopografia } from '@/lib/topografia';
import type { Mojon } from '@/lib/types';
import type { Ubicacion } from '@/lib/entorno';
import type { VigenciaPractica } from '@/lib/biomaTipos';

interface Props {
  mojones:    Mojon[];
  datosClima: DatosClima | null;
  datosTopo:  DatosTopografia | null;
  /** La resuelve el análisis de Entorno con Nominatim. `null` hasta que se corra. */
  ubicacion:  Ubicacion | null;
  onIrAClima: () => void;
}

export function ContextoPanel({ mojones, datosClima, datosTopo, ubicacion, onIrAClima }: Props) {
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  // El mismo caso legítimo de `useLocale()` que `MarcaCastellano`: la nota al
  // pie habla *de* un texto que no se tradujo, y en castellano no existe.
  const locale = useLocale();
  const enOtroIdioma = locale !== DEFAULT_LOCALE;
  // La ecorregión se pide antes de los cortes de arriba porque es un hook y no
  // puede quedar detrás de un return condicional.
  const listo = mojones.length >= 3;
  const centro = listo ? centroide(mojones) : null;
  const { eco, resolviendo: resolviendoEco } = useEcorregion(centro?.lat ?? null, centro?.lng ?? null);
  // Los saberes territoriales no salen de la ficha: se activan por polígono.
  // Devuelve [] en casi todo el planeta y eso no es una falla. Espera a que la
  // ecorregión se asiente porque la compuerta del saber usa el ECO_ID.
  // Cuál de las cuatro fichas se está mirando. Va acá arriba con el resto de
  // los hooks: abajo hay tres salidas tempranas y un hook no puede quedar
  // detrás de un return.
  const [pestanaElegida, setPestanaElegida] = useState<PestanaContexto>('ecosistema');

  const saberesTerritorio = useSaberes(centro?.lat ?? null, centro?.lng ?? null, {
    ecoId: eco?.eco_id,
    listo: !resolviendoEco,
  });

  if (!listo || !centro) {
    return (
      <div className="text-center py-8 px-4">
        <Leaf className="w-8 h-8 text-moss-700/40 mx-auto mb-2" />
        <p className="text-xs text-ink-700/50 leading-relaxed">
          {t('Trazá al menos 3 mojones para identificar el ecosistema y los saberes de la región.')}
        </p>
      </div>
    );
  }

  if (!datosClima?.koppen) {
    return (
      <div className="text-center py-8 px-4 space-y-3">
        <Cloud className="w-8 h-8 text-moss-700/40 mx-auto" />
        <p className="text-xs text-ink-700/50 leading-relaxed">
          {t('El contexto se deriva de la clasificación climática. Cargá primero los datos de clima.')}
        </p>
        <button
          onClick={onIrAClima}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors"
        >
          <Cloud className="w-3 h-3" /> {t('Ir a Clima')}
        </button>
      </div>
    );
  }

  const elev = datosTopo?.elev_media;

  /**
   * Hasta que la ecorregión no se asiente no hay ecosistema que nombrar.
   *
   * Sin ella `resolverBioma` arma la ficha por la heurística Köppen, y esa
   * ficha se mostraba entera —nombre, vegetación, fauna, suelos, saberes—
   * durante el segundo que tardaba la consulta. En Sorata el predio decía
   * "Puna y altoandino" y después pasaba a "Puna húmeda central": dos
   * ecosistemas distintos, los dos con cara de definitivos, y el segundo
   * además con otra lista de especies y sin la sección de saberes. Un dato
   * provisorio que no se anuncia como provisorio es un dato equivocado.
   *
   * Lo que sí está firme desde el principio es la clase climática: sale del
   * mapa de Köppen y no depende de esta consulta. Se muestra, y el resto
   * espera. Cuando la ecorregión falla, `resolverBioma` devuelve el respaldo
   * por Köppen con su aviso, que es un estado final y sí se muestra.
   */
  if (resolviendoEco) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl p-3 text-bone-50 bg-moss-700">
          <div className="flex items-start gap-2">
            <Globe2 className="w-6 h-6 shrink-0 animate-pulse text-bone-50/80" />
            <div>
              <p className="text-[10px] uppercase tracking-wide text-bone-50/70">{t('Ecosistema de base')}</p>
              <p className="text-base font-bold leading-tight">{t('Identificando la ecorregión…')}</p>
              <p className="text-xs text-bone-50/90 mt-0.5">
                {t('El ecosistema del predio sale de su ecorregión, no del clima. Un segundo.')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-bone-50/20 text-[10px] text-bone-50/80">
            <span className="font-mono font-bold">{datosClima.koppen.codigo}</span>
            <span>· {t(datosClima.koppen.descripcion)}</span>
            {elev !== undefined && <span className="ml-auto flex items-center gap-0.5"><Mountain className="w-3 h-3" />{formatearNumero(Math.round(elev), locale)} m</span>}
          </div>
        </div>
        <div className="space-y-2" aria-hidden>
          {[0, 1, 2].map(i => (
            <div key={i} className="h-14 rounded-xl border border-bone-200 bg-white/70 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const bioma = resolverBioma(datosClima.koppen, centro.lat, centro.lng, elev, eco);
  const ficha = bioma.ficha;
  const color = ficha?.color ?? '#5b6b52'; // sin ficha: verde neutro de marca
  // Las inyecta fichaPorId desde lib/practicasHistoricas.ts; la ficha generada
  // nunca las trae. Vacío es el estado normal mientras se releva el resto.
  const practicas = ficha?.practicas ?? [];
  const analogos = analogosDeKoppen(datosClima.koppen);
  // Qué pueblos tienen comunidades registradas acá. No sale de la ecorregión ni
  // del clima: sale de la provincia y el departamento, que los resuelve el
  // análisis de Entorno. Argentina por ahora.
  const registro = registroDelPunto(ubicacion);
  // La otra mitad de la misma pregunta: cuánta gente se reconoce indígena o
  // descendiente donde está el predio. Sale del Censo 2022 y no del registro,
  // así que puede haber personas donde no hay comunidades inscriptas.
  const censo = censoDelPunto(ubicacion);
  // El censo tiene cola larga —en Salta hay pueblos con una sola persona—, así
  // que se muestran los más numerosos y el resto se resume. Se calcula acá para
  // no meter la decisión en el JSX.
  const censoPueblos = censo.estado === 'con_censo' ? pueblosDestacados(censo.provincia.pueblos) : null;
  // Chile, que entra con una sola de las dos fuentes: el censo del INE está y
  // el registro de CONADI no, porque su única copia abierta no declara
  // licencia. Cada país se resuelve con su propia tabla y sus propias palabras.
  const censoCl = censoChilenoDelPunto(ubicacion);
  const censoClPueblos = censoCl.estado === 'con_censo' ? pueblosDestacados(censoCl.region.pueblos) : null;
  // Paraguay, también con una sola fuente y por otro motivo: el registro del
  // INDI existe por ley y no está publicado. Y con un censo que es un operativo
  // aparte del nacional, así que acá no hay porcentaje por departamento.
  const censoPy = censoParaguayoDelPunto(ubicacion);
  const censoPyPueblos = censoPy.estado === 'con_censo'
    ? pueblosDestacados(pueblosDelDepartamentoPy(censoPy.departamento))
    : null;
  const localidadesPy = censoPy.estado === 'con_censo' && censoPy.distrito
    ? localidadesDestacadas(censoPy.distrito)
    : null;
  // Perú, cuarto país y el que contesta más grueso: los anexos del INEI llegan
  // al departamento y no bajan. Tampoco hay lista de pueblos comparable, así
  // que lo que se muestra al lado de los dos grupos es la lengua materna.
  const censoPe = censoPeruanoDelPunto(ubicacion);
  const censoBr = censoBrasilenoDelPunto(ubicacion);
  // México, sexto país. El municipio no viene en `localidad` como en Brasil:
  // Nominatim lo pone en `county`, que acá cae en `departamento`, y un predio
  // rural de Oaxaca puede venir sin localidad ninguna. Ver el bloque mexicano de
  // lib/pueblosOriginarios.ts.
  const censoMx = censoMexicanoDelPunto(ubicacion);
  // Guatemala, septimo pais. Mismo camino que Mexico -departamento en
  // `provincia`, municipio en `departamento`- y una diferencia que se ve en
  // pantalla: aca no hay un total indigena, hay tres pueblos con su cifra.
  const censoGt = censoGuatemaltecoDelPunto(ubicacion);
  const lenguasPe = censoPe.estado === 'con_censo'
    ? lenguasDelDepartamentoPe(censoPe.departamento)
    : null;
  // Los once países que entran sólo con la cifra nacional: Bolivia, Colombia,
  // Ecuador y Uruguay porque el dato local espera una autorización de licencia,
  // y Canadá porque la licencia alcanza pero falta el relevamiento provincial.
  // Ver lib/pueblosOriginariosNacional.ts.
  const paisNac = paisNacionalDelPunto(ubicacion);
  // A dónde va el predio, y quién vive hoy en ese clima. Puede faltar: sin la
  // clase futura del mapa de Beck no hay nada honesto que decir.
  const futuro = fichaClimaFuturo(datosClima.koppen, datosClima.koppen_deriva);

  /**
   * Si la capa de pueblos originarios tiene algo que decir en este punto.
   *
   * La pestaña existía siempre y se abría, en la mayor parte del planeta, para
   * explicar por qué estaba vacía: que el predio cae fuera de los países
   * relevados, que el geocodificador devolvió una jurisdicción que no
   * conocemos, que Entorno todavía no corrió. Eran explicaciones honestas y
   * eran, igual, una promesa incumplida: quien hace clic en «Pueblos» quiere
   * saber quién vive ahí, no por qué no lo sabemos nosotros.
   *
   * Ahora la pestaña aparece cuando alguna de las siete fuentes contesta. Las
   * dos ausencias medidas por el Estado —una jurisdicción argentina sin
   * comunidades inscriptas, un departamento paraguayo adonde el operativo no
   * fue— siguen contando como dato, porque hablan de la fuente y eso es
   * justamente lo que la sección cuenta. Ver `hayDatoDePueblos`.
   */
  const hayPueblos = hayDatoDePueblos({
    registroAr: registro.estado,
    censoAr:    censo.estado,
    cl:         censoCl.estado,
    py:         censoPy.estado,
    pe:         censoPe.estado,
    br:         censoBr.estado,
    mx:         censoMx.estado,
    gt:         censoGt.estado,
    nacional:   !!paisNac,
  });

  /**
   * Lo mismo para la pestaña de saberes, por el mismo motivo. Abría en 188 de
   * 210 fichas para explicar que un saber sólo se atribuye cuando hay
   * territorio, procedencia y acuerdo verificados. Es cierto y está escrito en
   * el código; no tiene por qué ser una pestaña vacía en la pantalla de alguien
   * que está diseñando un predio.
   */
  const haySaberes = practicas.length > 0
    || (ficha?.saberes.length ?? 0) > 0
    || saberesTerritorio.length > 0;

  /**
   * Las cuatro fichas, y cuáles tienen algo adentro.
   *
   * El panel juntaba cinco preguntas distintas en una sola columna de scroll:
   * qué ecosistema es, qué se hizo acá, quién vive acá, a qué se parece en el
   * mundo y a dónde va el clima. Apiladas, la de abajo no existe — nadie baja
   * ochocientos píxeles para enterarse de los análogos.
   *
   * Una pestaña vacía es peor que ninguna: prometé algo y no lo tengas. Por eso
   * se arman con lo que efectivamente hay, y si la elegida se queda sin
   * contenido —cambió el predio y esta ecorregión no trae ficha— se cae sola a
   * la primera disponible en vez de mostrar el panel en blanco.
   */
  const disponibles: Array<{ id: PestanaContexto; label: string; icon: React.ReactNode }> = [
    ...(ficha ? [{ id: 'ecosistema' as const, label: t('Ecosistema'), icon: <Leaf className="w-3 h-3" /> }] : []),
    ...(haySaberes ? [{ id: 'saberes' as const, label: t('Saberes'),  icon: <Users className="w-3 h-3" /> }] : []),
    ...(hayPueblos ? [{ id: 'pueblos' as const, label: t('Pueblos'),  icon: <Landmark className="w-3 h-3" /> }] : []),
    ...((analogos || futuro) ? [{ id: 'analogos' as const, label: t('Análogos'), icon: <Globe2 className="w-3 h-3" /> }] : []),
  ];
  const pestana: PestanaContexto = disponibles.some(p => p.id === pestanaElegida)
    ? pestanaElegida
    : (disponibles[0]?.id ?? 'pueblos');

  return (
    <div className="space-y-4">
      {/* Banner de bioma */}
      <div className="rounded-xl p-3 text-bone-50" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}>
        <div className="flex items-start gap-2">
          <span className="text-2xl leading-none">{bioma.emoji}</span>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-bone-50/70">{t('Ecosistema de base')}</p>
            {/* El título y el resumen son de la ficha: contenido. Ver el
                encabezado del archivo. */}
            <p className="text-base font-bold leading-tight">{bioma.titulo}</p>
            {ficha && <p className="text-xs text-bone-50/90 mt-0.5">{ficha.resumen}</p>}
          </div>
        </div>
        {bioma.ecorregion && (
          <p className="text-[10px] text-bone-50/80 mt-2 pt-2 border-t border-bone-50/20 flex items-center gap-1">
            <Globe2 className="w-3 h-3 shrink-0" />{' '}
            {t('Ecorregión {id} · {nombre}', {
              id: bioma.ecorregion.eco_id, nombre: bioma.ecorregion.eco_name,
            })}
          </p>
        )}
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-bone-50/20 text-[10px] text-bone-50/80">
          <span className="font-mono font-bold">{datosClima.koppen.codigo}</span>
          <span>· {t(datosClima.koppen.descripcion)}</span>
          {elev !== undefined && <span className="ml-auto flex items-center gap-0.5"><Mountain className="w-3 h-3" />{formatearNumero(Math.round(elev), locale)} m</span>}
        </div>
      </div>

      {bioma.aviso && (
        <p className="text-[11px] text-ink-700/70 leading-relaxed bg-bone-50 border border-bone-200 rounded-lg p-2.5">
          {oracion(bioma.aviso)}
        </p>
      )}

      {/* ── Las fichas ────────────────────────────────────────────────────
          Pegadas arriba: en un panel de 300 px que scrollea, un selector que
          se va con el contenido deja de ser navegación. */}
      {disponibles.length > 1 && (
        <div className="sticky top-0 z-10 -mx-4 px-4 py-2 bg-bone-50/95 backdrop-blur-sm border-b border-bone-200">
          <div className="flex flex-wrap gap-1" role="tablist">
            {disponibles.map(p => (
              <button
                key={p.id}
                role="tab"
                aria-selected={pestana === p.id}
                onClick={() => setPestanaElegida(p.id)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium border transition-colors ${
                  pestana === p.id
                    ? 'bg-moss-700 text-bone-50 border-moss-700'
                    : 'bg-white text-ink-700/70 border-bone-200 hover:border-moss-300 hover:text-ink-900'
                }`}>
                {p.icon}{p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {ficha && pestana === 'ecosistema' && <>
      {/* Ecosistema natural */}
      <Seccion icon={<Leaf className="w-3.5 h-3.5" />} titulo={t('Ecosistema natural')} enCastellano>
        <DatoLinea icon={<Sprout className="w-3 h-3 text-moss-700" />} label={t('Vegetación')} texto={ficha.vegetacion} />
        <DatoLinea icon={<Bird className="w-3 h-3 text-clay-700" />} label={t('Fauna')} texto={ficha.fauna} />
        <DatoLinea icon={<Mountain className="w-3 h-3 text-ink-700/60" />} label={t('Suelos')} texto={ficha.suelos} />
      </Seccion>

      {/* Especies clave — vacío en las fichas de bioma global, a esa escala no
          hay especies que sean ciertas en todo el bioma. */}
      {ficha.especies.length > 0 && <Seccion icon={<Sprout className="w-3.5 h-3.5" />} titulo={t('Especies nativas clave')} enCastellano>
        <div className="flex flex-wrap gap-1">
          {ficha.especies.map(e => (
            <span key={e} className="text-[10px] px-2 py-0.5 rounded-full bg-moss-100 text-moss-900 border border-moss-200">{e}</span>
          ))}
        </div>
      </Seccion>}
      </>}

      {ficha && pestana === 'saberes' && <>
      {/* Prácticas documentadas en el territorio.

          La respuesta al agujero que dejaban los `saberes: []`. Una ecorregión
          no permite decir de quién es una práctica, pero sí qué se hizo acá y
          cuándo: el registro fecha el rasgo —el camellón, el muro, el canal—,
          no la identidad de quien lo levantó. Ver lib/practicasHistoricas.ts. */}
      {practicas.length > 0 && <Seccion icon={<History className="w-3.5 h-3.5" />} titulo={t('Prácticas documentadas en el territorio')} enCastellano>
        <div className="space-y-2">
          {practicas.map((p, i) => (
            <div key={i} className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold text-moss-900">{p.practica}</p>
                <span className={`shrink-0 text-[9px] px-1.5 py-0.5 rounded-full border ${ESTILO_VIGENCIA[p.vigencia]}`}>
                  {t(ROTULO_VIGENCIA[p.vigencia])}
                </span>
              </div>
              <p className="text-[10px] text-ink-700/55 mt-0.5">{p.periodo}</p>
              <p className="text-xs text-ink-700/75 leading-relaxed mt-1.5">{p.detalle}</p>
              <div className="mt-2 flex flex-col gap-1">
                {p.fuentes.map(f => (
                  <a key={f.url} href={f.url} target="_blank" rel="noopener noreferrer"
                     className="text-[10px] text-moss-700 hover:text-moss-900 inline-flex items-start gap-1 leading-snug">
                    <ExternalLink className="w-2.5 h-2.5 mt-0.5 shrink-0" />{f.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-ink-700/50 leading-relaxed mt-2.5">
          {t('Van fechadas y sin atribuir: lo que una excavación data es la obra, no quién la hizo, y a escala de ecorregión —que abarca muchos pueblos y ninguno la ocupa entera— ponerle un nombre sería inventarlo. Donde la fuente sí lo dice, está en el texto.')}
        </p>
      </Seccion>}

      {/* Saberes atribuidos de la ficha.

          Vienen vacíos en 188 de las 210 fichas regionales, y no es que falte
          cargarlos: los tres bloques generados desde los paquetes de
          investigación no atribuyen prácticas a ninguna cultura. Las únicas que
          los traen son las 22 fichas argentinas escritas a mano antes de ese
          criterio.

          Cuando no hay, no hay: la sección explicaba el vacío —que un saber se
          atribuye sólo con territorio, procedencia y acuerdo verificados— y esa
          explicación pertenece al código, no a la pantalla de alguien que está
          diseñando un predio. Si no hay ni prácticas ni saberes ni territorio
          documentado, la pestaña entera no aparece. */}
      {ficha.saberes.length > 0 && <Seccion icon={<Users className="w-3.5 h-3.5" />} titulo={t('Saberes ancestrales y tradicionales')} enCastellano>
        <div className="space-y-2">
          {ficha.saberes.map((s, i) => (
            <div key={i} className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-xs font-semibold text-moss-900 mb-0.5">{s.cultura}</p>
              <p className="text-xs text-ink-700/75 leading-relaxed">{s.practicas}</p>
            </div>
          ))}
        </div>
      </Seccion>}
      </>}

      {/* Pueblos originarios.

          La tercera capa, y la única que no sale del mapa físico: sale de dos
          fuentes del Estado que miden cosas distintas. El registro del INAI
          cuenta comunidades con trámite; el Censo 2022 cuenta personas que se
          reconocen indígenas donde viven. Ninguna de las dos contesta qué
          pueblos habitaron la zona — eso es otra pregunta y la contestan las
          prácticas fechadas de más arriba.

          Va afuera del bloque de la ficha a propósito: depende de la ubicación
          administrativa y no de la ecorregión, así que aparece incluso donde no
          hay ficha de bioma. Ver lib/pueblosOriginarios.ts. */}
      {pestana === 'pueblos' && <Seccion icon={<Landmark className="w-3.5 h-3.5" />} titulo={t('Pueblos originarios')}>
        {/* Acá vivían las tres maneras de no saber —el predio está fuera de los
            países relevados, el geocodificador devolvió una jurisdicción que no
            conocemos, o Entorno todavía no corrió— cada una con su párrafo
            explicando el vacío. Ya no están: la pestaña no existe cuando no hay
            dato (ver `hayDatoDePueblos`), así que nadie abre una sección para
            que le digan que está vacía. Lo que quedó acá adentro es lo que
            alguna fuente sí contesta. */}
        {(registro.estado === 'sin_comunidades' || registro.estado === 'con_registro') && (
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('Comunidades registradas · INAI')}
          </p>
        )}

        {registro.estado === 'sin_comunidades' && (
          <p className="text-xs text-ink-700/70 leading-relaxed">
            {t('En {jurisdiccion} el registro del INAI no tiene comunidades inscriptas ni relevadas, y es la única jurisdicción del país en esa situación. Es un dato del registro, no del territorio: dice que ninguna comunidad hizo ahí el trámite. El censo, más abajo, cuenta la gente que igual está.',
              { jurisdiccion: registro.jurisdiccion })}
          </p>
        )}

        {registro.estado === 'con_registro' && <>
          {/* El departamento primero, cuando se pudo casar: es la escala a la
              que el dato sirve. La provincia queda de marco. */}
          {registro.departamento ? (
            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {registro.departamento.departamento} · {registro.provincia.provincia}
              </p>
              {/* Cuatro oraciones enteras y no dos pedazos pegados. Estaban
                  escritas como literal de plantilla —la tercera manera de
                  armar una oración con un valor adentro— y pegadas a un
                  segundo tramo con el plural del otro lado. Una oración
                  partida en dos no se puede traducir: el orden de las dos
                  mitades no es el mismo en todos los idiomas. */}
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {registro.departamento.comunidades === 1
                  ? (registro.departamento.pueblos.length === 1
                    ? t('Una comunidad registrada, de un pueblo:')
                    : t('Una comunidad registrada, de estos pueblos:'))
                  : (registro.departamento.pueblos.length === 1
                    ? t('{cuantas} comunidades registradas, de un pueblo:', { cuantas: registro.departamento.comunidades })
                    : t('{cuantas} comunidades registradas, de estos pueblos:', { cuantas: registro.departamento.comunidades }))}
              </p>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {registro.departamento.pueblos.map(p => (
                  <span key={p.pueblo} className="text-[10px] px-2 py-0.5 rounded-full bg-moss-100 text-moss-900 border border-moss-200">
                    {p.pueblo} <span className="text-moss-700/70">· {p.comunidades}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-ink-700/60 leading-relaxed bg-bone-50 border border-bone-200 rounded-lg p-2.5">
              {t('El departamento que devolvió el geocodificador no coincide con ninguno del registro, así que la respuesta es provincial. Preferimos eso a elegir un departamento parecido.')}
            </p>
          )}

          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
            {t('En toda la provincia de {provincia}', { provincia: registro.provincia.provincia })}
          </p>
          <p className="text-xs text-ink-700/80 leading-relaxed">
            {t('{comunidades} comunidades registradas, {conPersoneria} con personería jurídica inscripta, y estos pueblos:', {
              comunidades: registro.provincia.comunidades,
              conPersoneria: registro.provincia.conPersoneria,
            })}
          </p>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {registro.provincia.pueblos.map(p => (
              <span key={p.pueblo} className="text-[10px] px-2 py-0.5 rounded-full bg-bone-100 text-ink-700/80 border border-bone-300">
                {p.pueblo} <span className="text-ink-700/50">· {p.comunidades}</span>
              </span>
            ))}
          </div>

          {/* El relevamiento de la Ley 26.160 es el dato que le sirve a quien va
              a intervenir: dice si el territorio de al lado está medido o no. */}
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
            {t('Relevamiento territorial (Ley 26.160)')}
          </p>
          <p className="text-xs text-ink-700/75 leading-relaxed">
            {t('{culminado} culminado · {enCurso} en curso · {sinRelevar} sin relevar', {
              culminado:  registro.provincia.relevamiento.culminado,
              enCurso:    registro.provincia.relevamiento.iniciado + registro.provincia.relevamiento.en_tramite,
              sinRelevar: registro.provincia.relevamiento.sin_relevar,
            })}
            {registro.provincia.relevamiento.sin_dato > 0
              && t(' · {sinDato} sin dato', { sinDato: registro.provincia.relevamiento.sin_dato })}
          </p>

          <Cautela claim={t('Es una lista, no un mapa.')}>
            {t('No decimos dónde está cada comunidad. Los pueblos van escritos como los escribe el registro, con sus variantes, porque decidir cómo se llama un pueblo no es trabajo de una app. Y los números cuentan comunidades en las que el registro anota a ese pueblo, así que la columna puede sumar más que el total: hay comunidades anotadas con más de un pueblo.')}
          </Cautela>

          <Cautela claim={t('Un departamento que no figura no es un territorio sin pueblos originarios:')}>
            {tr('es un territorio sin comunidades *registradas*. El registro depende de que una comunidad haya iniciado y sostenido un trámite ante el Estado, así que su ausencia habla del trámite y no de la gente.',
              undefined, texto => <em>{texto}</em>)}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_REGISTRO_AR.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_REGISTRO_AR.label}
            </a>
            <a href={MAPA_INAI.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {MAPA_INAI.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('Foto del registro al {fecha} · {licencia}. El registro se mueve; esta tabla no.', {
                fecha: t(FECHA_REGISTRO_AR), licencia: FUENTE_REGISTRO_AR.licencia,
              })}
            </p>
          </div>
        </>}

        {/* El censo, que es la otra pregunta. Va siempre que sepamos la
            provincia, incluso donde el registro no tiene comunidades: en la
            Ciudad de Buenos Aires no hay ninguna inscripta y el censo cuenta
            74.724 personas, y esa diferencia es justamente el aporte. */}
        {censo.estado === 'con_censo' && censoPueblos && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-4 mb-1">
            {t('Personas que se reconocen indígenas · Censo 2022')}
          </p>

          {censo.departamento ? (
            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censo.departamento.departamento} · {censo.provincia.provincia}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {censo.departamento.indigena === 1
                  ? t('Una persona se reconoce indígena o descendiente de pueblos originarios: el {porcentaje}% de las {poblacion} que viven ahí en viviendas particulares.', {
                    porcentaje: porcentaje(censo.departamento.indigena, censo.departamento.poblacion, locale),
                    poblacion:  formatearNumero(censo.departamento.poblacion, locale),
                  })
                  : t('{personas} personas se reconocen indígenas o descendientes de pueblos originarios: el {porcentaje}% de las {poblacion} que viven ahí en viviendas particulares.', {
                    personas:   formatearNumero(censo.departamento.indigena, locale),
                    porcentaje: porcentaje(censo.departamento.indigena, censo.departamento.poblacion, locale),
                    poblacion:  formatearNumero(censo.departamento.poblacion, locale),
                  })}
              </p>
            </div>
          ) : (
            <p className="text-[11px] text-ink-700/60 leading-relaxed bg-bone-50 border border-bone-200 rounded-lg p-2.5">
              {t('El departamento que devolvió el geocodificador no coincide con ninguno de los que publica el censo, así que la respuesta es provincial.')}
            </p>
          )}

          <p className="text-xs text-ink-700/80 leading-relaxed mt-2">
            {t('En toda la provincia son {personas} personas, el {porcentaje}% de la población en viviendas particulares. En todo el país el promedio es {pais}%.', {
              personas:   formatearNumero(censo.provincia.indigena, locale),
              porcentaje: porcentaje(censo.provincia.indigena, censo.provincia.poblacion, locale),
              pais:       porcentaje(CENSO_PAIS.indigena, CENSO_PAIS.poblacion, locale),
            })}
          </p>

          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
            {t('Pueblos declarados en {provincia}', { provincia: censo.provincia.provincia })}
          </p>
          {/* El color va con opacidad y no con water-100/200. Se escribió así
              porque esos dos tonos no existían: Tailwind los descartaba en
              silencio y la fichita quedaba sin fondo ni borde. Ya existen en
              `tailwind.config.ts`, así que esto es una opción y no una
              limitación; se deja como está porque la opacidad se ve bien. */}
          <div className="flex flex-wrap gap-1">
            {censoPueblos.visibles.map(p => (
              <span key={p.pueblo} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                {p.pueblo} <span className="text-water-700/60">· {formatearNumero(p.personas, locale)}</span>
              </span>
            ))}
          </div>
          {censoPueblos.resto.pueblos > 0 && (
            <p className="text-[10px] text-ink-700/55 leading-relaxed mt-1.5">
              {t('Y {pueblos} pueblos más, {personas} personas entre todos.', {
                pueblos: censoPueblos.resto.pueblos,
                personas: formatearNumero(censoPueblos.resto.personas, locale),
              })}
            </p>
          )}

          {censo.provincia.sinInformacion > 0 && (
            <p className="text-[10px] text-ink-700/55 leading-relaxed mt-2">
              {t('Otras {personas} personas —el {porcentaje}% de las que se reconocen indígenas en la provincia— no declararon a qué pueblo pertenecen. La lista de arriba es lo que contestó quien contestó, no un padrón.', {
                personas:   formatearNumero(censo.provincia.sinInformacion, locale),
                porcentaje: porcentaje(censo.provincia.sinInformacion, censo.provincia.indigena, locale),
              })}
            </p>
          )}

          <Cautela claim={t('El censo cuenta personas donde viven, no territorio.')}>
            {t('Alguien que se reconoce parte de un pueblo del noroeste y vive en Rosario suma en Santa Fe, y eso no dice nada sobre la tierra de Santa Fe. Para saber si hay territorio en trámite al lado del predio, el dato es el del registro.')}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2022.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2022.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('Censo del 18 de mayo de 2022, resultados definitivos publicados en marzo de 2024. Cuadros 1, 8 y 10 de población indígena y cuadro 3 de estructura, por provincia.')}
            </p>
          </div>
        </>}

        {/* Chile. Está en la misma sección y no en otra porque es la misma
            pregunta; lo que cambia es el organismo, la unidad territorial y
            que acá hay una sola de las dos fuentes. */}
        {censoCl.estado === 'con_censo' && censoClPueblos && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('Pertenencia a un pueblo indígena · Censo 2024 · Chile')}
          </p>

          {/* La comuna primero: es la unidad a la que el dato sirve. Si no se
              pudo fijar se baja a la provincia, y si tampoco, a la región. */}
          {censoCl.comuna ? (
            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoCl.comuna.comuna} · {censoCl.comuna.provincia} · {censoCl.region.region}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {censoCl.comuna.indigena === 1
                  ? t('Una persona es o se considera perteneciente a un pueblo indígena u originario: el {porcentaje}% de las {poblacion} censadas en la comuna.', {
                    porcentaje: porcentaje(censoCl.comuna.indigena, censoCl.comuna.poblacion, locale),
                    poblacion:  formatearNumero(censoCl.comuna.poblacion, locale),
                  })
                  : t('{personas} personas son o se consideran pertenecientes a un pueblo indígena u originario: el {porcentaje}% de las {poblacion} censadas en la comuna.', {
                    personas:   formatearNumero(censoCl.comuna.indigena, locale),
                    porcentaje: porcentaje(censoCl.comuna.indigena, censoCl.comuna.poblacion, locale),
                    poblacion:  formatearNumero(censoCl.comuna.poblacion, locale),
                  })}
              </p>
            </div>
          ) : censoCl.provincia ? (
            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {t('Provincia de {provincia} · {region}', {
                  provincia: censoCl.provincia.provincia, region: censoCl.region.region,
                })}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas —el {porcentaje}% de las {poblacion} censadas en sus {comunas} comunas—. La comuna exacta no se pudo fijar con lo que devolvió el geocodificador, así que la respuesta es provincial.', {
                  personas:   formatearNumero(censoCl.provincia.indigena, locale),
                  porcentaje: porcentaje(censoCl.provincia.indigena, censoCl.provincia.poblacion, locale),
                  poblacion:  formatearNumero(censoCl.provincia.poblacion, locale),
                  comunas:    censoCl.provincia.comunas,
                })}
              </p>
            </div>
          ) : (
            <p className="text-[11px] text-ink-700/60 leading-relaxed bg-bone-50 border border-bone-200 rounded-lg p-2.5">
              {t('No se pudo fijar ni la comuna ni la provincia con lo que devolvió el geocodificador, así que la respuesta es regional.')}
            </p>
          )}

          <p className="text-xs text-ink-700/80 leading-relaxed mt-2">
            {t('En toda la región {region} son {personas} personas, el {porcentaje}% de la población censada. En todo Chile el promedio es {pais}%.', {
              region:     censoCl.region.region,
              personas:   formatearNumero(censoCl.region.indigena, locale),
              porcentaje: porcentaje(censoCl.region.indigena, censoCl.region.poblacion, locale),
              pais:       reescribirNumero(PORCENTAJE_PAIS_CL, locale),
            })}
          </p>

          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
            {t('Pueblos declarados en {region}', { region: censoCl.region.region })}
          </p>
          <div className="flex flex-wrap gap-1">
            {censoClPueblos.visibles.map(p => (
              <span key={p.pueblo} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                {p.pueblo} <span className="text-water-700/60">· {formatearNumero(p.personas, locale)}</span>
              </span>
            ))}
          </div>

          {censoCl.region.otroPueblo > 0 && (
            <p className="text-[10px] text-ink-700/55 leading-relaxed mt-2">
              {tr('Otras {personas} personas marcaron «otro pueblo», que el censo no abre. *La lista chilena es cerrada:* son las {pueblos} alternativas de la ley 19.253 y sus modificaciones, con Chango desde 2020 y Selk\'nam desde 2023. No se puede comparar con la lista argentina, que es abierta y la escribió quien respondía.', {
                personas: formatearNumero(censoCl.region.otroPueblo, locale),
                pueblos:  CENSO_CL_PAIS.pueblos,
              }, texto => <strong className="text-ink-700/70">{texto}</strong>)}
            </p>
          )}

          <Cautela claim={t('El censo cuenta personas donde viven, no territorio.')}>
            {t('Y la otra fuente —el {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice si hay tierra indígena inscripta al lado del predio.', {
              organismo: REGISTRO_CL_FALTANTE.organismo, motivo: t(REGISTRO_CL_FALTANTE.motivo),
            })}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2024_CL.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2024_CL.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('Censo levantado entre el 9 de marzo y el 31 de julio de 2024, tabla publicada el 30/06/2025 y actualizada el 04/12/2025 · {licencia}. El porcentaje se calcula sobre la población censada; el INE publica {pais}% para el país porque divide por las {respondieron} personas que respondieron la pregunta, y ese denominador no está publicado por comuna.', {
                licencia:     FUENTE_CENSO_2024_CL.licencia,
                pais:         CENSO_CL_PAIS.porcentajeIne,
                respondieron: formatearNumero(CENSO_CL_PAIS.respondieron, locale),
              })}
            </p>
          </div>
        </>}

        {/* Paraguay. Tercer país, misma sección y otra vez una sola de las dos
            fuentes. Lo que cambia con respecto a Chile es que acá el censo
            indígena es un operativo aparte del censo nacional, y eso se nota en
            que no hay ningún porcentaje por departamento: el numerador y el
            denominador saldrían de dos relevamientos distintos. */}
        {/* Los tres departamentos donde el operativo no fue. El vacío es sobre
            personas, así que se explica de qué es el vacío. */}
        {censoPy.estado === 'sin_comunidades' && (
          <p className="text-xs text-ink-700/70 leading-relaxed">
            {tr('El operativo del IV Censo Indígena 2022 no relevó comunidades en {jurisdiccion}: salió a censar catorce de los diecisiete departamentos del país, más Asunción. *Eso dice adónde fue el operativo, no que no haya gente.* De hecho, las {porCarnet} personas que el Censo Nacional contó aparte, por declarar que tienen carnet indígena, no están abiertas por departamento en ningún cuadro.', {
              jurisdiccion: censoPy.departamento,
              porCarnet:    formatearNumero(CENSO_PY_PAIS.porCarnet, locale),
            }, texto => <strong className="text-ink-700/80">{texto}</strong>)}
          </p>
        )}

        {censoPy.estado === 'con_censo' && censoPyPueblos && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('Población indígena · IV Censo Indígena 2022 · Paraguay')}
          </p>

          {/* El distrito primero, con sus localidades nombradas: es lo que le
              sirve a quien va a intervenir un campo —quiénes son los vecinos y
              cómo se llama cada comunidad—. Si no se pudo fijar, el
              departamento alcanza y se dice que la respuesta es departamental. */}
          {censoPy.distrito && localidadesPy ? (
            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {t('Distrito de {distrito} · {departamento}', {
                  distrito: censoPy.distrito.distrito,
                  departamento: censoPy.departamento.departamento,
                })}
              </p>
              {/* Dos oraciones enteras y no una con el plural pegado: la
                  segunda mitad iba en un literal de plantilla. */}
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {censoPy.distrito.localidades.length === 1
                  ? t('{personas} personas censadas en una comunidad.', {
                    personas: formatearNumero(censoPy.distrito.censadas, locale),
                  })
                  : t('{personas} personas censadas en {localidades} comunidades, aldeas, barrios o núcleos de familias.', {
                    personas:    formatearNumero(censoPy.distrito.censadas, locale),
                    localidades: censoPy.distrito.localidades.length,
                  })}
              </p>
              <div className="mt-1.5 space-y-1">
                {localidadesPy.visibles.map(l => {
                  const { pueblos, conNoIndigenas } = pueblosDeLocalidadPy(l);
                  return (
                    <p key={`${l.nombre}-${l.censadas}`} className="text-[11px] text-ink-700/75 leading-snug">
                      <span className="font-medium text-ink-700">{l.nombre}</span>
                      <span className="text-ink-700/55"> · {t('{personas} personas · {viviendas} viviendas', {
                        personas: formatearNumero(l.censadas, locale), viviendas: formatearNumero(l.viviendas, locale),
                      })} · {l.urbana ? t('urbana') : t('rural')}</span>
                      <br />
                      {/* Los nombres de los pueblos van como los escribe el
                          cuadro del INE: nombre propio, clase 1. */}
                      <span className="text-ink-700/60">{pueblos.join(' · ')}</span>
                      {conNoIndigenas && <span className="text-ink-700/40"> · {t('y personas que el censo cuenta como no indígenas')}</span>}
                    </p>
                  );
                })}
              </div>
              {localidadesPy.resto.localidades > 0 && (
                <p className="text-[10px] text-ink-700/50 leading-relaxed mt-1.5">
                  {t('Y {localidades} más, con {personas} personas entre todas.', {
                    localidades: localidadesPy.resto.localidades,
                    personas:    formatearNumero(localidadesPy.resto.personas, locale),
                  })}
                </p>
              )}
            </div>
          ) : (
            <p className="text-[11px] text-ink-700/60 leading-relaxed bg-bone-50 border border-bone-200 rounded-lg p-2.5">
              {t('El distrito no se pudo fijar con lo que devolvió el geocodificador, así que la respuesta es departamental.')}
            </p>
          )}

          <p className="text-xs text-ink-700/80 leading-relaxed mt-2">
            {censoPy.departamento.distritos.length === 1
              ? t('En todo {departamento}, el operativo censó {personas} personas indígenas en un distrito.', {
                departamento: censoPy.departamento.departamento,
                personas:     formatearNumero(censoPy.departamento.indigena, locale),
              })
              : t('En todo {departamento}, el operativo censó {personas} personas indígenas en {distritos} distritos.', {
                departamento: censoPy.departamento.departamento,
                personas:     formatearNumero(censoPy.departamento.indigena, locale),
                distritos:    censoPy.departamento.distritos.length,
              })}{' '}
            {censoPy.departamento.noIndigena > 0 && <>
              {t('Otras {personas} personas viven en esas mismas comunidades y el censo las cuenta como no indígenas.', {
                personas: formatearNumero(censoPy.departamento.noIndigena, locale),
              })}{' '}
            </>}
            {tr('*Acá no va ningún porcentaje*, y no es un olvido: este censo es un operativo aparte del censo nacional, así que el único denominador disponible mediría otra cosa que el numerador.',
              undefined, texto => <strong className="text-ink-700/70">{texto}</strong>)}
          </p>

          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
            {t('Pueblos censados en {departamento}', {
              departamento: censoPy.departamento.departamento,
            })}
          </p>
          <div className="flex flex-wrap gap-1">
            {censoPyPueblos.visibles.map(p => (
              <span key={p.pueblo} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                {p.pueblo} <span className="text-water-700/60">· {formatearNumero(p.personas, locale)}</span>
              </span>
            ))}
          </div>
          {censoPyPueblos.resto.pueblos > 0 && (
            <p className="text-[10px] text-ink-700/50 leading-relaxed mt-1.5">
              {t('Y {pueblos} pueblos más, con {personas} personas entre todos.', {
                pueblos:  censoPyPueblos.resto.pueblos,
                personas: formatearNumero(censoPyPueblos.resto.personas, locale),
              })}
            </p>
          )}

          {/* Los dos nombres con barra no son dos pueblos, y la barra dice
              algo. Se explica una vez, y sólo si alguno está a la vista. */}
          {censoPyPueblos.visibles.some(p => p.pueblo.includes(' / ')) && (
            <Cautela claim={t('Los nombres con barra son un pueblo, no dos.')}>
              {t('El INE conserva las dos formas porque el pueblo se cambió el nombre y quiere no perder la comparación con los censos anteriores: las comunidades de Casanillo y Pesempo\'o se autodenominaron Toba Enenlhet en este censo, y la Organización Pueblo Guaraní acordó en julio de 2022 llamarse Pueblo Guaraní en todas sus comunidades. El censo es por declaración.')}
            </Cautela>
          )}

          <Cautela claim={t('El censo cuenta personas donde viven, no territorio.')}>
            {t('Y la otra fuente —el {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice si hay personería, liderazgo reconocido ni tierra titulada al lado del predio.', {
              organismo: REGISTRO_PY_FALTANTE.organismo,
              motivo:    t(REGISTRO_PY_FALTANTE.motivo),
            })}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2022_PY.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2022_PY.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('Relevado desde el 9 de noviembre de 2022, durante quince días · {licencia}. El total oficial del país es {total} personas —el {porcentaje}% de {poblacion}—: las {operativo} de estas tablas más {porCarnet} que el Censo Nacional captó aparte, por declarar que tienen carnet indígena, y que ningún cuadro abre por departamento. Los nombres van como los escribe el cuadro: los archivos que publica el INE no traen tildes, aunque su propia publicación escriba Nivaclé, Angaité, Guaraní y Tavyterã.', {
                licencia:   t(FUENTE_CENSO_2022_PY.licencia),
                total:      formatearNumero(CENSO_PY_PAIS.total, locale),
                porcentaje: reescribirNumero(PORCENTAJE_PAIS_PY, locale),
                poblacion:  formatearNumero(CENSO_PY_PAIS.poblacionPais, locale),
                operativo:  formatearNumero(CENSO_PY_PAIS.operativo, locale),
                porCarnet:  formatearNumero(CENSO_PY_PAIS.porCarnet, locale),
              })}
            </p>
          </div>
        </>}

        {/* Perú. Cuarto país, y el primero que contesta con una sola escala: el
            INEI no baja del departamento. Lo que se gana en lugar del detalle
            territorial es la lengua materna, que sí viene abierta y que no se
            presenta como si fuera la lista de pueblos. */}
        {censoPe.estado === 'con_censo' && lenguasPe && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('Población indígena u originaria · Censo 2017 · Perú')}
          </p>

          <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
            <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
              {censoPe.departamento.departamento}
            </p>
            <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
              {tr('{personas} personas se declararon indígenas u originarias, sobre {censadas} censadas *de 12 y más años*: el {porcentaje}%.', {
                personas:   formatearNumero(censoPe.departamento.indigena, locale),
                censadas:   formatearNumero(censoPe.departamento.censada12, locale),
                porcentaje: porcentaje(censoPe.departamento.indigena, censoPe.departamento.censada12, locale),
              }, texto => <strong className="text-ink-700">{texto}</strong>)}
            </p>
            <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
              {t('De los Andes {andes} · de la Amazonía {amazonia}. El INEI las publica separadas y acá van igual: el total no es una fila de ningún cuadro, es esta suma.', {
                andes:    formatearNumero(censoPe.departamento.andes, locale),
                amazonia: formatearNumero(censoPe.departamento.amazonia, locale),
              })}
            </p>
          </div>

          <Cautela claim={t('La edad del universo no es un detalle.')}>
            {t('La pregunta por la autoidentificación se le hizo sólo a las personas de 12 y más años, así que el porcentaje es sobre ellas. Dividir por la población total del departamento daría un número más chico que no mide lo mismo.')}
          </Cautela>

          {lenguasPe.originarias.length > 0 && <>
            <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
              {t('Lengua materna de esa población')}
            </p>
            <div className="flex flex-wrap gap-1">
              {lenguasPe.originarias.map(l => (
                <span key={l.lengua} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                  {l.lengua} <span className="text-water-700/60">· {formatearNumero(l.personas, locale)}</span>
                </span>
              ))}
              {lenguasPe.castellano > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-bone-200 text-ink-700/70 border border-bone-300">
                  {t('Castellano')} <span className="text-ink-700/45">· {formatearNumero(lenguasPe.castellano, locale)}</span>
                </span>
              )}
            </div>
            <Cautela claim={t('La lengua materna no es el pueblo.')}>
              {t('Es la que aprendió en la niñez, y en todo el país {castellano} de los {andes} indígenas de los Andes declaran castellano. Está acá porque el censo no publica un conteo comparable para cada uno de los 55 pueblos que reconoce el Ministerio de Cultura, y esto es lo más cerca que llega. Las barras —Awajún/Aguaruna, Shipibo/Konibo— son dos nombres de una lengua, no dos lenguas.', {
                castellano: formatearNumero(CENSO_PE_PAIS.castellanoAndes, locale),
                andes:      formatearNumero(CENSO_PE_PAIS.andes, locale),
              })}
            </Cautela>
          </>}

          <Cautela claim={t('Esta respuesta es departamental y no baja.')}>
            {t('Los anexos del INEI abren por edad, por sexo y por área urbana o rural, pero no por provincia ni por distrito. Y la otra fuente —la {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice qué comunidades hay al lado del predio ni si están tituladas.', {
              organismo: REGISTRO_PE_FALTANTE.organismo,
              motivo:    t(REGISTRO_PE_FALTANTE.motivo),
            })}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2017_PE.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2017_PE.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('Momento censal del 22 de octubre de 2017 · {licencia}. En todo el país son {personas} personas —el {porcentaje}% de {censadas} censadas de 12 y más años—. Los números son los de la publicación final, que recodifica las respuestas: dan 5.179.774 quechuas donde los primeros perfiles difundidos daban 5.176.809.', {
                licencia:   t(FUENTE_CENSO_2017_PE.licencia),
                personas:   formatearNumero(CENSO_PE_PAIS.indigena, locale),
                porcentaje: reescribirNumero(PORCENTAJE_PAIS_PE, locale),
                censadas:   formatearNumero(CENSO_PE_PAIS.censada12, locale),
              })}
            </p>
          </div>
        </>}

        {/* Brasil. Quinto país, y el primero que contesta a escala de
            municipio. El estado no sirve para un predio: Amazonas tiene 490.935
            personas indígenas repartidas en un territorio más grande que media
            Argentina. Cuando el municipio no se puede resolver se contesta el
            estado y se dice que es más grueso, en vez de arriesgar el municipio
            equivocado. */}
        {(censoBr.estado === 'con_censo' || censoBr.estado === 'con_estado') && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('População indígena · Censo 2022 · Brasil')}
          </p>

          <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
            {censoBr.estado === 'con_censo' ? <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoBr.municipio.municipio} · {censoBr.uf.sigla}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas indígenas sobre {poblacion} habitantes del municipio: el {porcentaje}%.', {
                  personas:   formatearNumero(censoBr.municipio.indigena, locale),
                  poblacion:  formatearNumero(censoBr.municipio.poblacion, locale),
                  porcentaje: porcentaje(censoBr.municipio.indigena, censoBr.municipio.poblacion, locale),
                })}
              </p>
              <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                {t('En todo {estado} son {personas} sobre {poblacion} —el {porcentaje}%—. El municipio brasileño incluye la ciudad y toda su zona rural, así que es la escala que le corresponde a un campo.', {
                  estado:     censoBr.uf.estado,
                  personas:   formatearNumero(censoBr.uf.indigena, locale),
                  poblacion:  formatearNumero(censoBr.uf.poblacion, locale),
                  porcentaje: porcentaje(censoBr.uf.indigena, censoBr.uf.poblacion, locale),
                })}
              </p>
            </> : <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoBr.uf.estado} · {censoBr.uf.sigla}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas indígenas sobre {poblacion} habitantes del estado: el {porcentaje}%.', {
                  personas:   formatearNumero(censoBr.uf.indigena, locale),
                  poblacion:  formatearNumero(censoBr.uf.poblacion, locale),
                  porcentaje: porcentaje(censoBr.uf.indigena, censoBr.uf.poblacion, locale),
                })}
              </p>
              <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                <strong className="text-ink-700">{t('Esta respuesta es del estado entero, no del municipio.')}</strong>{' '}
                {censoBr.municipioBuscado
                  ? t('El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {estado} —suele pasar en zona rural, donde contesta con el nombre de un paraje—.', {
                    localidad:  censoBr.municipioBuscado,
                    municipios: censoBr.uf.municipios.length,
                    estado:     censoBr.uf.estado,
                  })
                  : t('El geocodificador no devolvió localidad para este punto.')}{' '}
                {t('A escala de estado el número dice poco: Brasil es grande y la población indígena está muy concentrada.')}
              </p>
            </>}
          </div>

          <Cautela claim={t('El total son dos preguntas, no una.')}>
            {t('De los {total} del país, {corRaca} declararon «cor ou raça indígena» en la pregunta general y {seConsidera} no la declararon pero dijeron considerarse indígenas. Esa segunda pregunta sólo se hizo dentro de tierras y localidades indígenas, así que está concentrada donde hay tierras demarcadas y no se puede leer como si fuera comparable entre estados.', {
              total:       formatearNumero(CENSO_BR_PAIS.indigena, locale),
              corRaca:     formatearNumero(CENSO_BR_PAIS.corRaca, locale),
              seConsidera: formatearNumero(CENSO_BR_PAIS.seConsidera, locale),
            })}
          </Cautela>

          {censoBr.estado === 'con_censo' && censoBr.municipio.indigena === 0 && (
            <Cautela claim={t('Cero también es un dato.')}>
              {t('El censo no contó ninguna persona indígena en este municipio, y son {sinIndigenas} de los {municipios} del país. No dice que nunca haya habido nadie: dice qué contó este censo, en 2022, con estas preguntas.', {
                sinIndigenas: formatearNumero(CENSO_BR_PAIS.municipiosSinIndigenas, locale),
                municipios:   formatearNumero(CENSO_BR_PAIS.municipios, locale),
              })}
            </Cautela>
          )}

          {censoBr.uf.indigena > 0 && (() => {
            const top = municipiosDestacadosBr(censoBr.uf);
            return top.length > 0 ? <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
                {t('Municipios con más población indígena en {uf}', { uf: censoBr.uf.sigla })}
              </p>
              <div className="flex flex-wrap gap-1">
                {top.map(m => (
                  <span key={m.codigo} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                    {m.municipio} <span className="text-water-700/60">· {formatearNumero(m.indigena, locale)}</span>
                  </span>
                ))}
              </div>
            </> : null;
          })()}

          <Cautela claim={t('Esto no dice dónde están las tierras indígenas.')}>
            {t('Las demarca y publica la {organismo}, y no está acá: {motivo}. Así que esta sección no dice si el predio linda con una tierra demarcada ni en qué etapa está.', {
              organismo: REGISTRO_BR_FALTANTE.organismo,
              motivo:    t(REGISTRO_BR_FALTANTE.motivo),
            })}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2022_BR.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2022_BR.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('{licencia}. En todo el país son {personas} personas —el {porcentaje}% de {poblacion} habitantes—, en {municipios} municipios.', {
                licencia:   t(FUENTE_CENSO_2022_BR.licencia),
                personas:   formatearNumero(CENSO_BR_PAIS.indigena, locale),
                porcentaje: reescribirNumero(PORCENTAJE_PAIS_BR, locale),
                poblacion:  formatearNumero(CENSO_BR_PAIS.poblacion, locale),
                municipios: formatearNumero(CENSO_BR_PAIS.municipios, locale),
              })}
            </p>
          </div>
        </>}


        {/* México. Sexto país, segundo a escala de municipio, y el que obliga a
            decir en la pantalla algo que los otros cinco no: que el número mide
            lengua y no identidad, y que por eso deja afuera a la mayoría de la
            gente que se considera indígena. Sin esa frase la tarjeta sería
            exacta y engañosa a la vez. */}
        {(censoMx.estado === 'con_censo' || censoMx.estado === 'con_entidad'
          || censoMx.estado === 'municipio_ambiguo') && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {t('Hablantes de lengua indígena · Censo 2020 · México')}
          </p>

          <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
            {censoMx.estado === 'con_censo' ? <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoMx.municipio.municipio} · {censoMx.entidad.entidad}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio: el {porcentaje}%.', {
                  personas:   formatearNumero(censoMx.municipio.hablantes, locale),
                  tresYMas:   formatearNumero(censoMx.municipio.tresYMas, locale),
                  porcentaje: porcentaje(censoMx.municipio.hablantes, censoMx.municipio.tresYMas, locale),
                })}
              </p>
              {censoMx.municipio.monolingues > 0 && (
                <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                  {t('De esas, {monolingues} no hablan español. Es el dato que decide en qué lengua se habla una reunión, y si hace falta traducción para que el proyecto se discuta de verdad.', {
                    monolingues: formatearNumero(censoMx.municipio.monolingues, locale),
                  })}
                </p>
              )}
              <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                {t('En todo {entidad} son {personas} sobre {tresYMas} —el {porcentaje}%—.', {
                  entidad:    censoMx.entidad.entidad,
                  personas:   formatearNumero(censoMx.entidad.hablantes, locale),
                  tresYMas:   formatearNumero(censoMx.entidad.tresYMas, locale),
                  porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                })}
              </p>
            </> : censoMx.estado === 'municipio_ambiguo' ? <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoMx.entidad.entidad}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas de 3 años y más hablan una lengua indígena en {entidad}, sobre {tresYMas} de esa edad: el {porcentaje}%.', {
                  personas:   formatearNumero(censoMx.entidad.hablantes, locale),
                  entidad:    censoMx.entidad.entidad,
                  tresYMas:   formatearNumero(censoMx.entidad.tresYMas, locale),
                  porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                })}
              </p>
              <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                {tr('*Hay {cuantos} municipios que se llaman «{nombre}» y no sabemos en cuál está el predio.* El censo escribe el nombre sin el distrito que los distingue, y entre esos {cuantos} la proporción de hablantes va del 4 % al 95 %: contestar uno al azar sería errarle por mucho. Así que esta respuesta es de la entidad entera.', {
                  cuantos: censoMx.cuantos, nombre: censoMx.nombre,
                }, texto => <strong className="text-ink-700">{texto}</strong>)}
              </p>
            </> : <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoMx.entidad.entidad}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {t('{personas} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en la entidad: el {porcentaje}%.', {
                  personas:   formatearNumero(censoMx.entidad.hablantes, locale),
                  tresYMas:   formatearNumero(censoMx.entidad.tresYMas, locale),
                  porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                })}
              </p>
              <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
                <strong className="text-ink-700">{t('Esta respuesta es de la entidad, no del municipio.')}</strong>{' '}
                {censoMx.municipioBuscado
                  ? t('El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {entidad} —suele pasar en zona rural, donde contesta con el nombre de un paraje—.', {
                    localidad:  censoMx.municipioBuscado,
                    municipios: censoMx.entidad.municipios.length,
                    entidad:    censoMx.entidad.entidad,
                  })
                  : t('El geocodificador no devolvió ni municipio ni localidad para este punto.')}{' '}
                {t('A escala de entidad el número dice poco: en Oaxaca hay municipios del 4 % y municipios del 99 %.')}
              </p>
            </>}
          </div>

          {/* La frase que no puede faltar. El número es exacto y contesta la
              mitad de la pregunta; sin esto se lee como si contestara toda. */}
          <Cautela claim={t('Esto cuenta lengua, no identidad.')}>
            {t('El cuestionario que se le hizo a toda la población pregunta si la persona habla una lengua indígena, y son {hablantes} en el país. La pregunta por considerarse indígena se hizo aparte, en el cuestionario ampliado —que es una muestra— y da alrededor de {aproximado}: cerca de tres veces más gente. Esa cifra no está acá porque {porQue}. Así que este número deja afuera a la mayoría de las personas indígenas de México, y no es un error del censo: es otra pregunta.', {
              hablantes:  formatearNumero(CENSO_MX_PAIS.hablantes, locale),
              aproximado: t(AUTOADSCRIPCION_MX.aproximado),
              porQue:     t(AUTOADSCRIPCION_MX.porQueNoEstaPorMunicipio),
            })}
          </Cautela>

          {censoMx.estado === 'con_censo' && censoMx.municipio.hablantes === 0 && (
            <Cautela claim={t('Cero también es un dato.')}>
              {t('En 2020 nadie declaró hablar una lengua indígena en este municipio, y son {sinHablantes} de los {municipios} del país. No dice que no haya pueblos originarios: dice que nadie declaró hablar la lengua.', {
                sinHablantes: CENSO_MX_PAIS.municipiosSinHablantes,
                municipios:   formatearNumero(CENSO_MX_PAIS.municipios, locale),
              })}
            </Cautela>
          )}

          {censoMx.estado === 'con_censo' && censoMx.municipio.afro > 0 && (
            <Cautela claim={t('Otra pregunta, otra población.')}>
              {t('{personas} personas del municipio se consideran afromexicanas o afrodescendientes. No es población indígena y no se suma con la de arriba: son {pais} en todo el país y el censo las cuenta con su propia pregunta.', {
                personas: formatearNumero(censoMx.municipio.afro, locale),
                pais:     formatearNumero(CENSO_MX_PAIS.afro, locale),
              })}
            </Cautela>
          )}

          {censoMx.entidad.hablantes > 0 && (() => {
            const top = municipiosDestacadosMx(censoMx.entidad);
            return top.length > 0 ? <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
                {t('Municipios con más hablantes en {entidad}', {
                  entidad: censoMx.entidad.entidad,
                })}
              </p>
              <div className="flex flex-wrap gap-1">
                {top.map(m => (
                  <span key={m.clave} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                    {m.municipio} <span className="text-water-700/60">· {formatearNumero(m.hablantes, locale)}</span>
                  </span>
                ))}
              </div>
            </> : null;
          })()}

          <Cautela claim={t('Esto no dice qué pueblos son.')}>
            {t('El censo no desagrega por pueblo, y la lista de los 71 pueblos la publica el {organismo}: no está acá porque {motivo}.', {
              organismo: REGISTRO_MX_FALTANTE.organismo,
              motivo:    t(REGISTRO_MX_FALTANTE.motivo),
            })}
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={FUENTE_CENSO_2020_MX.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2020_MX.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {t('{atribucion}. {licencia}. En todo el país son {personas} personas —el {porcentaje}% de {tresYMas} de 3 años y más—, en {municipios} municipios. {transformacion}.', {
                atribucion:     FUENTE_CENSO_2020_MX.atribucion,
                licencia:       t(FUENTE_CENSO_2020_MX.licencia),
                personas:       formatearNumero(CENSO_MX_PAIS.hablantes, locale),
                porcentaje:     reescribirNumero(PORCENTAJE_PAIS_MX, locale),
                tresYMas:       formatearNumero(CENSO_MX_PAIS.tresYMas, locale),
                municipios:     formatearNumero(CENSO_MX_PAIS.municipios, locale),
                transformacion: t(FUENTE_CENSO_2020_MX.transformacion),
              })}
            </p>
          </div>
        </>}

        {/* Guatemala. Séptimo país, tercero a escala de municipio, y el primero
            de Centroamérica con dato local.

            Lo que esta tarjeta tiene que hacer bien es **no sumar**. El INE
            cuenta Maya, Garífuna y Xinka por separado y no publica el total; los
            tres salen con su cifra y ninguno se funde con otro. Y las 22
            comunidades lingüísticas van abajo y adentro del pueblo Maya, no al
            lado: sumarlas contaría dos veces a la misma gente. */}
        {(censoGt.estado === 'con_censo' || censoGt.estado === 'con_departamento') && (() => {
          const depto = censoGt.departamento;
          // El territorio del que se habla: el municipio si se lo pudo
          // identificar, y si no el departamento entero. Las dos formas traen
          // las mismas cuatro cifras y la misma lista de comunidades.
          //
          // Se llamaba `t`, y la 2d-4 lo renombró: el traductor del panel
          // también se llama `t`, y una variable local que lo tapa no da
          // ningún error —queda un `t` que es un objeto, y la oración de
          // adentro de este bloque dejaría de poder traducirse sin que nada
          // se ponga rojo—.
          const ambito = censoGt.estado === 'con_censo' ? censoGt.municipio : depto;
          const mayor = puebloMayorGt(depto);
          const municipiosTop = municipiosDestacadosGt(depto, mayor);
          const comunidades = comunidadesDestacadasGt(ambito.comunidades);
          return <>
            <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
              {t('Pueblo de pertenencia · Censo 2018 · Guatemala')}
            </p>

            <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50">
                {censoGt.estado === 'con_censo'
                  ? <>{censoGt.municipio.municipio} · {depto.departamento}</>
                  : depto.departamento}
              </p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1">
                {/* Dos llamadas y no una con el ternario adentro: una clave
                    armada por una expresión es invisible para el guardia de
                    cobertura, que lee los argumentos literales de `t()`. */}
                {censoGt.estado === 'con_censo'
                  ? tr('Sobre {poblacion} personas censadas en el municipio: *{maya} del pueblo Maya* —el {porcentaje}%—, {xinka} Xinka y {garifuna} Garífuna.', {
                    poblacion:  formatearNumero(ambito.poblacion, locale),
                    maya:       formatearNumero(ambito.maya, locale),
                    porcentaje: porcentaje(ambito.maya, ambito.poblacion, locale),
                    xinka:      formatearNumero(ambito.xinka, locale),
                    garifuna:   formatearNumero(ambito.garifuna, locale),
                  }, texto => <strong className="text-ink-700">{texto}</strong>)
                  : tr('Sobre {poblacion} personas censadas en el departamento: *{maya} del pueblo Maya* —el {porcentaje}%—, {xinka} Xinka y {garifuna} Garífuna.', {
                    poblacion:  formatearNumero(ambito.poblacion, locale),
                    maya:       formatearNumero(ambito.maya, locale),
                    porcentaje: porcentaje(ambito.maya, ambito.poblacion, locale),
                    xinka:      formatearNumero(ambito.xinka, locale),
                    garifuna:   formatearNumero(ambito.garifuna, locale),
                  }, texto => <strong className="text-ink-700">{texto}</strong>)}
              </p>
              {censoGt.estado === 'con_departamento' && (
                <p className="text-[11px] text-ink-700/60 leading-relaxed mt-1.5">
                  {censoGt.municipioBuscado
                    ? t('El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {departamento}. La cifra es la del departamento entero.', {
                      localidad:    censoGt.municipioBuscado,
                      municipios:   depto.municipios.length,
                      departamento: depto.departamento,
                    })
                    : t('No se pudo identificar el municipio, así que la cifra es la del departamento entero.')}
                </p>
              )}
            </div>

            {/* La frase que no puede faltar, y que acá es una resta y no una
                suma: el número que no está es el que cualquiera esperaría. */}
            <Cautela claim={t('Acá no hay un total «indígena», y no es un olvido.')}>
              {t('El INE publica cada pueblo por su cuenta y no publica la suma. Sumarlos es fácil y por eso mismo no se hace: el resultado se vería igual de oficial que los otros tres números y no lo avala ningún cuadro del censo. Quien necesite el total lo suma sabiendo que lo está sumando.')}
            </Cautela>

            {comunidades.length > 0 && <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
                {t('Comunidades lingüísticas mayas en {territorio}', {
                  territorio: censoGt.estado === 'con_censo'
                    ? censoGt.municipio.municipio : depto.departamento,
                })}
              </p>
              <div className="flex flex-wrap gap-1">
                {comunidades.map(([nombre, personas]) => (
                  <span key={nombre} className="text-[10px] px-2 py-0.5 rounded-full bg-water-400/10 text-water-700 border border-water-400/30">
                    {nombre} <span className="text-water-700/60">· {formatearNumero(personas, locale)}</span>
                  </span>
                ))}
              </div>
              <Cautela claim={t('Estas 22 están adentro del pueblo Maya.')}>
                {t('No son pueblos que se agreguen: son la subdivisión del cuadro A6 dentro de los {maya} mayas de acá, y suman exactamente ese número. Sumarlas al pueblo Maya contaría dos veces a la misma gente.', {
                  maya: formatearNumero(ambito.maya, locale),
                })}
              </Cautela>
            </>}

            {ambito.maya === 0 && ambito.garifuna === 0 && ambito.xinka === 0 && (
              <Cautela claim={t('Cero también es un dato.')}>
                {t('En 2018 nadie declaró pertenecer a un pueblo originario en este territorio. La pregunta se le hizo a toda la población censada, así que el cero es una respuesta del censo y no un dato que falte.')}
              </Cautela>
            )}

            {municipiosTop.length > 0 && <>
              <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mt-3 mb-1">
                {/* El nombre del pueblo no se traduce: Maya, Garífuna y Xinka
                    son nombres propios. Ver el encabezado del archivo. */}
                {t('Municipios con más población {pueblo} en {departamento}', {
                  pueblo: ROTULO_PUEBLO_GT[mayor], departamento: depto.departamento,
                })}
              </p>
              <div className="flex flex-wrap gap-1">
                {municipiosTop.map(m => (
                  <span key={m.codigo} className="text-[10px] px-2 py-0.5 rounded-full bg-earth-400/10 text-earth-700 border border-earth-400/30">
                    {m.municipio} <span className="text-earth-700/60">· {formatearNumero(m[mayor], locale)}</span>
                  </span>
                ))}
              </div>
            </>}

            <Cautela claim={t('Esto es una jurisdicción, no un territorio.')}>
              {t('El censo baja hasta lugar poblado y trae el centroide de cada uno, y eso no se usa: un centroide censal no dibuja dónde vive un pueblo. Lo que se muestra es el municipio, que es una división administrativa y contesta cuánta gente de cada pueblo fue censada ahí.')}
            </Cautela>

            <Cautela claim={t('Falta la otra fuente.')}>
              {t('No se encontró {organismo}: {motivo}. O sea que acá hay censo y no hay registro, y las dos cosas contestan preguntas distintas.', {
                organismo: t(REGISTRO_GT_FALTANTE.organismo),
                motivo:    t(REGISTRO_GT_FALTANTE.motivo),
              })}
            </Cautela>

            <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
              <a href={FUENTE_CENSO_2018_GT.url} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
                <ExternalLink className="w-3 h-3 shrink-0" /> {FUENTE_CENSO_2018_GT.label}
              </a>
              <p className="text-[10px] text-ink-700/50 leading-relaxed">
                {t('{atribucion}. {licencia}. En todo el país son {maya} personas del pueblo Maya —el {pctMaya}%—, {xinka} Xinka —el {pctXinka}%— y {garifuna} Garífuna, sobre {poblacion} personas censadas en {municipios} municipios. La pregunta se le hizo a toda la población y las categorías del cuadro suman exactamente ese total: no hay «no declarado».', {
                  atribucion: FUENTE_CENSO_2018_GT.atribucion,
                  licencia:   t(FUENTE_CENSO_2018_GT.licencia),
                  maya:       formatearNumero(CENSO_GT_PAIS.maya, locale),
                  pctMaya:    reescribirNumero(PORCENTAJES_PAIS_GT.maya, locale),
                  xinka:      formatearNumero(CENSO_GT_PAIS.xinka, locale),
                  pctXinka:   reescribirNumero(PORCENTAJES_PAIS_GT.xinka, locale),
                  garifuna:   formatearNumero(CENSO_GT_PAIS.garifuna, locale),
                  poblacion:  formatearNumero(CENSO_GT_PAIS.poblacion, locale),
                  municipios: CENSO_GT_PAIS.municipios,
                })}
              </p>
            </div>
          </>;
        })()}

        {/* Los países que entran sólo con la cifra nacional.

            No es un adelanto de algo mejor: es lo que se puede decir hoy sin
            pedirle permiso a nadie, porque citar un número con su fuente no es
            redistribuir una tabla. El dato local espera una autorización escrita
            en seis de los once; en Canadá espera un relevamiento subnacional, y
            en Estados Unidos espera que alguien declare por escrito
            qué se puede hacer con un dato que ya está publicado entero.

            Lo que esta tarjeta tiene que hacer bien es no dejar que el número se
            lea como más de lo que es: va con la pregunta literal, con el universo
            y con la lista de lo que no dice, que es la parte importante. */}
        {paisNac && <>
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
            {paisNac.operativo} · {t(paisNac.pais)}
          </p>

          <div className="bg-bone-50 rounded-lg p-2.5 border border-bone-200">
            {/* Tres oraciones enteras, una por forma de contestar, y no una
                con el «personas» de un lado y el resto del otro: la cifra y
                lo que la rodea no van en el mismo orden en todos los
                idiomas. El énfasis viaja con `*…*`. */}
            <p className="text-xs text-ink-700/80 leading-relaxed">
              {paisNac.total !== null ? (() => {
                const pct = reescribirNumero(porcentajeNacional(paisNac) ?? '', locale) || null;
                if (!pct) {
                  return tr('*{personas} personas* en todo el país.', {
                    personas: formatearNumero(paisNac.total, locale),
                  }, texto => <strong className="text-ink-700">{texto}</strong>);
                }
                return paisNac.base !== null && paisNac.baseDice !== null
                  ? tr('*{personas} personas* en todo el país: el {porcentaje}% de {base} {baseDice}.', {
                    personas:   formatearNumero(paisNac.total, locale),
                    porcentaje: pct,
                    base:       formatearNumero(paisNac.base, locale),
                    baseDice:   t(paisNac.baseDice),
                  }, texto => <strong className="text-ink-700">{texto}</strong>)
                  : tr('*{personas} personas* en todo el país, el {porcentaje}% según {organismo}.', {
                    personas:   formatearNumero(paisNac.total, locale),
                    porcentaje: pct,
                    organismo:  paisNac.organismoSigla,
                  }, texto => <strong className="text-ink-700">{texto}</strong>);
              })() : (() => {
                // La invariante del módulo: cuando no hay total, hay
                // porcentaje publicado, base y universo —hoy es un solo país,
                // Uruguay—. Si alguna vez entra uno que la rompa, acá sale
                // lo único cierto en vez de una oración con un hueco: una
                // marca sin valor queda a la vista.
                const { porcentajePublicado: pct, base, baseDice } = paisNac;
                if (pct === null || base === null || baseDice === null) {
                  return tr('*{organismo} no publica un total de personas*, así que acá no hay uno.', {
                    organismo: paisNac.organismoSigla,
                  }, texto => <strong className="text-ink-700">{texto}</strong>);
                }
                return tr('El {porcentaje}% de las {base} {baseDice} contestó que sí. *{organismo} no publica un total de personas*, así que acá no hay uno: sacarlo del porcentaje sería una estimación nuestra.', {
                  porcentaje: pct,
                  base:       formatearNumero(base, locale),
                  baseDice: t(baseDice),
                  organismo:  paisNac.organismoSigla,
                }, texto => <strong className="text-ink-700">{texto}</strong>);
              })()}
            </p>

            {/* La pregunta va como la publicó el organismo: es una cita, y las
                comillas son la marca. A quién se le preguntó lo contamos
                nosotros, y eso sí se traduce. */}
            <p className="text-[11px] text-ink-700/65 leading-relaxed mt-1.5">
              {t('La pregunta fue «{pregunta}» · {universo}', {
                pregunta: paisNac.pregunta, universo: t(paisNac.universo),
              })}
            </p>

            {paisNac.desglose.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {paisNac.desglose.map(d => (
                  <span key={d.etiqueta}
                    className="text-[10px] px-1.5 py-0.5 bg-white rounded border border-bone-200 text-ink-700/70">
                    {t(d.etiqueta)} {formatearNumero(d.personas, locale)}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Lo que el número no dice va adentro de la cautela y no afuera:
              es, exactamente, el «por qué». */}
          <Cautela claim={t('No hay dato del lugar del predio.')}>
            {t('Es el número de todo el país y nada más: {porQue}.', {
              porQue: t(paisNac.porQueNoHayDatoLocal),
            })}
            <ul className="mt-1.5 space-y-1">
              {paisNac.loQueNoDice.map((dice, i) => (
                <li key={i} className="flex gap-1.5">
                  <span className="text-clay-400 shrink-0">·</span>
                  <span>{t(dice)}</span>
                </li>
              ))}
            </ul>
          </Cautela>

          <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
            <a href={paisNac.fuente.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {paisNac.fuente.label}
            </a>
            <p className="text-[10px] text-ink-700/50 leading-relaxed">
              {paisNac.organismo} ({paisNac.organismoSigla}). {t(paisNac.licencia)}.
            </p>
            {/* Statistics Canada exige esta frase textual en cualquier producto
                derivado. No es decorativa: es la condición de la licencia. */}
            {paisNac.atribucionExigida && (
              <p className="text-[10px] text-ink-700/45 leading-relaxed italic">
                {paisNac.atribucionExigida}
              </p>
            )}
          </div>
        </>}
      </Seccion>}

      {/* Saberes territoriales — capa 2. Separada de los saberes de la ficha a
          propósito: aquéllos describen un bioma, éstos son de comunidades
          concretas y sólo aparecen si el predio cae dentro de un polígono con
          procedencia y licencia verificadas. */}
      {pestana === 'saberes' && saberesTerritorio.length > 0 && <Seccion icon={<MapPin className="w-3.5 h-3.5" />} titulo={t('Saber territorial documentado acá')} enCastellano>
        <div className="space-y-2">
          {saberesTerritorio.map(({ saber, geometria }) => (
            <div key={saber.id} className="bg-white rounded-lg p-3 border border-clay-200">
              <p className="text-xs font-semibold text-ink-700">{saber.nombre}</p>
              <p className="text-[10px] text-ink-700/60 mt-0.5">{t('Portan: {quienes}', { quienes: saber.portadores })}</p>
              <p className="text-xs text-ink-700/80 leading-relaxed mt-1.5">{saber.sintesisPublica}</p>
              {saber.cautelas.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {saber.cautelas.map((c, i) => (
                    <li key={i} className="text-[11px] text-clay-700 leading-relaxed flex gap-1.5">
                      <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" /><span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
                {saber.fuentes.map((f, i) => (
                  <a key={i} href={f.url} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
                    <ExternalLink className="w-3 h-3 shrink-0" /> {f.label}
                  </a>
                ))}
                <p className="text-[10px] text-ink-700/50 leading-relaxed">
                  {t('Territorio según')}{' '}
                  <a href={geometria.url} target="_blank" rel="noreferrer" className="underline">{geometria.fuente}</a> · {geometria.licencia}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-ink-700/55 leading-relaxed mt-2">
          {t('Aparece porque el predio cae dentro del territorio documentado, no por el país ni por la ecorregión. Es una descripción publicada, no una recomendación de manejo: lo que corresponda hacer se conversa con quienes portan el saber.')}
        </p>
      </Seccion>}

      {/* Análogos del mundo — dependen del clima, no de la ficha. Pueden faltar:
          el hielo permanente no tiene sistema agrícola análogo. */}
      {pestana === 'analogos' && analogos && <Seccion icon={<Globe2 className="w-3.5 h-3.5" />} titulo={t('Análogos en el mundo · {ficha}', { ficha: analogos.titulo })} enCastellano>
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
          {t('Regiones con clima parecido')} <span className="font-mono text-ink-700/40">{analogos.clase}</span>
        </p>
        <div className="flex flex-wrap gap-1 mb-2">
          {analogos.regiones.map(r => (
            <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-water-500/10 text-water-700 border border-water-500/20">{r}</span>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">{t('Técnicas y sistemas análogos')}</p>
        <ul className="space-y-1">
          {analogos.tecnicas.map((tecnica, i) => (
            <li key={i} className="text-xs text-ink-700/75 leading-relaxed flex gap-1.5">
              <span className="text-moss-700 mt-0.5">→</span><span>{tecnica}</span>
            </li>
          ))}
        </ul>
        {/* Los sistemas van nombrados, sin explicar: las fuentes son el desarrollo. */}
        <div className="mt-2 pt-2 border-t border-bone-200 space-y-1">
          {analogos.fuentes.map((f, i) => (
            <a key={i} href={f.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-[11px] text-water-500 hover:text-water-700 transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {f.label}
            </a>
          ))}
        </div>
        {analogos.aviso && <p className="text-[10px] text-ink-700/60 leading-relaxed mt-2">{oracion(analogos.aviso)}</p>}
      </Seccion>}

      {/* ── El clima al que va el predio ────────────────────────────────────
          Va después de los análogos del presente y no antes: primero dónde
          está el predio, después a dónde se dirige. Y muestra los análogos de
          la clase FUTURA, que es el aporte que ninguna otra pantalla hace:
          quién cultiva hoy, en algún lugar del mundo, en el clima que este
          predio va a tener. */}
      {pestana === 'analogos' && futuro && (
        <div className="rounded-xl border border-water-200 bg-water-50/50 overflow-hidden">
          <div className="px-3 py-2 border-b border-water-200 flex items-center gap-1.5 text-water-700">
            <Compass className="w-3.5 h-3.5" />
            <p className="text-xs font-medium text-ink-700">{t('A dónde va este clima')}<MarcaCastellano /></p>
          </div>

          <div className="p-3 space-y-3">
            <div className="flex items-center gap-2">
              <div className="text-center">
                <p className="font-mono text-sm font-bold text-ink-700">{futuro.presente.codigo}</p>
                <p className="text-[9px] text-ink-700/50">{t('hoy')}</p>
              </div>
              <span className="text-ink-700/30">→</span>
              <div className="text-center">
                <p className={`font-mono text-sm font-bold ${futuro.estable ? 'text-ink-700' : 'text-clay-700'}`}>
                  {futuro.futuro.codigo}
                </p>
                <p className="text-[9px] text-ink-700/50">2071-2099</p>
              </div>
              {/* La descripción de la clase futura viene de las tablas de
                  Köppen, que son un bloque declarado desde la 2d-1. */}
              <p className="text-[10px] text-ink-700/65 leading-tight ml-1">{t(futuro.futuro.descripcion)}</p>
            </div>

            {futuro.estable ? (
              <p className="text-[11px] text-ink-700/75 leading-relaxed">
                {t('La clase no cambia. Eso es una buena noticia y vale escribirla: el sistema que diseñes hoy sigue siendo el que le corresponde al lugar dentro de varias décadas.')}
              </p>
            ) : (
              <>
                {futuro.queCambia && (
                  <p className="text-[11px] text-ink-700/80 leading-relaxed">
                    {/* `queCambia` sale de `queSeMueve` de `koppenBeck.ts`,
                        que es un bloque declarado. */}
                    {tr('Lo que se mueve es *{queCambia}*.', {
                      queCambia: t(futuro.queCambia),
                    })}
                  </p>
                )}
                <ul className="space-y-1">
                  {futuro.consecuencias.map((c, i) => (
                    <li key={i} className="text-[11px] text-ink-700/75 leading-relaxed flex gap-1.5">
                      <span className="text-water-700 mt-0.5">→</span><span>{t(c)}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* Los análogos del futuro: el puente entre un código y una decisión. */}
            {futuro.analogos && (
              <div className="border-t border-water-200 pt-2">
                <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
                  {t('Ese clima hoy existe en · {ficha}', { ficha: futuro.analogos.titulo })}
                </p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {futuro.analogos.regiones.map(r => (
                    <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-white text-water-700 border border-water-200">{r}</span>
                  ))}
                </div>
                <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">{t('Y ahí se cultiva así')}</p>
                <ul className="space-y-1">
                  {futuro.analogos.tecnicas.map((tecnica, i) => (
                    <li key={i} className="text-xs text-ink-700/75 leading-relaxed flex gap-1.5">
                      <span className="text-moss-700 mt-0.5">→</span><span>{tecnica}</span>
                    </li>
                  ))}
                </ul>
                {futuro.analogos.aviso && (
                  <p className="text-[10px] text-ink-700/60 leading-relaxed mt-2">{oracion(futuro.analogos.aviso)}</p>
                )}
              </div>
            )}

            {/* El desfasaje de horizonte y las tres advertencias. No son letra
                chica: sin ellas el bloque se lee como un pronóstico, y no lo es. */}
            <div className="border-t border-water-200 pt-2 space-y-1.5">
              <p className="text-[10px] text-ink-700/60 leading-relaxed flex gap-1">
                <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5 text-clay-700/60" />
                {t(futuro.horizonte)}
              </p>
              {futuro.advertencias.map((aviso, i) => (
                <p key={i} className="text-[9px] text-ink-700/50 leading-relaxed pl-4">{t(aviso)}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fuentes */}
      {ficha && pestana === 'ecosistema' && <Seccion icon={<BookOpen className="w-3.5 h-3.5" />} titulo={t('Para profundizar')}>
        <div className="space-y-1">
          {ficha.fuentes.map((f, i) => (
            <a key={i} href={f.url} target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-water-500 hover:text-water-700 font-medium transition-colors">
              <ExternalLink className="w-3 h-3 shrink-0" /> {f.label}
            </a>
          ))}
        </div>
      </Seccion>}

      {/* La nota al pie, y la oración que explica la marca «ES». Va una vez
          acá abajo y no al lado de cada párrafo: ver el encabezado. */}
      <p className="text-[9px] text-ink-700/45 leading-tight pt-1 border-t border-bone-200">
        {t('Contenido curado de divulgación, derivado del clima y la ubicación. Orientativo — verificá los saberes locales con las comunidades y fuentes de tu zona, que siempre tienen el conocimiento más preciso del lugar.')}
        {enOtroIdioma && <> {t('Las secciones marcadas con «ES» están en castellano: las fichas del territorio todavía no se tradujeron.')}</>}
        {bioma.ecorregion && <> {t(ATRIBUCION_RESOLVE)}</>}
      </p>
    </div>
  );
}

const ROTULO_VIGENCIA: Record<VigenciaPractica, string> = {
  en_uso:       'En uso',
  en_retroceso: 'En retroceso',
  historica:    'Documentada',
};

/** `historica` no lleva color de alarma: que una práctica no se haga más es un
 *  dato del registro, no una falla del predio. */
const ESTILO_VIGENCIA: Record<VigenciaPractica, string> = {
  en_uso:       'bg-moss-100 text-moss-900 border-moss-200',
  en_retroceso: 'bg-clay-100 text-clay-900 border-clay-200',
  historica:    'bg-bone-100 text-ink-700/70 border-bone-300',
};

function Seccion({ icon, titulo, enCastellano, children }: { icon: React.ReactNode; titulo: string; enCastellano?: boolean; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200 flex items-center gap-1.5 text-moss-700">
        {icon}<p className="text-xs font-medium text-ink-700">{titulo}{enCastellano && <MarcaCastellano />}</p>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function DatoLinea({ icon, label, texto }: { icon: React.ReactNode; label: string; texto: string }) {
  return (
    <div className="flex gap-1.5 mb-2 last:mb-0">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <p className="text-xs text-ink-700/75 leading-relaxed">
        <span className="font-semibold text-ink-700">{label}: </span>{texto}
      </p>
    </div>
  );
}

/**
 * Las cuatro preguntas que contesta este panel, cada una en su ficha.
 *
 * No son cuatro cajones para repartir texto: son cuatro preguntas distintas que
 * antes competían por el mismo scroll.
 *   · ecosistema — qué es este lugar, según la ecorregión
 *   · saberes    — qué se hizo acá, fechado, y de quién es cuando se sabe
 *   · pueblos    — qué dicen los censos del Estado sobre quién vive acá
 *   · analogos   — a qué se parece en el mundo y a dónde va el clima
 */
type PestanaContexto = 'ecosistema' | 'saberes' | 'pueblos' | 'analogos';
