/**
 * El texto de pantalla de las fichas va acentuado.
 *
 * Esta red nace de una falla que estuvo cuatro lotes a la vista sin que nadie
 * la viera: tres fichas africanas —el pastizal zambeziano, el delta interior
 * del Níger y el Sudd— salieron con **cero** vocales acentuadas en todo su
 * texto, mientras las doce vecinas del mismo archivo escribían «hectáreas» y
 * «bioregión». Decía «kilometros», «medicion», «habitat», «antilope», y en el
 * Sudd decía «cada ano» por «cada año», que no es una tilde de menos sino otra
 * palabra. El barrido que las encontró destapó además siete fichas europeas
 * con el mismo defecto, tres de ellas también en cero.
 *
 * La causa no fue descuido sino una regla aplicada fuera de su alcance: los
 * mensajes de commit de este repo son ASCII puro, y esa regla se filtró al
 * texto que la app imprime, que es exactamente donde no rige. **Un commit se
 * lee una vez; una ficha la lee cada usuario que abre esa ecorregión.**
 *
 * Por qué una lista de palabras y no un umbral de densidad: un umbral dice
 * «esta ficha tiene pocos acentos» y hay que ir a buscar cuál es el problema;
 * una palabra concreta dice «dice medicion y va medición». Las de la lista no
 * tienen forma plana válida en castellano, así que no hay falso positivo
 * posible: ninguna de ellas es a la vez otra palabra. Por eso quedan afuera
 * los pares mínimos —el/él, esta/está, solo/sólo, mas/más, tomo/tomó—, que
 * sólo se pueden decidir leyendo la oración.
 *
 * Qué NO mira, y por qué:
 *  - `cultivos`, que son ids del catálogo de especies ('caupi', 'maiz_tropical');
 *  - el binomio latino de `especies`, que es una cita y no se acentúa aunque la
 *    palabra castellana sí lleve tilde (Cytisus oromediterraneus);
 *  - `fuentes[].label`, que nombra publicaciones y organismos como se llaman.
 */
import { describe, it, expect } from 'vitest';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import type { BiomaFicha } from '@/lib/biomaTipos';

/** Palabras que en castellano no tienen forma plana válida. */
const SIEMPRE_CON_TILDE = [
  // magnitudes, que son las que más aparecen en una ficha
  'hectarea', 'hectareas', 'kilometro', 'kilometros', 'milimetros',
  'centimetro', 'centimetros', 'cubicos', 'maxima', 'maximo', 'minimo',
  'numero', 'numeros', 'millon', 'proporcion', 'decima',
  // terminaciones en -cion y -sion
  'medicion', 'vegetacion', 'conservacion', 'proteccion', 'inundacion',
  'produccion', 'composicion', 'clasificacion', 'restauracion', 'extincion',
  'transicion', 'decision', 'direccion', 'formacion', 'floracion',
  'explicacion', 'precision', 'migracion', 'plantacion', 'poblacion',
  'estacion', 'imprecision', 'recesion', 'erosion', 'exposicion',
  'regeneracion', 'deforestacion', 'precipitacion', 'infiltracion',
  'captacion', 'eleccion', 'evapotranspiracion', 'operacion', 'accion',
  'distincion', 'confirmacion', 'posicion', 'region', 'escalon',
  // flora, fauna y suelo
  'hipopotamo', 'pelicano', 'pelicanos', 'mamifero', 'mamiferos',
  'herbivoros', 'gramineas', 'endemica', 'endemicas', 'endemico', 'habitat',
  'arbol', 'arboles', 'raiz', 'proteina', 'medula', 'azucar', 'leon',
  'licaon', 'piton', 'manati', 'porron', 'jabali', 'tejon', 'aguila',
  'lagopodo', 'arandano', 'limicolas', 'orquideas', 'organica', 'acidos',
  'acida', 'humicos', 'calcareo', 'calcareos', 'yesifera',
  'edafico', 'acuatico', 'acuatica', 'acuaticas', 'halofitica', 'generos',
  // adjetivos y sustantivos técnicos
  'botanica', 'hidrologica', 'hidraulica', 'fisica', 'pedologico',
  'metodologico', 'tipologia', 'agronomico', 'geometrico', 'geografia',
  'economia', 'economico', 'ecologia', 'ecologico', 'caracteristica',
  'caracteristico', 'historico', 'historica', 'historicas', 'humedo',
  'humeda', 'humedos', 'fertil', 'fertiles', 'facil', 'dificil', 'palido',
  'comun', 'unico', 'ultima', 'tardia', 'nucleo', 'limite', 'regimen',
  'regimenes', 'patron', 'funcion', 'practica', 'catalogo', 'ecorregion',
  'bioregion', 'ganaderia', 'guarderia', 'albardon', 'camellon', 'nomades',
  'mayoria', 'vacios', 'leido', 'lamina', 'peninsula', 'paramo',
  'semiarido', 'escorrentia', 'altisima', 'obstaculo', 'escoces',
  // adverbios y conectores
  'asi', 'ademas', 'despues', 'tambien', 'segun', 'ningun', 'aca', 'ahi',
  'alla', 'todavia', 'demas', 'reves', 'dia', 'pais', 'paises',
  'practicamente', 'obstaculo',
  // verbos sin forma plana
  'crecio', 'volvio', 'resulto', 'midio', 'impidio', 'endurecio',
  'cuadruplico', 'fluctuo', 'estan', 'habia', 'sera', 'deberia',
  'tendrian', 'equivocaria', 'prosperaria', 'recibiria',
];

/**
 * El `\b` de JavaScript es ASCII, así que `\basi\b` matchea el arranque de
 * «asiático»: la `á` no le cuenta como letra y ahí ve un fin de palabra. La
 * primera versión de este test reportó 46 elefantes asiáticos como si
 * dijeran «asi». El límite va escrito a mano con las vocales acentuadas y la
 * eñe adentro.
 */
const LETRA = 'A-Za-zÁÉÍÓÚÜáéíóúüñÑ';
const limitada = (ws: string[]) =>
  new RegExp(`(?<![${LETRA}])(${ws.join('|')})(?![${LETRA}])`, 'gi');

const RE_PLANA = limitada(SIEMPRE_CON_TILDE);

/**
 * Palabras que en minúscula son castellano sin tilde y en mayúscula son un
 * género latino, que es una cita y va como se publicó. El antílope negro de
 * la India es *Antilope cervicapra* y su género se escribe así.
 */
const RE_SOLO_MINUSCULA = new RegExp(
  `(?<![${LETRA}])(antilope|antilopes)(?![${LETRA}])`, 'g',
);

/** Todas las fichas del catálogo, cada una con el archivo de donde sale. */
const TODAS: Array<[string, BiomaFicha]> = [
  ...Object.entries(BIOMAS_REGIONALES).map(
    ([k, f]) => ['regional', f] as [string, BiomaFicha],
  ),
  ...Object.entries(BIOMAS_GLOBALES).map(
    ([k, f]) => ['global', f] as [string, BiomaFicha],
  ),
];

/** El texto que la ficha imprime en pantalla, campo por campo. */
function textosDe(f: BiomaFicha): Array<[string, string]> {
  const t: Array<[string, string]> = [
    ['nombre', f.nombre],
    ['resumen', f.resumen],
    ['vegetacion', f.vegetacion],
    ['fauna', f.fauna],
    ['suelos', f.suelos],
  ];
  // El binomio latino es una cita: se mira sólo el nombre común.
  f.especies.forEach((e, i) =>
    t.push([`especies[${i}]`, e.replace(/\([^)]*\)/g, '')]),
  );
  f.saberes.forEach((s, i) => {
    t.push([`saberes[${i}].cultura`, s.cultura]);
    t.push([`saberes[${i}].practicas`, s.practicas]);
  });
  (f.aptitud ?? []).forEach((a) =>
    t.push([`aptitud.${a.uso}.razon`, a.razon]),
  );
  return t;
}

describe('el texto de pantalla de las fichas va acentuado', () => {
  it('ninguna ficha escribe una palabra que siempre lleva tilde sin tilde', () => {
    const fallas: string[] = [];
    for (const [origen, f] of TODAS) {
      for (const [campo, texto] of textosDe(f)) {
        const planas = [
          ...(texto.match(RE_PLANA) ?? []),
          ...(texto.match(RE_SOLO_MINUSCULA) ?? []),
        ];
        if (planas.length) {
          fallas.push(
            `${f.id} (${origen}) · ${campo}: ${[...new Set(planas)].join(', ')}`,
          );
        }
      }
    }
    expect(fallas, `fichas con texto sin acentuar:\n${fallas.join('\n')}`)
      .toEqual([]);
  });

  it('ninguna ficha larga queda sin un solo acento', () => {
    // El contraste con la lista de arriba: aquélla busca palabras conocidas,
    // ésta atrapa una ficha nueva escrita entera en plano aunque no use
    // ninguna de ellas. Las fichas bien escritas dan de 6 a 9 vocales
    // acentuadas por cada 100 palabras; el piso de 2 deja margen de sobra y
    // sigue separando a una ficha plana, que da 0.
    const flacas: string[] = [];
    for (const [, f] of TODAS) {
      const texto = textosDe(f).map(([, t]) => t).join(' ');
      const palabras = texto.match(/[A-Za-zÁÉÍÓÚáéíóúñÑ]+/g)?.length ?? 0;
      if (palabras < 60) continue;
      const acentos = texto.match(/[áéíóúÁÉÍÓÚ]/g)?.length ?? 0;
      const cada100 = (100 * acentos) / palabras;
      if (cada100 < 2) {
        flacas.push(`${f.id}: ${acentos} acentos en ${palabras} palabras`);
      }
    }
    expect(flacas, `fichas casi sin acentos:\n${flacas.join('\n')}`).toEqual([]);
  });

  it('ningun id de cultivo lleva acento', () => {
    // El reverso exacto de los tests de arriba, y no es simetria: acentuar
    // el texto de estas fichas rompio tres ids de cultivo -'castano' quedo
    // 'castaño' y 'arandano' quedo 'arándano'- porque viven en el mismo
    // objeto que la prosa, entre comillas, a dos lineas de distancia. Lo
    // agarro el test de cultivos por carambola, al no encontrar la especie.
    // Un id es una llave para buscar en otra tabla, no una palabra: si lleva
    // acento no falla la ortografia, falla la busqueda.
    const conAcento: string[] = [];
    for (const [, f] of TODAS) {
      for (const id of f.cultivos ?? []) {
        if (/[áéíóúüñÁÉÍÓÚÜÑ]/.test(id)) conAcento.push(`${f.id} → ${id}`);
      }
    }
    expect(conAcento, `ids de cultivo acentuados:\n${conAcento.join('\n')}`)
      .toEqual([]);
  });

  it('la enie no se pierde donde cambia la palabra', () => {
    // «ano» por «año» no es una tilde de menos: es otra palabra, y el Sudd la
    // tuvo cuatro lotes. Van las que son palabra por sí solas, no un pedazo
    // de otra (que «ano» no sea «mano» lo resuelve el \b).
    // Quedan afuera las que también son una palabra válida: «pena» no es
    // «peña» en «vale la pena», «canon» no es «cañón», «Canadá» no es
    // «cañada», «montana» es un adjetivo castellano -«selva montana», del
    // latín montanus- y «campina» es el tipo de vegetación amazónica que
    // acompaña a la campinarana. Esas sólo se deciden leyendo la oración, y
    // ponerlas acá haría fallar al test por texto bien escrito.
    //
    // Y por el mismo motivo se descuentan los nombres propios antes de buscar.
    // Un nombre propio es una cita y se escribe como se llama: el parque
    // nacional de Timor Oriental es «Nino Konis Santana», por el comandante
    // timorense, y ahí «Nino» no es «niño» que perdió la eñe. La lista de
    // abajo es de palabras castellanas y no sabe mirar si lo que encontró es
    // un nombre, así que la excepción va acá, declarada y con el porqué, y no
    // sacando «nino» de la lista: «nino» por «niño» es real y ya apareció.
    const NOMBRES_PROPIOS = [/Nino Konis Santana/g];
    const PELIGROSAS = ['ano', 'anos', 'dano', 'danos', 'tamano', 'tamanos',
      'rebano', 'rebanos', 'dueno', 'duenos', 'sueno', 'punado', 'nino',
      'ninos', 'diseno', 'lenosa', 'lenosas', 'ribereno'];
    const re = limitada(PELIGROSAS);
    const fallas: string[] = [];
    for (const [, f] of TODAS) {
      for (const [campo, crudo] of textosDe(f)) {
        let texto = crudo;
        for (const n of NOMBRES_PROPIOS) texto = texto.replace(n, '');
        const m = texto.match(re);
        if (m) fallas.push(`${f.id} · ${campo}: ${[...new Set(m)].join(', ')}`);
      }
    }
    expect(fallas, `enies perdidas:\n${fallas.join('\n')}`).toEqual([]);
  });
});
