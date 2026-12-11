import { describe, expect, it } from 'vitest';
import { CONVOCATORIA_VOLUNTARIADO as C } from '@/lib/courses/data';
import { rangoFechas } from '@/lib/courses/formato';
import {
  DIAS_DEL_PERIODO,
  diasEntre,
  edadAlEmpezar,
  nacimientoMaximo,
  primerProblema,
  recibePostulaciones,
  type DatosPostulacion,
} from '@/lib/voluntariado/reglas';

/**
 * La postulación al voluntariado no falla estrellándose: falla rechazando a
 * alguien que sí califica, o anunciando una ventana equivocada, y de eso nadie
 * se entera hasta que esa persona escribe preguntando por qué.
 *
 * Los lugares donde eso pasa son la cuenta de años —que se corre un día si se
 * mezcla hora local con UTC—, el contacto de emergencia, y el rango de fechas,
 * que esta convocatoria cruza de año.
 */

const BASE: DatosPostulacion = {
  nombre: 'Ana Pérez',
  documento: '35.123.456',
  email: 'ana@ejemplo.com',
  telefono: '+54 9 351 000 0000',
  residencia: 'Córdoba, Argentina',
  fechaNacimiento: '1995-03-10',
  emergenciaNombre: 'María Pérez, mi mamá',
  emergenciaTelefono: '+54 9 351 111 1111',
  motivacion: 'Quiero pasar el verano en las sierras y sostener un lugar que recibe gente.',
  periodoCompleto: true,
};

describe('edad al empezar la convocatoria', () => {
  it('acepta a quien cumple la edad mínima justo el primer día', () => {
    const justo = nacimientoMaximo();
    expect(edadAlEmpezar(justo)).toBe(C.edadMinima);
    expect(primerProblema({ ...BASE, fechaNacimiento: justo })).toBeNull();
  });

  it('rechaza a quien la cumple un día tarde', () => {
    const tarde = new Date(`${nacimientoMaximo()}T00:00:00Z`);
    tarde.setUTCDate(tarde.getUTCDate() + 1);
    const iso = tarde.toISOString().slice(0, 10);
    expect(edadAlEmpezar(iso)).toBe(C.edadMinima - 1);
    expect(primerProblema({ ...BASE, fechaNacimiento: iso })).toMatch(/mayores de/);
  });

  it('cuenta los años contra el primer día y no contra hoy', () => {
    // Nacida el día después del arranque: todavía no los cumplió al empezar,
    // aunque para cuando termine la convocatoria ya los tenga.
    const d = new Date(`${nacimientoMaximo()}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    expect(edadAlEmpezar(d.toISOString().slice(0, 10))).toBeLessThan(C.edadMinima);
  });

  it('el tope del calendario es la última fecha que la validación acepta', () => {
    // Si estos dos se separan, el navegador deja elegir una fecha que el
    // servidor después rechaza, y la persona no entiende qué hizo mal.
    expect(primerProblema({ ...BASE, fechaNacimiento: nacimientoMaximo() })).toBeNull();
  });
});

describe('el período completo es excluyente', () => {
  it('acepta la postulación que lo confirma', () => {
    expect(primerProblema(BASE)).toBeNull();
  });

  it('rechaza la que no', () => {
    expect(primerProblema({ ...BASE, periodoCompleto: false })).toMatch(/período completo/);
  });

  it('cuenta los días contando el primero y el último', () => {
    expect(DIAS_DEL_PERIODO).toBe(diasEntre(C.fechas.desde, C.fechas.hasta) + 1);
    // Del 16/12/2026 al 31/01/2027: 16 días de diciembre más 31 de enero.
    expect(DIAS_DEL_PERIODO).toBe(47);
  });
});

describe('el contacto de emergencia', () => {
  it('es obligatorio, nombre y teléfono', () => {
    expect(primerProblema({ ...BASE, emergenciaNombre: '' })).toMatch(/emergencia/);
    expect(primerProblema({ ...BASE, emergenciaTelefono: '' })).toMatch(/emergencia/);
  });

  it('no puede ser el teléfono de quien se postula', () => {
    // El error de copiar y pegar: un contacto de emergencia con tu propio
    // número deja al equipo sin nadie a quien llamar, y nada lo delata después.
    expect(primerProblema({ ...BASE, emergenciaTelefono: BASE.telefono })).toMatch(/otra persona/);
  });

  it('lo compara por dígitos, no por cómo está escrito', () => {
    expect(primerProblema({ ...BASE, emergenciaTelefono: '+54 (9) 351-000.0000' })).toMatch(
      /otra persona/,
    );
  });
});

describe('el documento', () => {
  it('acepta un DNI con puntos, una cédula y un pasaporte', () => {
    for (const documento of ['35.123.456', '1.234.567-8', 'AAE123456', '35123456']) {
      expect(primerProblema({ ...BASE, documento })).toBeNull();
    }
  });

  it('rechaza un documento que no puede ser uno', () => {
    expect(primerProblema({ ...BASE, documento: '' })).toMatch(/DNI/);
    expect(primerProblema({ ...BASE, documento: '123' })).toMatch(/DNI/);
  });
});

describe('lo que no se puede omitir', () => {
  it('pide una motivación que diga algo', () => {
    expect(primerProblema({ ...BASE, motivacion: 'quiero ir' })).toMatch(/por qué querés venir/);
  });

  it('rechaza un email inválido', () => {
    expect(primerProblema({ ...BASE, email: 'ana-arroba-ejemplo' })).toMatch(/Email/);
  });

  it('pide teléfono propio y lugar de residencia', () => {
    expect(primerProblema({ ...BASE, telefono: '' })).toMatch(/teléfono/);
    expect(primerProblema({ ...BASE, residencia: '' })).toMatch(/residencia/);
  });
});

describe('la salud no es un requisito de admisión', () => {
  it('las preguntas de salud no están en las reglas', () => {
    // Esto es lo que el test cuida: `DatosPostulacion` no las tiene, así que no
    // hay forma de que una enfermedad o una medicación rechacen una postulación.
    // Si alguna vez entraran acá, este test deja de compilar.
    expect(Object.keys(BASE)).not.toContain('medicacion');
    expect(Object.keys(BASE)).not.toContain('enfermedad');
  });
});

describe('la puerta y las reglas son dos cosas distintas', () => {
  it('con el cupo cubierto no se reciben postulaciones', () => {
    expect(recibePostulaciones()).toBe(!C.cupoLleno);
  });

  it('las reglas siguen validando igual, con la puerta abierta o cerrada', () => {
    // El cupo lleno es una bandera que se baja; si alguna vez se metiera adentro
    // de `primerProblema`, una postulación impecable empezaría a dar «cupo
    // lleno» en vez de `null` y el día que la convocatoria se reabra nadie se
    // acordaría de desarmarlo.
    expect(primerProblema(BASE)).toBeNull();
    expect(primerProblema({ ...BASE, periodoCompleto: false })).toMatch(/excluyente/);
  });
});

describe('el rango de fechas cruza el año', () => {
  // La convocatoria arranca en diciembre de 2026 y termina en enero de 2027.
  // Hasta el 11/12/2026 `rangoFechas` sacaba el año del primer día nada más, y
  // la ficha anunciaba «al 31 de enero 2026»: una fecha que ya pasó.
  it('nombra los dos años en castellano', () => {
    expect(C.rango).toBe('16 de diciembre 2026 al 31 de enero 2027');
  });

  // El portugués comparte la rama del castellano y dice «al», que no es
  // portugués. Es anterior a esto y no se arregla acá: ninguna ficha de curso
  // se publica todavía en portugués.
  it('también en inglés y francés', () => {
    expect(rangoFechas(C.fechas, 'en')).toBe('December 16, 2026 – January 31, 2027');
    expect(rangoFechas(C.fechas, 'fr')).toBe('16 décembre 2026 au 31 janvier 2027');
  });

  it('un rango dentro del mismo año no repite el año', () => {
    expect(rangoFechas({ desde: '2026-12-05', hasta: '2026-12-08' }, 'es')).toBe(
      '5 al 8 de diciembre 2026',
    );
  });

  it('enero a enero de años distintos nombra los dos meses', () => {
    expect(rangoFechas({ desde: '2026-01-10', hasta: '2027-01-05' }, 'es')).toBe(
      '10 de enero 2026 al 5 de enero 2027',
    );
  });
});
