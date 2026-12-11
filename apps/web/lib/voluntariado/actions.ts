'use server';

import 'server-only';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { emitN8nEvent } from '@/lib/integrations/n8n';
import { sendEmail } from '@/lib/integrations/resend';
import { CONVOCATORIA_VOLUNTARIADO as C } from '@/lib/courses/data';
import {
  DIAS_DEL_PERIODO,
  MOTIVO_CUPO_LLENO,
  edadAlEmpezar,
  primerProblema,
  recibePostulaciones,
} from './reglas';

/**
 * Postulación al voluntariado del ecohostel.
 *
 * Es un solo lugar y se elige, así que esto no es una inscripción: es una
 * postulación que se lee y se sigue con una entrevista por videollamada.
 * Formulario público, sin cuenta.
 *
 * La ventana, el cupo y la edad salen de `CONVOCATORIA_VOLUNTARIADO`, el mismo
 * objeto del que la ficha saca lo que muestra. Escribir las fechas acá otra vez
 * es cómo se termina aceptando una llegada que la página declara imposible.
 *
 * ## Qué se guarda dónde, y por qué no todo va a todos lados
 *
 * El formulario pide tres cosas que no son un dato de contacto: el número de
 * documento y las dos preguntas de salud. Esas **no entran al CRM ni al evento
 * de n8n**: viajan sólo en el mail de la postulación, que es donde se lee y se
 * decide, y donde hacen falta el día que alguien se descompone en el predio.
 *
 * No es prolijidad. `app.contacts` es la lista de contactos del sitio —la
 * misma tabla que alimenta newsletters y el panel de /admin/crm— y n8n reparte
 * el evento a lo que esté enganchado. Un número de documento y una enfermedad
 * copiados a tres sistemas son tres lugares donde después hay que ir a
 * borrarlos, y en Argentina los datos de salud son datos sensibles (Ley 25.326,
 * art. 2): la copia que no existe es la que no se filtra.
 */

const NOTIFY_EMAIL = 'info.arteytierra@gmail.com';

/** El formulario es público: todo lo que llega se escapa antes de entrar al HTML del mail. */
function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export interface VoluntariadoApplicationInput {
  nombre: string;
  /** DNI, cédula o pasaporte. Sólo viaja en el mail. */
  documento: string;
  email: string;
  telefono: string;
  residencia: string;
  fechaNacimiento: string;
  emergenciaNombre: string;
  emergenciaTelefono: string;
  motivacion: string;
  experiencia?: string;
  /** Alimentación: qué no puede comer. Opcional. */
  alimentacion?: string;
  /** «¿Tomás alguna medicación de forma regular?» Opcional. Sólo viaja en el mail. */
  medicacion?: string;
  /** «¿Padecés alguna enfermedad?» Opcional. Sólo viaja en el mail. */
  enfermedad?: string;
  /** Confirma que puede estar el período completo, que es excluyente. */
  periodoCompleto: boolean;
}

export async function submitVoluntariadoApplicationAction(input: VoluntariadoApplicationInput) {
  // La puerta primero. El formulario no se dibuja cuando el cupo está cubierto,
  // pero esto es una acción pública: alguien con el link viejo abierto en una
  // pestaña, o un POST armado a mano, siguen llegando acá.
  if (!recibePostulaciones()) throw new Error(MOTIVO_CUPO_LLENO);

  const nombre = input.nombre.trim();
  const documento = input.documento.trim();
  const email = input.email.trim();
  const telefono = input.telefono.trim();
  const residencia = input.residencia.trim();
  const fechaNacimiento = input.fechaNacimiento.trim();
  const emergenciaNombre = input.emergenciaNombre.trim();
  const emergenciaTelefono = input.emergenciaTelefono.trim();
  const motivacion = input.motivacion.trim();
  const experiencia = (input.experiencia ?? '').trim();
  const alimentacion = (input.alimentacion ?? '').trim();
  const medicacion = (input.medicacion ?? '').trim();
  const enfermedad = (input.enfermedad ?? '').trim();

  const problema = primerProblema({
    nombre, documento, email, telefono, residencia, fechaNacimiento,
    emergenciaNombre, emergenciaTelefono, motivacion,
    periodoCompleto: input.periodoCompleto,
  });
  if (problema) throw new Error(problema);

  /** Lo que se puede anotar en el CRM: contacto y lo que dijo de sí misma. */
  const filasCrm: [string, string][] = [
    ['Nombre', nombre],
    ['Email', email],
    ['Teléfono', telefono],
    ['Residencia', residencia],
    ['Fecha de nacimiento', `${fechaNacimiento} (${edadAlEmpezar(fechaNacimiento)} años al empezar)`],
    ['Período completo', `Confirmado · ${C.rango} (${DIAS_DEL_PERIODO} días)`],
    ['Por qué quiere venir', motivacion],
    ['Experiencia previa', experiencia || '— (no es requisito)'],
    ['Alimentación', alimentacion || '—'],
  ];

  /** Lo que se lee para recibirla y no se copia a ningún otro sistema. */
  const filasSensibles: [string, string][] = [
    ['DNI / cédula / pasaporte', documento],
    ['Contacto de emergencia', `${emergenciaNombre} · ${emergenciaTelefono}`],
    ['Medicación regular', medicacion || 'No contesta'],
    ['Enfermedades', enfermedad || 'No contesta'],
  ];

  const filaHtml = ([label, val]: [string, string]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #E8DCC8;font-size:12px;font-weight:700;color:#7A6F65;width:150px;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #E8DCC8;font-size:13px;color:#2D2416;">${esc(val)}</td>
        </tr>`;

  const html = `
<!DOCTYPE html>
<html lang="es">
<body style="font-family:Georgia,serif;background:#F5F0E8;padding:32px 16px;margin:0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#FDFAF5;border-radius:6px;overflow:hidden;">
    <tr><td style="background:#2D2416;padding:20px 32px;">
      <p style="margin:0;color:#E8DCC8;font-size:11px;letter-spacing:3px;text-transform:uppercase;">Arte y Tierra</p>
    </td></tr>
    <tr><td style="padding:32px;">
      <h2 style="margin:0 0 4px;font-size:20px;color:#2D2416;">Postulación · Voluntariado en el Ecohostel</h2>
      <p style="margin:0 0 24px;font-size:13px;color:#7A6F65;">${esc(C.rango)} · Tay Pichín</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #E8DCC8;">
        ${filasCrm.map(filaHtml).join('')}
      </table>
      <p style="margin:28px 0 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#7A6F65;">Para recibirla</p>
      <p style="margin:4px 0 12px;font-size:12px;color:#7A6F65;font-style:italic;">Estos cuatro datos están sólo en este mail: no se guardan en el CRM.</p>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #E8DCC8;">
        ${filasSensibles.map(filaHtml).join('')}
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  // Primero queda anotada, después se avisa. Al revés, un fallo de Resend borra
  // la postulación — la misma lección que dejó el formulario de oficio.
  const notas = filasCrm
    .filter(([label]) => label !== 'Nombre' && label !== 'Email' && label !== 'Teléfono')
    .map(([label, val]) => `${label}: ${val}`)
    .join(' · ');
  const { error: errorGuardado } = await createSupabaseAdminClient()
    .schema('app')
    .from('contacts')
    .insert({
      email,
      full_name: nombre,
      phone: telefono || null,
      source: 'voluntariado-ecohostel',
      tags: ['web', 'voluntariado', 'hosteleria'],
      lifecycle_stage: 'lead',
      notes: notas,
    });
  if (errorGuardado) console.error('[voluntariado] no se pudo guardar el contacto', errorGuardado);
  const guardado = !errorGuardado;

  const ok = await sendEmail({
    to: NOTIFY_EMAIL,
    from: 'Arte y Tierra · Web <notificaciones@arteytierra.org>',
    // Contestar el aviso le escribe a quien se postuló, no a la casilla del sitio.
    replyTo: email,
    subject: `Postulación voluntariado ecohostel · ${nombre} · ${residencia}`,
    html,
  });
  // Sólo se le pide reintentar si además no quedó guardada: si está en el CRM,
  // el dato no se perdió aunque el mail no haya salido. Al revés no vale, y acá
  // importa más que antes: el documento y la salud viajan nada más que en el
  // mail, así que si el mail no salió hay que volver a pedir la postulación.
  if (!ok) {
    throw new Error(
      guardado
        ? 'Tomamos tus datos pero el aviso no salió. Escribinos por WhatsApp para confirmar que llegó.'
        : 'No se pudo enviar la postulación. Probá de nuevo o escribinos por WhatsApp.',
    );
  }

  // Al evento va lo mismo que al CRM y nada más: n8n reparte a lo que esté
  // enganchado, y el documento y la salud no salen del mail.
  void emitN8nEvent('voluntariado-applied', {
    nombre,
    email,
    telefono,
    residencia,
    fecha_nacimiento: fechaNacimiento,
    periodo: `${C.fechas.desde}/${C.fechas.hasta}`,
    dias: DIAS_DEL_PERIODO,
    motivacion,
    experiencia,
  });

  return { ok: true as const };
}
