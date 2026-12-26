import Link from 'next/link';
import { requireUser } from '@/lib/auth/session';
import { avisosCorreoHabilitados } from '@/lib/avisosCorreo';
import { leerProyectosDeBitacora } from '@/lib/bitacoraServidor';
import { BitacoraCampo } from '@/components/BitacoraCampo';

/**
 * La bitácora de campo.
 *
 * La segunda etapa del plan de acequia: hasta acá, todo lo que la app sabía de
 * un predio salía de una fuente abierta o de un motor que calcula sobre ella.
 * Esta pantalla guarda la otra mitad —lo que alguien fue a ver, con la fecha en
 * que estuvo— y es lo que convierte a acequia de una herramienta de diseño en
 * un registro del predio.
 *
 * Es servidor puro salvo el formulario: lo único que hace acá es exigir sesión
 * y traer los predios, para que la pantalla llegue dibujada y el teléfono en el
 * campo no espere una consulta antes de ver algo.
 */

export const metadata = { title: 'Bitácora de campo' };

export default async function BitacoraPage() {
  const { id: userId, email } = await requireUser('/bitacora');
  const proyectos = await leerProyectosDeBitacora();

  return (
    <main className="bg-bone-50 min-h-screen px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <img
            src="/marca/logo-color.png"
            alt="acequia"
            width={1200}
            height={395}
            className="h-9 w-auto"
          />
          <div className="flex gap-4 text-sm">
            <Link href="/mapa" className="text-moss-700 hover:underline">Volver al mapa</Link>
          </div>
        </header>

        <p className="eyebrow">La memoria del predio</p>
        <h1 className="font-display text-ink-950 mt-3 text-4xl leading-tight">
          Bitácora de campo
        </h1>
        <p className="text-ink-700/75 mt-5 text-lg leading-relaxed">
          Lo que viste parado en el lugar: cómo trabajó una zanja en la tormenta,
          hasta dónde llegó el agua en la represa, la cárcava que antes no
          estaba. Todo lo demás que acequia sabe de este predio lo calculó a
          partir de datos de satélite; esto lo sabe porque fuiste.
        </p>
        <p className="border-water-200 text-ink-700/75 mt-6 rounded-xl border bg-white p-5 text-sm leading-relaxed shadow-paper">
          <strong className="text-ink-950">No es la bitácora de diseño.</strong>{' '}
          Esa es la Escala de permanencia del mapa, donde se anota lo que se
          decidió. Acá va lo que pasó, y no se deshace: una decisión se revisa,
          una tormenta no.
        </p>

        <BitacoraCampo
          userId={userId}
          proyectos={proyectos}
          correoAvisos={avisosCorreoHabilitados() ? email : null}
        />
      </div>
    </main>
  );
}
