import { describe, expect, it } from 'vitest';
import { construirLeyenda, type DatosLeyenda } from '@/lib/leyendaMapa';
import { textos } from '@/lib/textos';
import { EQUINOCCIOS } from '@/lib/estaciones';

/**
 * La leyenda del plano que se exporta.
 *
 * Existe por una razón concreta: esta leyenda tuvo durante meses tres rótulos
 * equivocados en medio planeta —«Solsticio de verano (21 dic)» escrito a mano,
 * que en Ámsterdam es el día más corto— y, viviendo adentro de un `useMemo`
 * de un componente de cuatro mil líneas, no había forma de preguntárselo. El
 * comentario de al lado decía que se arreglaba «con la rebanada del arco
 * solar»; esa rebanada fue la 2d-3 y esto quedó afuera.
 *
 * Y la otra mitad: que todo lo que sale de acá pase por el traductor. La
 * leyenda parecía una lista de nombres de capa y no lo es —se arma al entrar
 * en modo captura y no se guarda en el proyecto—, así que tres de sus
 * oraciones estaban escritas en literales de plantilla al lado de las claves
 * que ya existían, traducidas y pagas, para el panel de capas.
 */

const es = textos('es');
const pt = textos('pt');

/** Un mapa con todo apagado, para prender de a una cosa. */
function base(): DatosLeyenda {
  return {
    capas: {
      terreno: false, terrariumElev: false, shaderElev: false,
      shaderPend: false, curvasNivel: false, arcSolar: false,
    },
    hayPredio: true,
    terrarium: { min: 0, max: 500 },
    shader:    null,
    paleta:    { elev: 'viridis', pend: 'semaforo' },
    curvas:    { hay: false, color: '#E91E63', intervaloM: null },
    latArco:   null,
    zonas: [], sectores: [], caminos: [], aguadas: [], pines: [], dibujos: [],
  };
}

const rotulos = (d: DatosLeyenda, t = es) => construirLeyenda(d, t).map(i => i.label);

describe('la leyenda del plano', () => {
  it('CON TODO APAGADO NO DICE NADA', () => {
    expect(construirLeyenda(base(), es)).toEqual([]);
  });

  it('EL PREDIO NECESITA EL POLÍGONO CERRADO, NO SÓLO LA CAPA', () => {
    const d = base();
    d.capas.terreno = true;
    expect(rotulos(d)).toEqual(['Predio']);
    d.hayPredio = false;
    expect(rotulos(d)).toEqual([]);
  });

  // ── Lo que esta leyenda decía mal en medio planeta ───────────────────────

  it('EN EL SUR, EL SOLSTICIO DE DICIEMBRE ES EL DE VERANO', () => {
    const d = base();
    d.capas.arcSolar = true;
    d.latArco = -31.4;   // Córdoba
    expect(rotulos(d)).toEqual([
      'Solsticio de verano (21 dic)',
      EQUINOCCIOS,
      'Solsticio de invierno (21 jun)',
    ]);
  });

  it('EN EL NORTE ES EL DE INVIERNO, QUE ES LO QUE ESTABA AL REVÉS', () => {
    const d = base();
    d.capas.arcSolar = true;
    d.latArco = 52.37;   // Ámsterdam
    expect(rotulos(d)).toEqual([
      'Solsticio de invierno (21 dic)',
      EQUINOCCIOS,
      'Solsticio de verano (21 jun)',
    ]);
  });

  it('EN EL TRÓPICO NO ES NINGUNA DE LAS DOS COSAS', () => {
    const d = base();
    d.capas.arcSolar = true;
    d.latArco = -3.1;    // Manaos
    expect(rotulos(d)).toEqual([
      'Solsticio de diciembre (21 dic)',
      EQUINOCCIOS,
      'Solsticio de junio (21 jun)',
    ]);
  });

  it('SIN LATITUD CONTESTA COMO EN EL TRÓPICO, QUE ES LO QUE NO AFIRMA NADA', () => {
    // Un predio sin mojones no tiene centro. El nombre neutro es el honesto:
    // «verano» sería una afirmación sobre un hemisferio que no se sabe.
    const d = base();
    d.capas.arcSolar = true;
    expect(rotulos(d)[0]).toBe('Solsticio de diciembre (21 dic)');
  });

  // ── Que todo lo nuestro pase por el traductor ───────────────────────────

  it('LAS SEIS CAPAS DE RELIEVE HABLAN PORTUGUÉS', () => {
    const d = base();
    d.capas = {
      terreno: true, terrariumElev: true, shaderElev: true,
      shaderPend: true, curvasNivel: true, arcSolar: false,
    };
    d.shader = { elev_min: 120.4, elev_max: 340.7, pend_max: 12.3 };
    d.curvas = { hay: true, color: '#E91E63', intervaloM: 5 };
    expect(rotulos(d, pt)).toEqual([
      'Propriedade',
      'Hipsométrico global (0–500 m)',
      'Elevação da propriedade (120–341 m)',
      'Declividade (0–12 %)',
      'Curvas de nível (a cada 5 m)',
    ]);
  });

  it('SIN INTERVALO, LAS CURVAS SON OTRA ORACIÓN ENTERA', () => {
    const d = base();
    d.capas.curvasNivel = true;
    d.curvas = { hay: true, color: '#E91E63', intervaloM: null };
    expect(rotulos(d)).toEqual(['Curvas de nivel']);
    expect(rotulos(d, pt)).toEqual(['Curvas de nível']);
  });

  it('LAS CURVAS NECESITAN QUE HAYA ALGUNA CALCULADA', () => {
    const d = base();
    d.capas.curvasNivel = true;
    expect(rotulos(d)).toEqual([]);
  });

  // ── Y que lo que escribió el usuario no pase ────────────────────────────

  it('EL NOMBRE QUE ESCRIBIÓ EL USUARIO NO ES UNA CLAVE', () => {
    // «Capa» está en el catálogo —es el rótulo de la barra de dibujo, y en
    // portugués es «Camada»—. Un camino que el usuario llamó «Capa» tiene
    // que seguir llamándose «Capa» en los dos idiomas: traducir el nombre de
    // un objeto del plano sería renombrarle el plano a alguien.
    const d = base();
    d.caminos = [{ color: '#000', nombre: 'Capa' }];
    expect(rotulos(d, pt)).toEqual(['Capa']);
  });

  it('UN PIN, UNA AGUADA Y UN DIBUJO VAN CON SU NOMBRE Y SU FORMA', () => {
    const d = base();
    d.aguadas = [
      { tipo: 'represa', nombre: 'Represa alta' },
      { tipo: 'swale',   nombre: 'Swale 1' },
    ];
    d.pines   = [{ icono: '💧', nombre: 'Vertiente' }];
    d.dibujos = [
      { nombre: 'Lindero norte', tipo: 'linea',    color: '#111' },
      { nombre: 'Cantero',       tipo: 'poligono', color: '#222' },
      { tipo: 'linea', color: '#333' },
    ];
    expect(construirLeyenda(d, es)).toEqual([
      { icon: '🏊', label: 'Represa alta' },
      { color: '#26A69A', dash: true, label: 'Swale 1' },
      { icon: '💧', label: 'Vertiente' },
      { color: '#111', dash: true,  label: 'Lindero norte' },
      { color: '#222', dash: false, label: 'Cantero' },
    ]);
  });

  it('UNA FILA POR CATEGORÍA Y NO UNA POR OBJETO', () => {
    // La leyenda dice qué significa cada color; diez huertas son un color.
    const d = base();
    d.zonas = [
      { categoria: 'huerta' }, { categoria: 'huerta' }, { categoria: 'frutales' },
    ];
    d.sectores = [{ tipo: 'viento_ppal' }, { tipo: 'viento_ppal' }];
    expect(rotulos(d)).toEqual([
      'Huerta / jardín', 'Monte frutal', 'Viento predominante',
    ]);
  });

  it('EL COLOR PROPIO DE UNA ZONA LE GANA AL DE SU CATEGORÍA', () => {
    const d = base();
    d.zonas = [{ categoria: 'huerta', color: '#ABCDEF' }];
    expect(construirLeyenda(d, es)[0]?.color).toBe('#ABCDEF');
  });

  it('LAS DOS TABLAS QUE TODAVÍA NO HABLAN PASAN POR t() IGUAL', () => {
    // `CATEGORIAS_ZONA` y `TIPOS_SECTOR` no están declaradas como bloques
    // traducidos, así que hoy salen en castellano en los dos idiomas. Lo que
    // este test fija es que la traducción pase **en el borde**: el día que la
    // rebanada de zonificación declare esas tablas, esta leyenda empieza a
    // hablar portugués sola. Si alguien moviera el `t()` adentro de la tabla,
    // el `switch` que elige el color de una zona dejaría de encontrar su
    // rama.
    const d = base();
    d.zonas = [{ categoria: 'agua' }];
    expect(rotulos(d, pt)).toEqual(['Cuerpo de agua']);
  });
});
