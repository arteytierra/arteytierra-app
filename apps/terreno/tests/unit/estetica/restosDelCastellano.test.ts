/**
 * Lo que salía en castellano en el informe inglés, y que ninguna prueba veía.
 *
 * Aparecieron el 01/01/2027, al imprimir un informe entero para quien va a leer
 * el inglés. Son todos de la misma clase: palabras sueltas en minúscula, siglas
 * y unidades escritas en el JSX, que la red de las oraciones descarta porque se
 * parecen a un id. Acá se dibuja la pantalla y se lee lo que quedó.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { CortinasPanel } from '@/components/CortinasPanel';
import { InformeView } from '@/components/InformeView';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { ubicacionTexto, type Presencia } from '@/lib/contextoActual';
import { conceptoDelRubro } from '@/lib/economia';
import type { InformeData } from '@/lib/informe';
import { calcularSectoresAuto } from '@/lib/sectores';
import { traducirAviso } from '@/lib/textos';
import { cargarCatalogo } from '@/lib/textos/cliente';
import { textos } from '@/lib/textos/servidor';
import { RUMBOS, azimutDeRumbo } from '@/lib/viento';

vi.mock('next/navigation', () => ({ useRouter: () => ({}), usePathname: () => '/', useSearchParams: () => new URLSearchParams() }));
beforeAll(async () => { await cargarCatalogo('en'); await cargarCatalogo('pt'); });

const texto = (html: string) => html.replace(/<[^>]+>/g, '|').replace(/&nbsp;|\u00a0/g, ' ').replace(/\|+/g, '|');

const clima = {
  lat: -34.7, lng: 148.8, precip_anual_mm: 640, etp_anual_mm: 1500, tmean_anual_c: 14,
  viento_dir_ppal: 'ONO', viento_dir_ppal_deg: 290, viento_medio_ms: 4.2, fuente: 'NASA POWER',
  aridez: { valor: 0.43, clase: 'Semiárido' },
  meses: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic'].map(mes => ({
    mes, precip_mm: 50, etp_mm: 120, balance_mm: -70, tmax_c: 22, tmin_c: 8, tmean_c: 15,
    viento_ms: 4, viento_dir: 'OSO', viento_dir_deg: 247.5,
  })),
};
const topo = {
  elev_min: 600, elev_max: 626, elev_media: 613, desnivel: 26, pendiente_pct: 5, pendiente_grados: 2.9,
  orientacion: 'NO', puntos: [], grilla: [], escurrimiento: { desde: { lat: -31, lng: -64, elevation: 626 }, hacia: { lat: -31.002, lng: -64.002, elevation: 600 } }, resolucion: '~30 m', fuente: 'Copernicus GLO-30', base: 'muestra',
};

const informe = (locale: 'es' | 'pt' | 'en') => {
  const datos = {
    nombre: 'Prueba', fecha: '2027-01-01T12:00:00.000Z', clima, topo,
    mojones: [[-31.0, -64.0], [-31.0, -64.002], [-31.002, -64.002]]
      .map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat, lng })),
    metricas: {
      area_m2: 20000, area_ha: 2, perimetro_m: 600,
      linderos: [{ desde: 1, hasta: 2, longitud: 191, azimut: 270, rumbo: 'S 90,0° O' }],
    },
    redAgua: { camino: 'Camino 1', material: 'PVC', diametro: 50, pn_recomendado: 6, caudal: '1 L/s', longitud_m: 320, presion_final_mca: 20, presion_min_mca: 15, velocidad_ms: 1 },
    riego: {
      cultivo: 'Tomate', sistema: 'Goteo', area_ha: 1, mes_pico: 'Ene', neto_pico_mm_dia: 6, bruto_pico_mm_dia: 7,
      caudal_continuo_ls: 1, volumen_anual_m3: 9000, intervalo_dias: 8, lamina_neta_mm: 50, caudal_operativo_ls: 3, horas_dia: 8,
    },
    economia: {
      moneda: 'USD', total: 0, porCategoria: [], ingresoAnual: 0, costoOperativoAnual: 0, margenAnual: 0, payback_anios: null,
      rubros: [
        { id: 'a', clave: 'esquinas', categoria: 'Cierres', concepto: 'Conjuntos de esquina', cantidad: 5, unidad: 'u', precioUnit: 0, subtotal: 0 },
        { id: 'b', categoria: 'Otros', concepto: 'Bomba de mi tío', cantidad: 1, unidad: 'u', precioUnit: 0, subtotal: 0 },
      ],
    },
  } as unknown as InformeData;
  return texto(renderToStaticMarkup(createElement(InformeView, { datos, locale })));
};

describe('el informe en inglés', () => {
  it('NO DEJA SIGLAS, UNIDADES NI RUMBOS EN CASTELLANO', () => {
    const t = informe('en');
    for (const resto of ['s.n.m.', 'c/8', '|ONO|', 'OSO 4', '|NO|', 'Conjuntos de esquina', '5 u|']) {
      expect(t, resto).not.toContain(resto);
    }
    for (const bien of ['a.s.l.', '|every 8 d|', '|WNW|', '|WSW 4|', '|NW|', 'flows towards', '|Corner assemblies|5 no.|']) {
      expect(t, bien).toContain(bien);
    }
    // Lo que escribió una persona no se toca.
    expect(t).toContain('|Bomba de mi tío|');
  });

  it('UN LINDERO Y UN CAÑO TIENEN LARGO, Y UN MOJÓN TIENE LONGITUD', () => {
    const t = informe('en');
    expect(t).toContain('|Latitude|Longitude|');
    expect(t).toContain('|Section|Length|');
    expect(t).toMatch(/\|Length\|320 m\|/);
    // En portugués estaba publicado con el mismo error.
    const p = informe('pt');
    expect(p).toContain('|Latitude|Longitude|');
    expect(p).toMatch(/\|Comprimento\|320 m\|/);
  });

  it('EN CASTELLANO SIGUE IGUAL', () => {
    const t = informe('es');
    for (const x of ['s.n.m.', '|c/8 d|', '|ONO|', '|OSO 4|', '|Conjuntos de esquina|5 u|']) expect(t, x).toContain(x);
  });
});

describe('el rumbo', () => {
  it('TIENE SU SIGLA INGLESA EN LAS DIECISÉIS PUNTAS', () => {
    const en = textos('en');
    for (const r of RUMBOS) expect(en(r)).toBe(r.replace(/O/g, 'W'));
  });

  it('EN EL SELECTOR SE TRADUCE EL TEXTO Y NO EL VALOR, QUE LO LEE EL MOTOR', () => {
    const nada = () => {};
    const html = renderToStaticMarkup(createElement(ProveedorIdioma, { locale: 'en', children: createElement(CortinasPanel, {
      terrenoListo: true, tieneCasa: true, dibujando: false, cortina: null, viento: null, rumboElegido: 'NO',
      onRumbo: nada, onIrAClima: nada, onSugerir: nada, onDibujar: nada, onCancelarDibujo: nada, onColocar: nada,
    }) }));
    const opciones = [...html.matchAll(/<option value="([^"]+)"[^>]*>([^<]+)</g)].map(m => [m[1]!, m[2]!] as const);
    expect(opciones).toHaveLength(16);
    for (const [valor] of opciones) expect(azimutDeRumbo(valor), valor).not.toBeNull();
    expect(opciones).toContainEqual(['ONO', 'WNW']);
  });

  it('VIAJA COMO RÓTULO EN LOS SECTORES Y EN EL CONTEXTO', () => {
    const en = textos('en');
    type Args = Parameters<typeof calcularSectoresAuto>;
    const sectores = calcularSectoresAuto(-34.7, clima as unknown as Args[1], topo as unknown as Args[2]);
    const dicho = sectores.flatMap(s => [s.nombre, ...(Array.isArray(s.notas) ? s.notas : [])])
      .map(a => (typeof a === 'string' ? a : traducirAviso(en, a))).join('\n');
    expect(dicho).toContain('WSW');
    expect(dicho).not.toMatch(/\b(?:NO|SO|ONO|OSO|NNO|SSO|O)\b/);
    const p = { clase: 'hidrocarburos', que: 'Pozo', cantidad: 1, dist_km: 3.4, rumbo: 'NNO' } as unknown as Presencia;
    expect(traducirAviso(en, ubicacionTexto(p))).toContain('NNW');
  });
});

describe('el concepto de un renglón', () => {
  it('RECONOCE EL CAÑO POR LA PLANTILLA Y RESPETA LO EDITADO', () => {
    const en = textos('en');
    const cano = conceptoDelRubro(en, { clave: 'caneria', concepto: 'Cañería 50 PN 6' });
    expect(cano).toContain('50');
    expect(cano).not.toContain('Cañería');
    expect(conceptoDelRubro(en, { clave: 'esquinas', concepto: 'Esquineros de quebracho' })).toBe('Esquineros de quebracho');
  });
});

describe('las palabras sueltas en minúscula', () => {
  it('TIENEN INGLÉS Y PORTUGUÉS, AUNQUE SE PAREZCAN A UN ID', () => {
    const en = textos('en'); const pt = textos('pt');
    for (const [es, ing, por] of [
      ['suministrado', 'supplied', 'fornecido'], ['estructuras', 'structures', 'estruturas'],
      ['subdivisiones', 'subdivisions', 'subdivisões'], ['accesos', 'access', 'acessos'],
      ['este', 'east', 'leste'], ['noreste', 'northeast', 'nordeste'], ['litros', 'litres', 'litros'],
      ['techo', 'limit', 'teto'],
    ] as const) {
      expect(en(es)).toBe(ing);
      expect(pt(es)).toBe(por);
    }
  });
});
