import { describe, expect, it } from 'vitest';
import { CODIGOS_KOPPEN, textoKoppen, rotuloKoppen } from '../../../lib/koppenTexto';
import { MESES, clasificarAridez } from '../../../lib/clima';
import { textos } from '../../../lib/textos/servidor';

/**
 * Que la clase climática se lea entera en un idioma, y que la tabla siga
 * hablando castellano.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` ya exige que cada
 * oración de las ocho tablas de Köppen esté en el catálogo. Lo que no puede
 * ver es **la clase**: la prosa de una clase son dos o tres criterios unidos,
 * y si a uno le falta la traducción el párrafo sale mitad portugués y mitad
 * castellano para esa clase sola. Treinta de las treinta y una se verían
 * bien. Eso es lo que estos tests miran.
 *
 * Y la otra mitad del contrato, que es la que protege un proyecto guardado:
 * `textoKoppen` y `clasificarAridez` **no** traducen. La traducción pasa en
 * el borde, cuando el panel dibuja. Si alguien alguna vez mete el traductor
 * adentro de la tabla, estos tests se ponen rojos y el motivo está escrito
 * en el docblock de `lib/koppenTexto.ts`.
 */

const pt = textos('pt');
const es = textos('es');

describe('la clase de Köppen, en portugués', () => {
  it('LAS 31 CLASES TIENEN TODOS SUS CRITERIOS EN PORTUGUÉS', () => {
    // Un criterio sin traducir sale igual a su castellano. Para estas
    // oraciones —largas, con umbrales y explicación— no hay ninguna que se
    // escriba igual en los dos idiomas, así que la igualdad delata la falta.
    const aMedias = CODIGOS_KOPPEN.filter((codigo) => {
      const k = textoKoppen(codigo);
      if (!k) return true;
      return k.criterios.some((c) => pt(c) === c);
    });
    expect(aMedias, `clases con algún criterio en castellano:\n${aMedias.join(', ')}`)
      .toEqual([]);
  });

  it('LAS 31 CLASES TIENEN GRUPO Y RÓTULO, Y NINGUNO SALE VACÍO', () => {
    for (const codigo of CODIGOS_KOPPEN) {
      const k = textoKoppen(codigo);
      expect(k, codigo).not.toBeNull();
      expect(pt(k!.grupo).length, `${codigo} → grupo`).toBeGreaterThan(0);
      expect(pt(k!.titulo).length, `${codigo} → título`).toBeGreaterThan(0);
      expect(k!.criterios.length, `${codigo} → criterios`).toBeGreaterThan(0);
    }
  });

  it('LA PROSA SE COMPONE EN PORTUGUÉS, CRITERIO POR CRITERIO', () => {
    // Cfa: templado, sin estación seca, verano caluroso. Tres letras, tres
    // criterios, y la prosa es la unión de los tres traducidos. Es lo mismo
    // que hace el panel: `k.criterios.map(t).join(' ')`.
    const k = textoKoppen('Cfa')!;
    expect(k.criterios).toHaveLength(3);
    const prosaPt = k.criterios.map((c) => pt(c)).join(' ');
    expect(prosaPt).toContain('Clima temperado');
    expect(prosaPt).toContain('Sem estação seca');
    expect(prosaPt).toContain('Verão quente');
    // Y los umbrales, que son la definición de la clase, siguen siendo los
    // mismos números.
    expect(prosaPt).toContain('18 °C');
    expect(prosaPt).toContain('22 °C');
  });

  it('LA TABLA NO TRADUCE: LA TRADUCCIÓN PASA EN EL BORDE', () => {
    // Lo que sale de la tabla es castellano siempre, venga de donde venga el
    // idioma de la pantalla. De eso depende que un proyecto guardado en
    // portugués y abierto en castellano no muestre la clase en portugués.
    expect(textoKoppen('Cfb')!.titulo).toBe('Oceánico templado');
    expect(rotuloKoppen('Cfb').grupo).toBe('Templado');
    expect(textoKoppen('Af')!.criterios[0]).toContain('Clima tropical:');
    // Y el borde sí traduce.
    expect(pt('Oceánico templado')).toBe('Oceânico temperado');
    expect(es('Oceánico templado')).toBe('Oceánico templado');
  });

  it('UN CÓDIGO QUE NO ESTÁ EN LA TABLA NO INVENTA UNA DESCRIPCIÓN', () => {
    expect(textoKoppen('Zz')).toBeNull();
    expect(textoKoppen(null)).toBeNull();
    expect(textoKoppen(undefined)).toBeNull();
    expect(rotuloKoppen('Zz')).toEqual({ grupo: '—', titulo: 'Zz' });
  });
});

describe('los meses y la aridez, traducidos en el borde', () => {
  it('LOS DOCE MESES TIENEN PORTUGUÉS Y SEIS CAMBIAN', () => {
    expect(MESES).toHaveLength(12);
    for (const m of MESES) expect(pt(m).length, m).toBeGreaterThan(0);
    // Fev, Mai, Set, Out, Dez y Jan: seis de doce se escriben distinto. Por
    // eso la inicial del eje de los gráficos sale del nombre traducido.
    const distintos = MESES.filter((m) => pt(m) !== m);
    expect(distintos).toEqual(['Ene', 'Feb', 'May', 'Sep', 'Oct', 'Dic']);
  });

  it('EL NOMBRE DEL MES QUE SE GUARDA SIGUE EN CASTELLANO', () => {
    // `MESES` es a la vez rótulo y dato: va en la serie mensual que se
    // guarda en el proyecto, y `heladas.meses_riesgo` / `meses_seguras` se
    // comparan con `includes` sobre estos mismos strings.
    expect([...MESES]).toEqual([
      'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
      'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
    ]);
  });

  it('LAS SEIS CLASES DE ARIDEZ TIENEN PORTUGUÉS', () => {
    // Un P/ETP por cada banda, con la ETP fija en 1000 mm.
    const casos: Array<[number, string, string]> = [
      [20,   'Hiperárido',     'Hiperárido'],
      [100,  'Árido',          'Árido'],
      [300,  'Semiárido',      'Semiárido'],
      [600,  'Seco subhúmedo', 'Seco subúmido'],
      [800,  'Subhúmedo',      'Subúmido'],
      [1200, 'Húmedo',         'Úmido'],
    ];
    for (const [precip, claseEs, clasePt] of casos) {
      const { clase } = clasificarAridez(precip, 1000);
      expect(clase, `${precip} mm`).toBe(claseEs);
      expect(pt(clase), claseEs).toBe(clasePt);
    }
  });

  it('LA CLASE DE ARIDEZ QUE CONSUME LA REPRESA SIGUE EN CASTELLANO', () => {
    // `profundidadUtilMinima` elige la banda de la figura 12 de AH-590 con un
    // `switch` sobre estos strings, y `factorEvaporacionEspejo` pregunta
    // `=== 'Húmedo' || === 'Subhúmedo'`. Si esta función devolviera
    // portugués, la represa saldría con la banda del medio y el espejo
    // dejaría de contarse como húmedo, en silencio.
    expect(clasificarAridez(1200, 1000).clase).toBe('Húmedo');
    expect(clasificarAridez(800, 1000).clase).toBe('Subhúmedo');
  });

  it('SIN ETP NO HAY DIVISIÓN POR CERO: EL ÍNDICE ES 0 Y LA CLASE, LA MÁS SECA', () => {
    const { valor, clase } = clasificarAridez(800, 0);
    expect(valor).toBe(0);
    expect(clase).toBe('Hiperárido');
  });
});
