import { describe, expect, it, vi } from 'vitest';
import type { InformeData } from '@/lib/informe';
import { contextoDelProyecto } from '@/lib/asistente/contexto';
import { PREFIJO_SISTEMA } from '@/lib/asistente/contrato';
import { bloquesDelTerritorio, ecorregionDelPredio, type EcorregionDelPredio } from '@/lib/asistente/territorio';
import { ecorregionDelPuntoServidor } from '@/lib/ecorregionServidor';

vi.mock('@/lib/ecorregionServidor', () => ({
  ecorregionDelPuntoServidor: vi.fn(async () => ({ ok: false, motivo: 'servicio_caido', detalle: { clave: '' } })),
}));

/** Yungas del sur: el caso es «qué me conviene plantar en el predio». */
const YUNGAS: EcorregionDelPredio = { estado: 'ok', eco: {
  eco_id: 504, eco_name: 'Southern Andean Yungas', bioma_num: 1, bioma_name: 'Tropical & Subtropical Moist Broadleaf Forests',
} };
const TEMP = [24, 23, 22, 18, 15, 12, 12, 14, 17, 20, 22, 24];
const LLUVIA = [190, 170, 160, 70, 25, 12, 10, 12, 20, 60, 110, 170];

const PREDIO = {
  nombre: 'P', fecha: '2027-01-02',
  mojones: [{ lat: -26.817283, lng: -65.283947 }, { lat: -26.8181, lng: -65.2821 }, { lat: -26.8193, lng: -65.2844 }],
  clima: {
    fuente: 'NASA POWER', precip_anual_mm: 1009, etp_anual_mm: 1200, tmean_anual_c: 18.6, viento_dir_ppal: 'NE',
    koppen: { codigo: 'Cwa', descripcion: 'Subtropical con invierno seco' },
    meses: TEMP.map((t, i) => ({ mes: `M${i + 1}`, precip_mm: LLUVIA[i], etp_mm: 100, tmean_c: t, tmin_c: t - 6, tmax_c: t + 6 })),
  },
} as unknown as InformeData;

describe('el asistente recibe con qué contestar qué plantar', () => {
  const texto = bloquesDelTerritorio(PREDIO, YUNGAS).join('\n\n');

  it('trae la ficha y los cultivos evaluados, sin riego ni huerta dibujados', () => {
    expect(texto).toContain('# El ecosistema del lugar');
    expect(texto).toMatch(/Van con este clima:\n- .+\): .+/);
    expect(texto).toContain('NO mira el suelo');
    expect(texto).not.toMatch(/\{\w+\}|undefined|NaN/);
  });

  it('separa lo documentado de lo que sólo el clima permite', () => {
    expect(texto).toContain('La lista es la de cultivos documentados');
    expect(texto).toContain('No están documentados acá, pero el clima los permite');
  });

  it('LAS COORDENADAS NO VIAJAN: llega el nombre de la ecorregión y no el punto', () => {
    expect(texto).toContain('Southern Andean Yungas');
    expect(texto).not.toMatch(/26[.,]81|65[.,]28/);
  });

  it('va antes de la lista de lo que falta', () => {
    const t = contextoDelProyecto(PREDIO, [], bloquesDelTerritorio(PREDIO, YUNGAS)).texto;
    expect(t.indexOf('# Qué se cultiva acá')).toBeGreaterThan(0);
    expect(t.indexOf('# Qué se cultiva acá')).toBeLessThan(t.indexOf('# Lo que este proyecto todavía no tiene'));
  });

  it('es idéntico entre dos preguntas, o el caché no acierta', () => {
    expect(bloquesDelTerritorio(PREDIO, YUNGAS).join()).toBe(bloquesDelTerritorio(structuredClone(PREDIO), YUNGAS).join());
  });

  it('sin la ecorregión lo dice en vez de darla por buena', () => {
    expect(bloquesDelTerritorio(PREDIO, { estado: 'no_se_pudo' }).join()).toContain('no se pudo consultar la ecorregión');
  });

  it('sin clima no dice nada', () => {
    expect(bloquesDelTerritorio({ ...PREDIO, clima: undefined }, YUNGAS)).toEqual([]);
  });
});

describe('el candado del plan es el de la pantalla', () => {
  it('Semilla no consulta la ecorregión ni lee la ficha, y sí los cultivos por clima', async () => {
    const donde = await ecorregionDelPredio(PREDIO, 'semilla');
    expect(donde).toEqual({ estado: 'otro_plan' });
    expect(ecorregionDelPuntoServidor).not.toHaveBeenCalled();
    const t = bloquesDelTerritorio(PREDIO, donde).join();
    expect(t).toContain('no están en el plan');
    expect(t).not.toContain('Flora nativa');
    expect(t).toContain('# Qué se cultiva acá');
  });

  it('si el servicio no contesta, no se cae', async () => {
    expect(await ecorregionDelPredio(PREDIO, 'personal')).toEqual({ estado: 'no_se_pudo' });
  });
});

describe('el contrato separa responder de afinar', () => {
  it('lo que falta no es condición para contestar', () => {
    expect(PREFIJO_SISTEMA).toContain('Nunca es una condición');
    expect(PREFIJO_SISTEMA).toContain('No mandás a dibujar');
    expect(contextoDelProyecto(PREDIO).texto).toContain('no te frena para contestar el resto');
  });

  it('y tampoco lo suelta: el dato que no está se dice, no se estima', () => {
    expect(PREFIJO_SISTEMA).toContain('decís que no lo podés dar, cuál falta');
    expect(PREFIJO_SISTEMA).toContain('No nombrás cultivos que no estén ahí');
    expect(contextoDelProyecto(PREDIO).texto).toContain('no lo estimes');
  });
});
