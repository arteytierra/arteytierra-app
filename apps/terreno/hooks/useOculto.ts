'use client';

import { useCallback, useLayoutEffect, useState } from 'react';

/** Si la persona escondió algo, recordado entre visitas. */
export function useOculto(clave: string): [boolean, (oculto: boolean) => void] {
  const [oculto, setOculto] = useState(false);
  useLayoutEffect(() => {
    try { setOculto(localStorage.getItem(clave) === 'si'); } catch { /* modo privado */ }
  }, [clave]);
  const cambiar = useCallback((o: boolean) => {
    setOculto(o);
    try { if (o) localStorage.setItem(clave, 'si'); else localStorage.removeItem(clave); } catch { /* ídem */ }
  }, [clave]);
  return [oculto, cambiar];
}
