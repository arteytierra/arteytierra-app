import { describe, it, expect } from 'vitest';
import { PRACTICAS_POR_FICHA, practicasDeFicha } from '@/lib/practicasHistoricas';
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { fichaPorId } from '@/lib/contexto';

/*
 * El cierre de Indomalaya, del 13/12/2026. Quince fichas estaban sin ninguna
 * práctica; entraron doce entradas, una por ficha, después una más en el
 * último intento, y quedan dos en cero con el motivo dicho.
 *
 * Cada coordenada se pasó por el polígono RESOLVE 2017 antes de escribir. Dos
 * de las doce traían la coordenada publicada en la propia fuente (las chacras
 * del Tonlé Sap y Perigi); las otras salen de nomencladores, y el comentario de
 * cada ficha en `practicasHistoricas.ts` dice de cuál.
 *
 * Estos tests fijan el polígono de cada una, el mecanismo que no se puede
 * perder al reescribir y las tres fichas que siguen vacías.
 */

const CIERRE: Record<string, { eco: number; tipo: string; mecanismo: RegExp }> = {
  pantanos_tonle_sap_mekong_turba: { eco: 286, tipo: 'cultivo', mecanismo: /se retira/ },
  pantanos_turba_sumatra: { eco: 280, tipo: 'cultivo', mecanismo: /sin arar/ },
  negros_panay: { eco: 231, tipo: 'cultivo', mecanismo: /moviendo fechas/ },
  ghats_sur_deciduo: { eco: 270, tipo: 'cultivo', mecanismo: /seis años/ },
  decan_central_hardwickia: { eco: 290, tipo: 'recoleccion', mecanismo: /consenso/ },
  decan_norte_sal: { eco: 297, tipo: 'agua', mecanismo: /gravedad/ },
  decan_sur_elefantes: { eco: 298, tipo: 'fuego', mecanismo: /raíces siguen verdes/ },
  sri_lanka_montano: { eco: 275, tipo: 'suelo', mecanismo: /se vuelve a subir al lote/ },
  pantanos_tonle_sap: { eco: 285, tipo: 'recoleccion', mecanismo: /tormentas y el viento/ },
  luzon_montano: { eco: 240, tipo: 'cultivo', mecanismo: /a mano/ },
  pantanos_turba_borneo: { eco: 221, tipo: 'recoleccion', mecanismo: /baja/ },
  pantanos_sumatra: { eco: 277, tipo: 'recoleccion', mecanismo: /remata cada año/ },
};

describe('las doce que entraron', () => {
  it('cada una está en la ficha de su polígono y es la única de esa ficha', () => {
    for (const [id, { eco }] of Object.entries(CIERRE)) {
      expect(fichaDeEcorregion(eco), id).toBe(id);
      expect(practicasDeFicha(id), id).toHaveLength(1);
      expect(fichaPorId(id)?.practicas, id).toHaveLength(1);
    }
  });

  it('cada una dice su mecanismo y su tipo', () => {
    for (const [id, { tipo, mecanismo }] of Object.entries(CIERRE)) {
      const p = practicasDeFicha(id)[0]!;
      expect(p.tipo, id).toBe(tipo);
      expect(p.detalle, id).toMatch(mecanismo);
    }
  });

  it('el rótulo nombra al que publica antes del título, y ninguna cuelga de un repositorio que sólo aloja', () => {
    for (const id of Object.keys(CIERRE)) {
      for (const f of practicasDeFicha(id).flatMap((p) => p.fuentes)) {
        expect(f.label, f.url).toMatch(/ — /);
        expect(f.url, f.label).not.toMatch(/researchgate|academia\.edu|scribd/i);
      }
    }
  });
});

describe('lo que no se puede perder al reescribir', () => {
  it('el rendimiento del ensayo de Perigi no se le atribuye al sonor', () => {
    // El mismo artículo da 1-2 t/ha para el sonor y 3,7 para su ensayo en
    // hileras. Un ensayo no es una práctica del territorio.
    const sonor = practicasDeFicha('pantanos_turba_sumatra')[0]!;
    expect(sonor.detalle).toMatch(/entre 1 y 2 t\/ha/);
    expect(sonor.detalle).not.toMatch(/3,7/);
    expect(sonor.detalle).toMatch(/degrada la turba/);
  });

  it('el arroz de recesión dice que el calendario se corrió y por qué lo registra la tesis', () => {
    const r = practicasDeFicha('pantanos_tonle_sap_mekong_turba')[0]!;
    expect(r.detalle).toMatch(/0,81 a 0,49/);
    expect(r.detalle).toMatch(/represas/);
  });

  it('las dos prácticas abandonadas están marcadas como históricas', () => {
    // Los katas, según la fuente de 1997, están en su mayoría abandonados; el
    // fuego soliga está prohibido desde 1976.
    expect(practicasDeFicha('decan_norte_sal')[0]!.vigencia).toBe('historica');
    expect(practicasDeFicha('decan_sur_elefantes')[0]!.vigencia).toBe('historica');
    expect(practicasDeFicha('decan_sur_elefantes')[0]!.periodo).toMatch(/1976/);
  });

  it('el gasak de Botolan no es la Cordillera', () => {
    // Las chacras de Benguet y Mountain Province dan 303; Ifugao vive en otra
    // ficha desde el primer lote.
    expect(practicasDeFicha('luzon_montano')[0]!.detalle).not.toMatch(/Ifugao|Benguet/);
  });
});

describe('la que entró en el último intento', () => {
  it('el ratán jakun está en la turbera de Malaca, por el bosque y no por la aldea', () => {
    // Kampung Simpai, en el borde, da 265; el interior del bosque pantanoso del
    // sudeste de Pahang da 264. La práctica se hace adentro del bosque.
    expect(fichaDeEcorregion(264)).toBe('pantanos_turba_malaca');
    const p = practicasDeFicha('pantanos_turba_malaca');
    expect(p).toHaveLength(1);
    expect(p[0]!.tipo).toBe('recoleccion');
    expect(p[0]!.detalle).toMatch(/por turnos/);
    expect(p[0]!.detalle).toMatch(/una vez al año/);
    expect(p[0]!.detalle).not.toMatch(/Sedili/);
    expect(p[0]!.fuentes[0]!.url).toMatch(/jtfs\.frim\.gov\.my/);
  });
});

describe('la que entró el 15/12', () => {
  it('la roza karen de Ban Rai Pa está en el deciduo del Chao Phraya', () => {
    // Ban Rai Pa (Huai Khayeng, Thong Pha Phum) da 225; las aldeas de Laiwo, en
    // Thung Yai, dan 237 y no sirven para esta ficha.
    expect(fichaDeEcorregion(225)).toBe('chao_phraya_deciduo');
    expect(fichaDeEcorregion(237)).not.toBe('chao_phraya_deciduo');
    const p = practicasDeFicha('chao_phraya_deciduo');
    expect(p).toHaveLength(1);
    expect(p[0]!.tipo).toBe('cultivo');
    expect(p[0]!.vigencia).toBe('en_retroceso');
    expect(p[0]!.detalle).toMatch(/siete a diez años/);
    expect(p[0]!.detalle).toMatch(/parque nacional/);
    expect(p[0]!.fuentes[0]!.url).toMatch(/tci-thaijo\.org/);
  });
});

describe('la que sigue en cero', () => {
  it('pinar_sumatra no tiene entrada', () => {
    // Bona ni Dolok (Sipahutar) da 279; las aldeas de Linge con peruweren dan
    // 278, e Isaq da 279. Ninguna fuente sitúa una práctica dentro del 305.
    expect(fichaDeEcorregion(305)).toBe('pinar_sumatra');
    expect(PRACTICAS_POR_FICHA['pinar_sumatra']).toBeUndefined();
  });
});
