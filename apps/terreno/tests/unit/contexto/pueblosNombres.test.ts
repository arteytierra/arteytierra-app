/**
 * El nombre de la división, que es la única llave de esta capa.
 *
 * El predio se ubica por geocodificador, que contesta el nombre oficial del
 * departamento o de la comuna, y las dos tablas —el registro del INAI y el
 * censo del INDEC— se consultan por ese nombre. Entonces un nombre mal escrito
 * no se lee como un nombre mal escrito: **se come la respuesta**, y el panel
 * contesta la provincia, o peor, que no hay comunidades registradas.
 *
 * Los tests de `pueblosOriginarios.test.ts` ya controlan que las dos tablas
 * cierren por dentro —que los departamentos sumen la provincia, que las
 * provincias sumen el país— y que las 23 provincias del registro estén en el
 * censo. Lo que no había es el cruce de abajo: **los departamentos**, uno por
 * uno, y la forma del nombre. Las dos fallas que este archivo fija estuvieron
 * tres meses en producción con los 163 tests de esta carpeta en verde.
 *
 * 1. Seis nombres del censo estaban **cortados en el primer punto**, que es lo
 *    que hacía el `[^.]+` con el que se leía el título del cuadro del INDEC:
 *    «José C», «Leandro N» —dos veces—, «Mayor Luis J», «General Ángel V» y
 *    «Dr», que es el departamento capital de Jujuy. El número salía bien; el
 *    nombre impreso era un pedazo. Lo tapaba que `casarNombre` acepta que un
 *    nombre sea subconjunto del otro, así que el departamento **se encontraba
 *    igual** y nada fallaba: sólo se imprimía mal.
 *
 * 2. Un departamento del registro no se encontraba: el INAI escribe «Coronel
 *    Felipe Varela» y la división riojana es «General Felipe Varela». Ahí sí
 *    se perdía el dato —su única comunidad diaguita— y el panel contestaba
 *    que no había ninguna.
 *
 * Las dos se arreglaron en los scripts que generan las tablas, no a mano:
 * `_research/censo-2022-pueblos-indigenas/build-censo-indigena.mjs` y
 * `_research/pueblos-originarios-argentina/build-pueblos-argentina.mjs`.
 */
import { describe, it, expect } from 'vitest';
import { CENSO_AR } from '../../../lib/censoIndigena2022Ar';
import { REGISTRO_AR } from '../../../lib/pueblosOriginariosAr';
import { CENSO_CL, CENSO_CL_PAIS } from '../../../lib/censoIndigena2024Cl';
import { casarNombre } from '../../../lib/pueblosOriginarios';

/**
 * Un nombre que termina en una letra sola, o en una abreviatura de tratamiento
 * o de grado, está cortado. «Chical Co» —La Pampa— y «Comuna 7» no lo están, y
 * son la razón de que esto mire la última palabra y no busque un punto.
 */
const CORTADO =
  /(?:^|\s)(?:\p{Lu}|Dr|Gral|Grl|Cnel|Cmte|Alte|Tte|Ing|Gob|Pte|Pdte|Pres)$/u;

describe('el nombre de la división no está cortado', () => {
  it('ninguno de los 527 departamentos del censo termina en una inicial', () => {
    const malos: string[] = [];
    for (const p of CENSO_AR) {
      for (const d of p.departamentos) {
        if (CORTADO.test(d.departamento)) malos.push(`${p.provincia} / ${d.departamento}`);
      }
    }
    expect(malos).toEqual([]);
  });

  it('los seis que estaban cortados están enteros, con su cifra intacta', () => {
    const buscar = (prov: string, dep: string) =>
      CENSO_AR.find(p => p.provincia === prov)?.departamentos
        .find(d => d.departamento === dep);

    // Jujuy capital es el que más importa: 21.417 personas que se reconocen
    // indígenas leían «departamento Dr».
    expect(buscar('Jujuy', 'Dr. Manuel Belgrano')?.indigena).toBe(21417);
    expect(buscar('Buenos Aires', 'José C. Paz')?.indigena).toBe(6127);
    expect(buscar('Buenos Aires', 'Leandro N. Alem')?.indigena).toBe(211);
    expect(buscar('Misiones', 'Leandro N. Alem')?.indigena).toBe(388);
    expect(buscar('Chaco', 'Mayor Luis J. Fontana')?.indigena).toBe(2292);
    expect(buscar('La Rioja', 'General Ángel V. Peñaloza')?.indigena).toBe(59);
  });

  it('ninguna de las 346 comunas chilenas termina en una inicial', () => {
    const malos: string[] = [];
    for (const r of CENSO_CL) {
      for (const c of r.comunas) if (CORTADO.test(c.comuna)) malos.push(c.comuna);
    }
    expect(malos).toEqual([]);
  });
});

describe('las dos tablas argentinas hablan de las mismas divisiones', () => {
  it('los 229 departamentos del registro encuentran su par en el censo', () => {
    const sinPar: string[] = [];
    let casan = 0;
    for (const p of REGISTRO_AR) {
      const censo = CENSO_AR.find(x => x.provincia === p.provincia);
      expect(censo, `el censo no tiene la provincia ${p.provincia}`).toBeDefined();
      for (const d of p.departamentos) {
        const par = casarNombre(d.departamento, censo!.departamentos, x => x.departamento);
        if (par) casan++;
        else sinPar.push(`${p.provincia} / ${d.departamento}`);
      }
    }
    // Si esto falla, el predio que caiga en ese departamento va a leer que no
    // hay comunidades registradas. La corrección va en el script del registro,
    // en `DIVISION_OFICIAL`, y con la fuente del nombre oficial al lado.
    expect(sinPar).toEqual([]);
    expect(casan).toBe(229);
  });

  it('el departamento riojano se llama como lo escribe el INDEC en las dos', () => {
    const reg = REGISTRO_AR.find(p => p.provincia === 'La Rioja')!
      .departamentos.map(d => d.departamento);
    expect(reg).toContain('General Felipe Varela');
    expect(reg).not.toContain('Coronel Felipe Varela');
    expect(
      CENSO_AR.find(p => p.provincia === 'La Rioja')!
        .departamentos.map(d => d.departamento),
    ).toContain('General Felipe Varela');
  });
});

describe('Chile entra entero', () => {
  it('las 16 regiones, las 56 provincias y las 346 comunas están', () => {
    expect(CENSO_CL).toHaveLength(16);
    const comunas = CENSO_CL.flatMap(r => r.comunas);
    expect(comunas).toHaveLength(346);
    expect(new Set(comunas.map(c => c.codigo)).size).toBe(346);
    expect(new Set(comunas.map(c => c.provincia)).size).toBe(56);
  });

  it('la suma de las comunas es el total del país que se publica', () => {
    const comunas = CENSO_CL.flatMap(r => r.comunas);
    expect(comunas.reduce((s, c) => s + c.poblacion, 0)).toBe(CENSO_CL_PAIS.poblacion);
    expect(comunas.reduce((s, c) => s + c.indigena, 0)).toBe(CENSO_CL_PAIS.indigena);
  });
});
