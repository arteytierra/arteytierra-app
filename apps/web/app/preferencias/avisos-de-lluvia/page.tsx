import type { Metadata } from 'next';
import { revalidatePath } from 'next/cache';
import { notFound } from 'next/navigation';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { resolveContextFromToken } from '@/lib/email/preferences';
import {
  PAGINA_BAJA, apagarAvisosDeLluvia, contarAvisosDeLluvia,
} from '@/lib/terreno/avisos-lluvia';

/**
 * Dejar de recibir los avisos de lluvia, sin entrar a la cuenta.
 *
 * El enlace del correo sólo muestra esta página: los filtros de correo abren los
 * enlaces antes que la persona, y si abrirla apagara los avisos quedarían
 * apagados sin que nadie lo pidiera. Apaga el botón.
 *
 * Sin un enlace válido contesta 404, y no una página que invite a entrar: nombra
 * a acequia, que está detrás del portón.
 */

export const metadata: Metadata = {
  title: 'Avisos de lluvia',
  robots: { index: false, follow: false },
};

async function apagar(datos: FormData) {
  'use server';
  const { userId } = await resolveContextFromToken(String(datos.get('token') ?? ''));
  if (!userId) return;
  await apagarAvisosDeLluvia(createSupabaseAdminClient(), userId);
  revalidatePath(PAGINA_BAJA);
}

export default async function AvisosDeLluviaPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = '' } = await searchParams;
  const { userId } = await resolveContextFromToken(token);
  if (!userId) notFound();
  const predios = await contarAvisosDeLluvia(createSupabaseAdminClient(), userId);

  return (
    <>
      <SiteHeader />
      <main className="bg-bone-50 px-6 pb-24 pt-32">
        <div className="mx-auto max-w-xl">
          <h1 className="font-display text-ink-950 text-3xl leading-tight">Avisos de lluvia</h1>
          {predios > 0 ? (
            <>
              <p className="text-ink-700 mt-4">
                Los tenés prendidos en {predios === 1 ? 'un predio' : `${predios} predios`} de
                acequia. Si los apagás, no te escribimos más antes de una tormenta.
              </p>
              <form action={apagar} className="mt-8">
                <input type="hidden" name="token" value={token} />
                <button
                  type="submit"
                  className="bg-moss-700 text-bone-50 hover:bg-moss-900 rounded-md px-5 py-3 font-medium"
                >
                  Apagar los avisos
                </button>
              </form>
            </>
          ) : (
            <p className="text-ink-700 mt-4">
              No tenés ninguno prendido: no te vamos a escribir antes de una tormenta. Se
              vuelven a prender desde la bitácora de acequia, predio por predio.
            </p>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
