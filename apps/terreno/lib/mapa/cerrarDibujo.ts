/**
 * Cierre de un trazo en curso: convertir los vértices acumulados en un
 * `ElementoDibujo` del documento.
 *
 * Antes esto era una cadena de `if` dentro del componente, y cada rama repetía
 * su propia condición de largo (`>= 2`, `>= 3`, `=== 2`). El problema no era la
 * repetición sino lo que pasaba cuando ninguna rama daba: el handler igual
 * vaciaba los vértices, así que cerrar un polígono con dos puntos —o una cota
 * con tres— borraba el trazo sin crear nada y sin decir por qué. El usuario veía
 * desaparecer su trabajo y no tenía forma de saber que le faltaba un clic.
 *
 * Acá el mínimo de cada tipo se declara una vez, `motivoNoCierra` dice qué
 * falta y `cerrarDibujo` sólo construye cuando puede: el llamador conserva los
 * vértices si le devuelve `null`.
 */
import type { Aviso } from '@/lib/aviso';
import type { TipoDibujo, ElementoDibujo, DibujoEnCurso } from '@/lib/dibujos';
import { distanciaMetros } from '@/lib/dibujos';
import type { HerramientaDibujo, Punto } from '@/lib/mapa/modoMapa';

/**
 * Cuántos vértices necesita cada tipo para existir.
 *
 * `punto` y `texto` se colocan de un clic y nunca pasan por un trazo en curso;
 * están acá para que el registro cubra el tipo completo y agregar una forma
 * nueva obligue a decidir su mínimo.
 */
export const VERTICES_MINIMOS: Record<TipoDibujo, number> = {
  linea:    2,
  curva:    2,
  poligono: 3,
  circulo:  2,   // centro + un punto del borde
  cota:     2,   // los dos extremos de la medida
  flecha:   2,   // origen + punta
  punto:    1,
  texto:    1,
};

/** Los tipos que se dibujan acumulando clics. */
export type TipoTrazo = Exclude<TipoDibujo, 'punto' | 'texto'>;

export function esTrazo(t: TipoDibujo): t is TipoTrazo {
  return t !== 'punto' && t !== 'texto';
}

/**
 * Qué forma guarda cada herramienta.
 *
 * Tres herramientas no son formas sino variantes de otra: el rectángulo se
 * guarda como polígono, la mano libre como línea y el radio de acción como
 * círculo. Esa traducción estaba escrita a mano en tres lugares del componente
 * —al empezar un trazo, al cambiar de herramienta y al armar la vista previa
 * CAD— y las tres tenían que acordarse de las mismas tres excepciones.
 *
 * `null` para las que no guardan nada: `seleccion` edita lo que ya está y
 * `medir` no persiste.
 */
const TIPO_BASE: Record<HerramientaDibujo, TipoDibujo | null> = {
  seleccion: null,
  medir:     null,
  rectangulo:   'poligono',
  mano_libre:   'linea',
  radio_accion: 'circulo',
  linea: 'linea', curva: 'curva', poligono: 'poligono', circulo: 'circulo',
  texto: 'texto', cota: 'cota', flecha: 'flecha', punto: 'punto',
};

export function tipoBaseDe(h: HerramientaDibujo): TipoDibujo | null {
  return TIPO_BASE[h];
}

/**
 * Las herramientas que se cierran solas al llegar a su mínimo de vértices.
 *
 * Un círculo queda definido con centro y borde: pedir Enter después sería pedir
 * una confirmación de algo que ya no puede cambiar. En cambio una línea o un
 * polígono siguen aceptando puntos, así que esperan a que el usuario diga basta.
 */
const CIERRA_SOLA: Record<HerramientaDibujo, boolean> = {
  circulo: true, radio_accion: true, cota: true, rectangulo: true, flecha: true,
  linea: false, curva: false, poligono: false, mano_libre: false,
  punto: false, texto: false, seleccion: false, medir: false,
};

export function cierraSola(h: HerramientaDibujo): boolean {
  return CIERRA_SOLA[h];
}

/** Las cuatro esquinas del rectángulo que definen dos puntos opuestos. */
export function rectanguloDesdeEsquinas(a: Punto, b: Punto): Punto[] {
  return [
    { lat: a.lat, lng: a.lng },
    { lat: a.lat, lng: b.lng },
    { lat: b.lat, lng: b.lng },
    { lat: b.lat, lng: a.lng },
  ];
}

const NOMBRE_FORMA: Record<TipoTrazo, string> = {
  linea:    'Una línea',
  curva:    'Una curva',
  poligono: 'Un polígono',
  circulo:  'Un círculo',
  cota:     'Una cota',
  flecha:   'Una flecha',
};

export function puedeCerrar(d: DibujoEnCurso): boolean {
  return esTrazo(d.tipo) && d.vertices.length >= VERTICES_MINIMOS[d.tipo];
}

/** Los mínimos de un trazo son dos o tres puntos: el plural no necesita otra oración. */
const PLANTILLAS_NO_CIERRA = {
  unClic:  'Esta forma se coloca con un solo clic.',
  ninguno: '{forma} necesita {minimo} puntos: todavía no marcaste ninguno.',
  uno:     '{forma} necesita {minimo} puntos: marcaste 1.',
  varios:  '{forma} necesita {minimo} puntos: marcaste {puestos}.',
} as const;

/**
 * Por qué no se puede cerrar todavía, en palabras que sirvan en pantalla.
 * `null` cuando sí se puede.
 */
export function motivoNoCierra(d: DibujoEnCurso): Aviso | null {
  if (!esTrazo(d.tipo)) return { clave: PLANTILLAS_NO_CIERRA.unClic };
  const minimo  = VERTICES_MINIMOS[d.tipo];
  const puestos = d.vertices.length;
  if (puestos >= minimo) return null;
  return {
    clave: puestos === 0 ? PLANTILLAS_NO_CIERRA.ninguno
      : puestos === 1 ? PLANTILLAS_NO_CIERRA.uno
      : PLANTILLAS_NO_CIERRA.varios,
    datos: puestos > 1 ? { minimo, puestos } : { minimo },
    rotulos: { forma: NOMBRE_FORMA[d.tipo] },
  };
}

/**
 * Lo que el trazo no puede saber de sí mismo: quién lo va a firmar y con qué
 * apariencia. El polígono admite dos disfraces —el sello de un elemento del
 * catálogo, o un espejo de agua— y en ambos casos el color y la opacidad los
 * manda el disfraz, no la paleta de dibujo.
 */
export interface ContextoCierre {
  id:      string;
  color:   string;
  capaId?: string;
  elementoPoli?: { color: string; opacidad: number; emoji?: string; nombre?: string } | null;
  /** Nombre ya numerado del espejo («Espejo de agua 3»); lo cuenta el llamador. */
  nombreEspejo?: string | null;
  /**
   * Con qué herramienta se dibujó, cuando eso cambia la apariencia: el radio de
   * acción es un círculo casi transparente, para que se lea el terreno abajo.
   * (El rectángulo no entra acá: sus cuatro esquinas se arman antes, con
   * `rectanguloDesdeEsquinas`, y lo que llega es un polígono como cualquier otro.)
   */
  variante?: HerramientaDibujo | null;
}

/**
 * Construye el elemento, o `null` si al trazo todavía le faltan vértices.
 *
 * Devolver `null` en vez de lanzar es a propósito: el llamador tiene que poder
 * preguntar sin romper, y `motivoNoCierra` le da el texto para explicar.
 */
export function cerrarDibujo(d: DibujoEnCurso, ctx: ContextoCierre): ElementoDibujo | null {
  if (!puedeCerrar(d)) return null;

  const { id, color, capaId } = ctx;
  const verts = d.vertices;

  switch (d.tipo as TipoTrazo) {
    case 'linea':
      return { id, tipo: 'linea', color, vertices: verts, grosor: 3, capaId };

    case 'curva':
      return { id, tipo: 'curva', color, vertices: verts, grosor: 3, capaId };

    case 'flecha':
      return { id, tipo: 'flecha', color, vertices: verts, grosor: 3, capaId };

    case 'poligono': {
      const el = ctx.elementoPoli;
      if (el) {
        return {
          id, tipo: 'poligono', vertices: verts, capaId,
          color: el.color, opacidad: el.opacidad, simbolo: el.emoji, nombre: el.nombre,
        };
      }
      if (ctx.nombreEspejo) {
        return { id, tipo: 'poligono', vertices: verts, capaId, color: '#1E88E5', opacidad: 0.42, nombre: ctx.nombreEspejo };
      }
      return { id, tipo: 'poligono', vertices: verts, capaId, color, opacidad: 0.22 };
    }

    // Estos dos se definen con dos puntos. Antes exigían exactamente dos y
    // descartaban el trazo si había más; ahora toman los dos primeros, que son
    // los que el usuario marcó primero y los que la forma necesita.
    case 'circulo': {
      const [a, b] = verts as [{ lat: number; lng: number }, { lat: number; lng: number }];
      return {
        id, tipo: 'circulo', color, capaId,
        lat: a.lat, lng: a.lng,
        radio: distanciaMetros(a.lat, a.lng, b.lat, b.lng),
        // El radio de acción se dibuja encima del predio para leer distancias:
        // más relleno que eso tapa lo que se está midiendo.
        opacidad: ctx.variante === 'radio_accion' ? 0.08 : 0.18,
      };
    }

    case 'cota':
      return { id, tipo: 'cota', color, capaId, vertices: verts.slice(0, 2) };
  }
}

/**
 * Cuántos vértices le faltan al trazo para poder cerrarse (0 si ya puede).
 *
 * Es el mismo dato que `motivoNoCierra` cuenta en palabras, pero en número: el
 * banner del mapa lo necesita para no prometer «Enter finaliza» antes de tiempo.
 */
export function faltanVertices(d: DibujoEnCurso): number {
  return Math.max(0, VERTICES_MINIMOS[d.tipo] - d.vertices.length);
}
