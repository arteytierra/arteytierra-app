'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitVoluntariadoApplicationAction } from '@/lib/voluntariado/actions';
import { CONVOCATORIA_VOLUNTARIADO as C } from '@/lib/courses/data';
import {
  DIAS_DEL_PERIODO,
  MOTIVO_CUPO_LLENO,
  nacimientoMaximo,
  recibePostulaciones,
} from '@/lib/voluntariado/reglas';

type Status = 'idle' | 'sending' | 'ok' | 'error';

/**
 * Postulación al voluntariado. No es una inscripción: es un solo lugar y se
 * elige, así que el formulario pide lo que hace falta para leer una lista y
 * decidir, y además lo que hace falta para recibir a alguien que va a vivir
 * siete semanas en el predio.
 *
 * Las validaciones de acá son comodidad —avisar antes de mandar—, no seguridad:
 * las mismas corren en la acción de servidor, que es la que no se puede saltear.
 * Los límites salen de `CONVOCATORIA_VOLUNTARIADO`, el mismo objeto que usa la
 * ficha.
 *
 * **No hay fechas para elegir.** El período completo es excluyente, así que no
 * hay nada que decidir: en lugar de un calendario que acepta una llegada que la
 * regla rechaza, va una confirmación de que puede estar entero.
 *
 * Las dos preguntas de salud son opcionales a propósito. Son datos sensibles:
 * pedirlas como requisito sería condicionar la admisión a una enfermedad, y en
 * Argentina nadie está obligado a declararlas (Ley 25.326, art. 7). Por eso el
 * aviso de arriba dice, desde el 23/12/2026, las dos cosas que alguien necesita
 * saber antes de contestar: que es información confidencial y que la respuesta
 * no interfiere en la postulación. Lo que sí es obligatorio es el contacto de
 * emergencia, que es de otra persona y existe justamente para no tener que
 * adivinar a quién llamar.
 *
 * Con el cupo cubierto el formulario no se dibuja: en su lugar va el panel que
 * lo dice y ofrece la Inmersión Viva, que es la otra puerta de la ecoescuela. Un
 * formulario que acepta lo que el servidor va a rechazar es peor que no tenerlo,
 * porque alguien escribe veinte líneas de motivación para que se las devuelvan.
 */

const campo =
  'border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700';
const etiqueta = 'font-sans text-sm font-semibold text-ink-800';
const ayuda = 'font-sans text-xs text-ink-700/60';
const opcional = <span className="font-normal text-ink-700/60">(opcional)</span>;

export function VoluntariadoApplyForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus('sending');

    const fd = new FormData(e.currentTarget);
    const texto = (clave: string) => String(fd.get(clave) ?? '');

    try {
      await submitVoluntariadoApplicationAction({
        nombre: texto('nombre'),
        documento: texto('documento'),
        email: texto('email'),
        telefono: texto('telefono'),
        residencia: texto('residencia'),
        fechaNacimiento: texto('fechaNacimiento'),
        emergenciaNombre: texto('emergenciaNombre'),
        emergenciaTelefono: texto('emergenciaTelefono'),
        motivacion: texto('motivacion'),
        experiencia: texto('experiencia'),
        alimentacion: texto('alimentacion'),
        medicacion: texto('medicacion'),
        enfermedad: texto('enfermedad'),
        periodoCompleto: fd.get('periodoCompleto') === 'on',
      });
      setStatus('ok');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Hubo un error al enviar.');
    }
  }

  if (!recibePostulaciones()) {
    return (
      <div className="p-10 bg-ink-800 border border-ink-700 text-center">
        <h3 className="font-display text-2xl text-bone-50 mb-3">El cupo está completo</h3>
        <p className="font-sans text-bone-200 text-base leading-relaxed">
          {MOTIVO_CUPO_LLENO} Cerramos las postulaciones de esta edición. La próxima convocatoria se
          anuncia en esta misma página y por Instagram.
        </p>
        <p className="mt-4 font-sans text-bone-200 text-base leading-relaxed">
          Si querés venir igual, la <strong className="text-bone-50">Inmersión Viva</strong> recibe
          todos los lunes del año.
        </p>
        <Link
          href="/cursos/inmersion-viva"
          className="mt-7 inline-flex bg-clay-700 text-bone-50 font-sans font-bold text-sm uppercase tracking-widest px-6 py-3.5 hover:bg-clay-900 transition-colors"
        >
          Sumate a la Inmersión Viva
        </Link>
      </div>
    );
  }

  if (status === 'ok') {
    return (
      <div className="p-10 bg-ink-800 border border-ink-700 text-center">
        <h3 className="font-display text-2xl text-bone-50 mb-3">¡Recibimos tu postulación!</h3>
        <p className="font-sans text-bone-200 text-base leading-relaxed">
          La leemos con calma. Es un solo lugar, así que no respondemos al instante: si tu
          postulación entra, te escribimos para coordinar una entrevista por videollamada.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-bone-100 p-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-nombre" className={etiqueta}>Nombre completo *</label>
          <input id="vol-nombre" name="nombre" type="text" required placeholder="Tu nombre" className={campo} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-email" className={etiqueta}>Email *</label>
          <input id="vol-email" name="email" type="email" required placeholder="tu@email.com" className={campo} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-telefono" className={etiqueta}>Teléfono o celular propio *</label>
          <input id="vol-telefono" name="telefono" type="tel" required placeholder="+54 9 ..." className={campo} />
          <p className={ayuda}>Si tiene WhatsApp, mejor: coordinamos por ahí.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-residencia" className={etiqueta}>Lugar de residencia *</label>
          <input id="vol-residencia" name="residencia" type="text" required placeholder="Córdoba, Argentina" className={campo} />
          <p className={ayuda}>Ciudad y país donde vivís ahora.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-documento" className={etiqueta}>DNI, cédula o pasaporte *</label>
          <input
            id="vol-documento"
            name="documento"
            type="text"
            required
            inputMode="text"
            autoComplete="off"
            placeholder="Número de documento"
            className={campo}
          />
          <p className={ayuda}>Lo pide el registro de huéspedes. Traelo con vos el día que llegues.</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-nacimiento" className={etiqueta}>Fecha de nacimiento *</label>
          <input
            id="vol-nacimiento"
            name="fechaNacimiento"
            type="date"
            required
            max={nacimientoMaximo()}
            className={campo}
          />
          <p className={ayuda}>La convocatoria es para mayores de {C.edadMinima}.</p>
        </div>
      </div>

      <fieldset className="border-t border-bone-200 pt-5 flex flex-col gap-5">
        <legend className="sr-only">Contacto en caso de emergencia</legend>
        <p className="font-sans text-sm text-ink-800">
          <strong>Contacto en caso de emergencia.</strong>{' '}
          <span className="text-ink-700/70">
            A quién llamamos si te pasa algo acá. Tiene que ser otra persona, no vos.
          </span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="vol-emergencia-nombre" className={etiqueta}>Nombre y vínculo *</label>
            <input
              id="vol-emergencia-nombre"
              name="emergenciaNombre"
              type="text"
              required
              placeholder="María Pérez, mi mamá"
              className={campo}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="vol-emergencia-tel" className={etiqueta}>Su teléfono *</label>
            <input
              id="vol-emergencia-tel"
              name="emergenciaTelefono"
              type="tel"
              required
              placeholder="+54 9 ..."
              className={campo}
            />
          </div>
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="vol-motivacion" className={etiqueta}>¿Por qué querés venir? *</label>
        <textarea
          id="vol-motivacion"
          name="motivacion"
          rows={4}
          required
          minLength={30}
          placeholder="Qué te trae, qué esperás llevarte, qué estás buscando..."
          className={`${campo} resize-none`}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="vol-experiencia" className={etiqueta}>
          Experiencia previa en hostelería, limpieza o atención {opcional}
        </label>
        <textarea
          id="vol-experiencia"
          name="experiencia"
          rows={3}
          placeholder="No es requisito y no descarta a nadie. Si nunca trabajaste en esto, escribilo tal cual."
          className={`${campo} resize-none`}
        />
      </div>

      <fieldset className="border-t border-bone-200 pt-5 flex flex-col gap-5">
        <legend className="sr-only">Salud y alimentación</legend>
        <p className="font-sans text-sm text-ink-800">
          <strong>Información confidencial.</strong>{' '}
          <span className="text-ink-700/70">
            Contestá con sinceridad. Tus respuestas no interfieren en tu postulación.
          </span>
        </p>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-medicacion" className={etiqueta}>
            ¿Tomás alguna medicación de forma regular? {opcional}
          </label>
          <input
            id="vol-medicacion"
            name="medicacion"
            type="text"
            placeholder="Cuál y cada cuánto"
            className={campo}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-enfermedad" className={etiqueta}>
            ¿Padecés alguna enfermedad? {opcional}
          </label>
          <input
            id="vol-enfermedad"
            name="enfermedad"
            type="text"
            placeholder="Asma, diabetes, alergias, lo que sea útil que sepamos"
            className={campo}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="vol-alimentacion" className={etiqueta}>
            Restricciones alimentarias {opcional}
          </label>
          <input
            id="vol-alimentacion"
            name="alimentacion"
            type="text"
            placeholder="Celiaquía, intolerancias, lo que no podés comer"
            className={campo}
          />
          <p className={ayuda}>Las comidas no están incluidas: cocinás vos, con la cocina a disposición.</p>
        </div>
      </fieldset>

      <label htmlFor="vol-periodo" className="flex gap-3 items-start cursor-pointer border-t border-bone-200 pt-5">
        <input
          id="vol-periodo"
          name="periodoCompleto"
          type="checkbox"
          required
          className="mt-1 w-4 h-4 flex-shrink-0 accent-clay-700"
        />
        <span className="font-sans text-sm text-ink-800 leading-relaxed">
          Confirmo que puedo estar <strong>el período completo</strong>, del {C.rango}. *
          <span className="block text-ink-700/60 text-xs mt-1">
            Son {DIAS_DEL_PERIODO} días seguidos y es excluyente: es un solo lugar y cubre las
            semanas de más movimiento del año.
          </span>
        </span>
      </label>

      {error && <p className="font-sans text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">{error}</p>}
      {status === 'error' && !error && (
        <p className="font-sans text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
          Hubo un error al enviar. Por favor intentá de nuevo o escribinos por WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="bg-clay-700 text-bone-50 font-sans font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-clay-900 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'Enviando...' : 'Enviar postulación →'}
      </button>
    </form>
  );
}
