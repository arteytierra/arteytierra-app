'use client';

import { getSupabaseBrowserClient } from './db/browser';
import { MARCA_GUIA_VISTA } from './primerosPasos';

/** Anota en la cuenta que la guía ya se presentó. Si falla, la próxima vez vuelve a preguntar. */
export async function marcarGuiaVista(): Promise<void> {
  try {
    const { error } = await getSupabaseBrowserClient().auth.updateUser({ data: { [MARCA_GUIA_VISTA]: true } });
    if (error) console.warn('[guia] no se pudo anotar en la cuenta:', error.message);
  } catch (e) {
    console.warn('[guia] no se pudo anotar en la cuenta:', e);
  }
}
