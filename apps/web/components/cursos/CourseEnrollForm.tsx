'use client';

import { useState } from 'react';
import { PostSignupNewsletter } from '@/components/newsletter/PostSignupNewsletter';
import { track } from '@/lib/analytics/track';
import type { CourseOption } from '@/lib/courses/data';

type Status = 'idle' | 'sending' | 'ok' | 'error';

interface Props {
  curso: string;
  whatsapp: string;
  mercadopago?: string;
  /** Opciones de inscripción (precios) — si hay más de una, se muestra un selector. */
  opciones?: CourseOption[];
  /** % de seña para reservar cupo por Mercado Pago (requiere `opciones`). */
  senaPercent?: number;
  /** Oculta la palabra "cupo" en el botón (cursos sin framing de escasez). */
  ocultarCupos?: boolean;
  /** Label alternativo para el selector de `opciones` (ej. "Modalidad de participación"). */
  opcionesLabel?: string;
  /** Muestra los campos de fecha de llegada / salida estimada (estadías de duración variable). */
  pedirFechas?: boolean;
  /**
   * Pide los datos de quien va a estar en el predio: documento, nacimiento,
   * residencia, teléfono propio, contacto de emergencia y las dos preguntas de
   * salud.
   *
   * Va prendido en los cursos presenciales y en las estadías, y apagado en los
   * online. No es una preferencia: a quien cursa por Zoom no hay a quién
   * llamarle si se descompone, y pedirle el documento y una enfermedad para
   * mandarle un link es juntar datos sensibles sin tener para qué. `kind` lo
   * decide en `CourseDetailPage`, así que un curso nuevo lo hereda de lo que
   * es y no de que alguien se acuerde.
   */
  datosParticipante?: boolean;
}

/** "$120.000 ARS" → 120000. Devuelve null si no hay dígitos. */
function parsePrecioArs(precio: string): number | null {
  const digits = precio.replace(/[^\d]/g, '');
  return digits ? Number(digits) : null;
}

function formatArs(n: number): string {
  return `$${Math.round(n).toLocaleString('es-AR')} ARS`;
}

export function CourseEnrollForm({ curso, whatsapp, mercadopago, opciones, senaPercent, ocultarCupos, opcionesLabel, pedirFechas, datosParticipante }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [datos, setDatos] = useState<{ email: string; name: string }>({ email: '', name: '' });

  const opcionesValidas = opciones && opciones.length > 1 ? opciones : undefined;
  const defaultOpcion = opcionesValidas && (opcionesValidas.find(o => o.highlighted) ?? opcionesValidas[0]);
  const [opcionSel, setOpcionSel] = useState<string>(
    defaultOpcion ? `${defaultOpcion.label} — ${defaultOpcion.precio}` : ''
  );
  const selectedOpcion = opcionesValidas?.find(op => `${op.label} — ${op.precio}` === opcionSel);
  const montoTotal = selectedOpcion ? parsePrecioArs(selectedOpcion.precio) : null;
  const senaMonto = montoTotal && senaPercent ? formatArs((montoTotal * senaPercent) / 100) : null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const fd = new FormData(form);
    setDatos({ email: String(fd.get('email') ?? ''), name: String(fd.get('nombre') ?? '') });
    try {
      const res = await fetch('/api/cursos/inscribir', {
        method: 'POST',
        body: fd,
      });
      setStatus(res.ok ? 'ok' : 'error');
      if (res.ok) {
        // La conversion de esta pagina. Sin esto Meta solo ve visitas: la
        // campaña no puede optimizar por quien se inscribe, que es lo unico
        // que importa cuando hay plata puesta en la pauta. Va por pixel y por
        // CAPI con el mismo id, asi un bloqueador no borra la señal.
        track({
          event: 'Lead',
          contentName: curso,
          contentIds: [curso],
          contentType: 'product',
          ...(montoTotal ? { value: montoTotal, currency: 'ARS' } : {}),
          email: String(fd.get('email') ?? '') || undefined,
          phone: String(fd.get('whatsapp') ?? '') || undefined,
        });
        form.reset();
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'ok') {
    return (
      <div>
        <div className="p-10 bg-ink-800 border border-ink-700 text-center">
          <h3 className="font-display text-2xl text-bone-50 mb-3">¡Recibimos tu inscripción!</h3>
          <p className="font-sans text-bone-200 text-base leading-relaxed">
            Te escribimos en las próximas 24–48 horas hábiles con los pasos para confirmar el cupo.
          </p>
        </div>
        <PostSignupNewsletter email={datos.email} name={datos.name} source="inscripcion-curso" />
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-bone-100 p-8 flex flex-col gap-5">
        <input type="hidden" name="_subject" value={`Nueva inscripción · ${curso}`} />
        <input type="hidden" name="curso" value={curso} />
        {/* Le dice al endpoint que este formulario pidió los datos del
            participante, así exige los obligatorios del bloque en vez de
            adivinar por cuáles llegaron. No es una defensa —un POST armado a
            mano puede no mandarla— y no hace falta que lo sea: lo único que se
            pierde es el dato, y el curso se confirma por WhatsApp igual. */}
        {datosParticipante && <input type="hidden" name="datosParticipante" value="1" />}

        {opcionesValidas && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="opcion" className="font-sans text-sm font-semibold text-ink-800">{opcionesLabel ?? '¿Qué opción querés reservar?'} *</label>
            <select id="opcion" name="opcion" required value={opcionSel} onChange={e => setOpcionSel(e.target.value)}
              className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 focus:outline-none focus:border-clay-700">
              {opcionesValidas.map(op => (
                <option key={op.id} value={`${op.label} — ${op.precio}`}>{op.label} — {op.precio}</option>
              ))}
            </select>
            {senaMonto && (
              <p className="font-sans text-xs text-clay-700">
                Reservás con una seña del {senaPercent}%: <strong>{senaMonto}</strong>. El resto se paga antes de empezar.
              </p>
            )}
          </div>
        )}

        {pedirFechas && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fechaLlegada" className="font-sans text-sm font-semibold text-ink-800">Fecha de llegada *</label>
              <input id="fechaLlegada" name="fechaLlegada" type="date" required min={new Date().toISOString().slice(0, 10)}
                className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 focus:outline-none focus:border-clay-700" />
              <p className="font-sans text-xs text-ink-700/60">Ingresamos los lunes — coordinamos el día exacto por WhatsApp.</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fechaSalida" className="font-sans text-sm font-semibold text-ink-800">Fecha de salida estimada</label>
              <input id="fechaSalida" name="fechaSalida" type="date"
                className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 focus:outline-none focus:border-clay-700" />
              <p className="font-sans text-xs text-ink-700/60">Es solo una referencia — se puede extender después.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nombre" className="font-sans text-sm font-semibold text-ink-800">Nombre completo *</label>
            <input id="nombre" name="nombre" type="text" required placeholder="Tu nombre"
              className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-sans text-sm font-semibold text-ink-800">Email *</label>
            <input id="email" name="email" type="email" required placeholder="tu@email.com"
              className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="whatsapp" className="font-sans text-sm font-semibold text-ink-800">
              {datosParticipante ? 'Teléfono o celular propio *' : 'WhatsApp'}
            </label>
            <input id="whatsapp" name="whatsapp" type="tel" required={datosParticipante} placeholder="+54 9 ..."
              className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ciudad" className="font-sans text-sm font-semibold text-ink-800">
              {datosParticipante ? 'Lugar de residencia *' : 'Ciudad y país'}
            </label>
            <input id="ciudad" name="ciudad" type="text" required={datosParticipante} placeholder="Córdoba, Argentina"
              className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
          </div>
        </div>

        {datosParticipante && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="documento" className="font-sans text-sm font-semibold text-ink-800">DNI, cédula o pasaporte *</label>
                <input id="documento" name="documento" type="text" required autoComplete="off" placeholder="Número de documento"
                  className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
                <p className="font-sans text-xs text-ink-700/60">Lo pide el registro del lugar. Traelo con vos.</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fechaNacimiento" className="font-sans text-sm font-semibold text-ink-800">Fecha de nacimiento *</label>
                <input id="fechaNacimiento" name="fechaNacimiento" type="date" required
                  className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 focus:outline-none focus:border-clay-700" />
              </div>
            </div>

            <fieldset className="border-t border-bone-200 pt-5 flex flex-col gap-5">
              <legend className="sr-only">Contacto en caso de emergencia</legend>
              <p className="font-sans text-sm text-ink-800">
                <strong>Contacto en caso de emergencia.</strong>{' '}
                <span className="text-ink-700/70">A quién llamamos si te pasa algo durante el curso. Tiene que ser otra persona, no vos.</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="emergenciaNombre" className="font-sans text-sm font-semibold text-ink-800">Nombre y vínculo *</label>
                  <input id="emergenciaNombre" name="emergenciaNombre" type="text" required placeholder="María Pérez, mi mamá"
                    className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="emergenciaTelefono" className="font-sans text-sm font-semibold text-ink-800">Su teléfono *</label>
                  <input id="emergenciaTelefono" name="emergenciaTelefono" type="tel" required placeholder="+54 9 ..."
                    className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
                </div>
              </div>
            </fieldset>

            <fieldset className="border-t border-bone-200 pt-5 flex flex-col gap-5">
              <legend className="sr-only">Salud</legend>
              <p className="font-sans text-sm text-ink-800">
                <strong>Salud.</strong>{' '}
                <span className="text-ink-700/70">Esto no decide tu lugar en el curso: lo lee el equipo que te recibe, para saber cómo actuar si pasa algo. Contestá lo que quieras contar.</span>
              </p>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="medicacion" className="font-sans text-sm font-semibold text-ink-800">
                  ¿Tomás alguna medicación de forma regular? <span className="font-normal text-ink-700/60">(opcional)</span>
                </label>
                <input id="medicacion" name="medicacion" type="text" placeholder="Cuál y cada cuánto"
                  className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enfermedad" className="font-sans text-sm font-semibold text-ink-800">
                  ¿Padecés alguna enfermedad? <span className="font-normal text-ink-700/60">(opcional)</span>
                </label>
                <input id="enfermedad" name="enfermedad" type="text" placeholder="Asma, diabetes, alergias, lo que sea útil que sepamos"
                  className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700" />
              </div>
            </fieldset>
          </>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="mensaje" className="font-sans text-sm font-semibold text-ink-800">Mensaje (opcional)</label>
          <textarea id="mensaje" name="mensaje" rows={4}
            placeholder="¿Algo que quieras contarnos? Experiencia previa, dudas, necesidades especiales..."
            className="border border-bone-200 bg-white px-4 py-3 font-sans text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:border-clay-700 resize-none" />
        </div>

        {status === 'error' && (
          <p className="font-sans text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
            Hubo un error al enviar. Por favor intentá de nuevo o escribinos por WhatsApp.
          </p>
        )}

        <button type="submit" disabled={status === 'sending'}
          className="bg-clay-700 text-bone-50 font-sans font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-clay-900 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
          {status === 'sending' ? 'Enviando...' : ocultarCupos ? 'Enviar inscripción →' : 'Reservar cupo →'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-xs font-sans font-bold uppercase tracking-widest text-clay-500 mb-4">— O contactanos directamente —</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer"
            className="inline-flex bg-ink-800 text-bone-50 font-sans font-bold text-xs uppercase tracking-widest px-5 py-3 hover:bg-ink-700 transition-colors">
            WhatsApp →
          </a>
          {mercadopago && (
            <a href={mercadopago} target="_blank" rel="noopener noreferrer"
              className="inline-flex bg-[#00B1EA] text-white font-sans font-bold text-xs uppercase tracking-widest px-5 py-3 hover:opacity-90 transition-opacity">
              {senaMonto ? `Pagar seña ${senaPercent}% (${senaMonto}) →` : 'Mercado Pago →'}
            </a>
          )}
        </div>
        <p className="mt-4 font-sans text-xs text-bone-200/70 italic">
          {senaMonto
            ? `Aclarás tu nombre, la opción elegida (${selectedOpcion?.label}) y el monto de la seña en la transferencia, y enviás el comprobante por WhatsApp.`
            : 'Aclarás tu nombre completo en la transferencia y enviás el comprobante por WhatsApp.'}
        </p>
      </div>
    </>
  );
}
