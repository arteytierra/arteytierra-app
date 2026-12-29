import 'server-only';
import { interpolar, type Traductor } from '@arteytierra/i18n/catalogo';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { oracion, type Aviso } from '@/lib/aviso';
import { idiomasHabilitados } from '@/lib/idiomas';

/**
 * En qué idioma contesta una ruta de `/api` cuando tiene algo que decir.
 *
 * ## Por qué lo resuelve la ruta y no la pantalla
 *
 * La regla de la casa es que se traduce en el borde, y para lo que dibuja un
 * componente el borde es el componente. Un mensaje de error de una ruta no
 * llega siempre a uno: lo levanta `lib/clima.ts`, lo tira como excepción, lo
 * atrapa un hook y lo muestra un cartel cuatro archivos más arriba, que no sabe
 * si lo que tiene adelante es una clave del catálogo o el mensaje de otro
 * servicio. La ruta sí lo sabe, porque lo está escribiendo. Y muchos llevan un
 * número adentro —el código que contestó NASA, el tope de una ventana de
 * fechas—, que una vez cerrado en castellano ya no se puede traducir.
 *
 * ## Sólo cuando hay algo que decir
 *
 * `decirEnLaRuta` recibe una función y no un texto para que el idioma se
 * averigüe recién en el camino del error, que es el raro. El que contesta bien
 * no paga nada, y el que falla paga una consulta de sesión.
 *
 * El catálogo se trae con `import()` por lo mismo: son cientos de kilobytes, y
 * hay rutas —las teselas de relieve, el buscador de lugares— que se despiertan
 * decenas de veces por pantalla. Con un solo idioma habilitado, que es lo que
 * hay hoy, ni siquiera se importa.
 *
 * ## Lo que NO pasa por acá
 *
 * La **fuente** de una respuesta que se guarda en una caché compartida. Ahí el
 * texto lo leería otra persona, en su idioma: la ruta manda el castellano y lo
 * traduce la pantalla que lo dibuja.
 */
export interface VozDeLaRuta {
  locale: Locale;
  t: Traductor;
  /** Cierra lo que devolvió un motor, con los números escritos para leerlos. */
  aviso: (a: Aviso) => string;
}

export async function vozDeLaRuta(): Promise<VozDeLaRuta> {
  if (idiomasHabilitados().length === 1) {
    return { locale: DEFAULT_LOCALE, t: interpolar, aviso: a => oracion(a) };
  }
  const [{ idiomaDeRenderizado }, { oracionEn, textos }] = await Promise.all([
    import('@/lib/i18n'), import('@/lib/textos/servidor'),
  ]);
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  return { locale, t, aviso: a => oracionEn(t, a, { locale }) };
}

export type Decir = (t: Traductor, aviso: VozDeLaRuta['aviso']) => string;

/** Una oración de la ruta, en el idioma de quien preguntó. */
export async function decirEnLaRuta(decir: Decir): Promise<string> {
  const { t, aviso } = await vozDeLaRuta();
  return decir(t, aviso);
}
