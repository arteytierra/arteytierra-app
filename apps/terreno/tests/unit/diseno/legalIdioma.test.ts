/**
 * Las tres páginas legales en portugués y en inglés, en lo que el guardia no puede ver.
 *
 * `tests/unit/estetica/textos.test.ts` ya les exige catálogo a las 105 claves
 * que las tres pantallas y `IdentificacionProveedor` pasan por `t()`, y ya
 * avisa si una oración se quedó sin traductor. Lo que no puede ver es lo que
 * trajo esta rebanada, y son cinco cosas:
 *
 * 1. **El nombre de las normas.** El criterio está escrito en
 *    `app/terminos/page.tsx`: `Ley 24.240`, `Ley 11.723`, `Ley 25.326`, la
 *    `Resolución 424/2020` y los organismos se nombran como se llaman, porque
 *    una norma con el nombre traducido deja de poder buscarse. Un criterio
 *    escrito en un comentario no es un criterio: el día que alguien «arregle»
 *    la traducción a «Lei 24.240» nada se pondría rojo. Acá se pone.
 * 2. **El orden de los énfasis.** Tres oraciones resaltan dos cosas distintas
 *    —un enlace y una negrita, o dos enlaces a destinos distintos— y el
 *    envoltorio decide por el orden. Si una traducción los invierte, el
 *    enlace queda sobre el texto equivocado y el guardia no lo ve: compara
 *    *cuántos* énfasis tiene cada lado, no cuál es cuál. Ver `lib/enfasis.tsx`.
 * 3. **La fecha de actualización.** Pasa por el traductor, pero la clave es
 *    una constante del módulo y no un literal adentro de `t()`, así que la
 *    cobertura del guardia no la alcanza. Es la clase de hueco que degrada
 *    bien —saldría «18 de noviembre de 2026» en una página portuguesa— y no
 *    se nota nunca.
 * 4. **Que rige el castellano.** La línea del pie no es una traducción: es
 *    texto legal que decidió Jonatan el 12/12/2026, cuando mandó traducir el
 *    contrato. Borrarla por error es perder la decisión, así que está fijada.
 * 5. **Que el correo salga de una sola fuente.** `/terminos` y `/privacidad`
 *    lo tenían escrito a mano, tres veces entre las
 *    dos, al lado de `PROVEEDOR.email`, que es el mismo dato. Ahora sale de
 *    `lib/titular.ts` en los cuatro lugares.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { partirEnfasis } from '@arteytierra/i18n/catalogo';
import { MARCA, PROVEEDOR } from '@/lib/titular';
import { en } from '@/lib/textos/en';
import { pt } from '@/lib/textos/pt';

const RAIZ = join(__dirname, '..', '..', '..');
const FUENTE = {
  'app/terminos/page.tsx': readFileSync(join(RAIZ, 'app', 'terminos', 'page.tsx'), 'utf8'),
  'app/privacidad/page.tsx': readFileSync(join(RAIZ, 'app', 'privacidad', 'page.tsx'), 'utf8'),
  'app/arrepentimiento/page.tsx': readFileSync(join(RAIZ, 'app', 'arrepentimiento', 'page.tsx'), 'utf8'),
} as const;
const PAGINAS = Object.keys(FUENTE) as Array<keyof typeof FUENTE>;

/** La línea que dice qué versión rige, igual en las tres. */
const RIGE = 'Las traducciones de esta página son de referencia: la versión en castellano es la que rige.';

/**
 * Lo que se nombra como se llama, en las dos direcciones: si el castellano lo
 * dice, el portugués tiene que decirlo igual.
 *
 * No están las leyes a secas sino con su número, que es lo que las identifica.
 * `Resolución 424/2020` lleva la palabra castellana adentro a propósito: es el
 * nombre del acto, no una resolución cualquiera.
 */
const NOMBRES_PROPIOS = [
  'Ley 24.240',
  'Ley 11.723',
  'Ley 25.326',
  'Resolución 424/2020',
  'Instituto Nacional de la Propiedad Industrial (INPI)',
  'Agencia de Acceso a la Información Pública',
  'Servicio de Conciliación Previa en las Relaciones de Consumo (COPREC)',
];

/**
 * Las oraciones que dibujan dos cosas distintas adentro, y qué es cada
 * énfasis. El orden es el que lee `fuerte(texto, i)`.
 */
const ORDEN_DE_ENFASIS: Array<{ es: string; esperado: string[]; enIngles: string[] }> = [
  {
    es: 'Para ejercerlo alcanza con escribir a *{correo}* desde el correo de tu cuenta, o usar el *botón de arrepentimiento*: devolvemos el importe por el mismo medio de pago.',
    // 0 · el correo (enlace mailto) · 1 · el botón (enlace a la página)
    esperado: ['{correo}', 'botão de arrependimento'],
    enIngles: ['{correo}', 'right of withdrawal button'],
  },
  {
    es: 'Escribinos a *{correo}* y respondemos dentro de los plazos legales: *diez (10) días corridos* para el acceso y *cinco (5) días hábiles* para la rectificación o supresión.',
    // 0 · el correo (enlace mailto) · 1 y 2 · los dos plazos (negrita)
    esperado: ['{correo}', 'dez (10) dias corridos', 'cinco (5) dias úteis'],
    enIngles: ['{correo}', 'ten (10) calendar days', 'five (5) working days'],
  },
  {
    es: 'Para *cancelar la renovación* sin pedir devolución, lo más rápido es hacerlo vos en *tu cuenta*, en un clic.',
    // 0 · la acción (negrita) · 1 · la cuenta (enlace a /cuenta)
    esperado: ['cancelar a renovação', 'sua conta'],
    enIngles: ['cancel the renewal', 'your account'],
  },
];

/** El valor de `const ACTUALIZADO` de una página, tal como está escrito. */
function fechaDe(fuente: string): string | null {
  return /const ACTUALIZADO = '([^']+)'/.exec(fuente)?.[1] ?? null;
}

describe('las tres páginas legales en portugués', () => {
  it('EL NOMBRE DE LAS NORMAS NO SE TRADUCE', () => {
    const rotas: string[] = [];
    for (const [es, trad] of [...Object.entries(pt), ...Object.entries(en)]) {
      for (const nombre of NOMBRES_PROPIOS) {
        if (es.includes(nombre) && !trad.includes(nombre)) {
          rotas.push(`${nombre} → ${trad}`);
        }
      }
    }
    expect(rotas, `una norma cambió de nombre:\n${rotas.join('\n')}`).toEqual([]);
  });

  it('EL ORDEN DE LOS ÉNFASIS NO CAMBIA EN PORTUGUÉS NI EN INGLÉS', () => {
    for (const { es, esperado, enIngles } of ORDEN_DE_ENFASIS) {
      // Que la oración siga estando escrita así: si le editaron una coma, el
      // resto de este test estaría mirando una clave que no existe.
      expect(pt[es], es).toBeTruthy();
      const enEs = partirEnfasis(es).filter((t) => t.fuerte).map((t) => t.texto);
      expect(enEs.length, es).toBe(esperado.length);
      const enPt = partirEnfasis(pt[es]!).filter((t) => t.fuerte).map((t) => t.texto);
      expect(enPt, es).toEqual(esperado);
      expect(partirEnfasis(en[es]!).filter((t) => t.fuerte).map((t) => t.texto), es).toEqual(enIngles);
    }
  });

  it('LAS TRES PÁGINAS DICEN QUÉ VERSIÓN RIGE, Y LO DICEN EN LOS TRES IDIOMAS', () => {
    for (const rel of PAGINAS) expect(FUENTE[rel].includes(RIGE), rel).toBe(true);
    expect(pt[RIGE]).toBe(
      'As traduções desta página são de referência: a versão em espanhol é a que vale.',
    );
    expect(en[RIGE]).toBe(
      'Translations of this page are for reference: the Spanish version is the one that prevails.',
    );
  });

  it('LA FECHA DE ACTUALIZACIÓN TIENE PORTUGUÉS', () => {
    // Dos páginas la llevan; la de arrepentimiento no tiene fecha.
    const fechas = PAGINAS.map((rel) => fechaDe(FUENTE[rel])).filter((f): f is string => !!f);
    expect(fechas.length).toBe(2);
    for (const f of fechas) {
      expect(pt[f], `la fecha «${f}» no está en el catálogo`).toBeTruthy();
      // Y escrita, no copiada: en portugués el mes se llama de otra manera.
      expect(pt[f], f).not.toBe(f);
    }
  });

  it('EL CORREO Y LA MARCA SALEN DE lib/titular.ts', () => {
    // Se mira el archivo entero, comentarios incluidos: no hay un
    // `sinComentarios` compartido y escribir un cuarto acá sería la
    // duplicación que este repo ya pagó tres veces. El precio es que un
    // comentario que escriba el correo o un número de registro también cae,
    // y entonces lo que hay que arreglar es el comentario.
    const porQue = 'escrito a mano en vez de salir de lib/titular.ts';
    for (const rel of PAGINAS) {
      expect(FUENTE[rel].includes(PROVEEDOR.email), `${rel}: ${porQue}`).toBe(false);
      for (const r of MARCA.registros) {
        expect(FUENTE[rel].includes(r), `${rel}: ${porQue}`).toBe(false);
      }
    }
  });

  it('LOS DOS REGISTROS DE LA MARCA SE UNEN CON UNA FRASE TRADUCIDA', () => {
    // La oración que los une está escrita para dos —«N.º {a} y N.º {b}»—
    // porque el «y» es texto de pantalla. Si alguna vez son tres, el `join`
    // neutro de la página los muestra todos y este test avisa que hay que
    // escribir la forma de tres.
    expect(MARCA.registros.length).toBe(2);
    expect(pt['N.º {a} y N.º {b}']).toBe('n.º {a} e n.º {b}');
  });

  it('LAS TRES RESUELVEN EL IDIOMA Y LO DEJAN ESCRITO EN EL HTML', () => {
    for (const rel of PAGINAS) {
      const fuente = FUENTE[rel];
      // Dos veces: una en `generateMetadata` y otra en la página. El
      // `<html lang>` lo pone el layout; `ScriptIdioma` es lo que le avisa al
      // cliente en qué idioma se renderizó.
      expect(fuente.match(/await idiomaDeRenderizado\(\)/g)?.length, rel).toBe(2);
      expect(fuente.includes('<ScriptIdioma locale={locale} />'), rel).toBe(true);
      expect(fuente.includes('export async function generateMetadata()'), rel).toBe(true);
      // Y le pasan el idioma a quien dibuja la identificación del proveedor,
      // que si no saldría en castellano adentro de una página portuguesa.
      expect(fuente.includes('<IdentificacionProveedor locale={locale} />'), rel).toBe(true);
    }
  });
});
