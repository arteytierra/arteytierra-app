import type { Metadata } from 'next';
import IdentificacionProveedor from '@/components/IdentificacionProveedor';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { PROVEEDOR } from '@/lib/titular';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { rico, type TraductorRico } from '@/lib/enfasis';

/**
 * La Política de Privacidad.
 *
 * El idioma y lo que no se traduce están en el docblock de
 * `app/terminos/page.tsx`: las tres páginas legales se tradujeron juntas, en
 * la 2d-36, y comparten el criterio. Lo propio de ésta es que el correo de
 * contacto de los puntos 7 y 10 sale de `lib/titular.ts` y no está escrito
 * dos veces, que es como estaba.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Política de Privacidad') };
}

const ACTUALIZADO = '26 de diciembre de 2026';

/** Cómo se dibuja un enlace adentro de una oración, en esta página. */
const ENLACE = 'text-moss-700 underline';

export default async function PrivacidadPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  const tr: TraductorRico = (es, valores, fuerte) => rico(t, es, valores, fuerte);
  const negrita = (texto: string) => <strong>{texto}</strong>;
  const correo = (texto: string) => (
    <a href={`mailto:${PROVEEDOR.email}`} className={ENLACE}>{texto}</a>
  );

  return (
    <div className="min-h-screen bg-bone-50 px-4 py-12">
      <ScriptIdioma locale={locale} />
      <article className="mx-auto w-full max-w-2xl">
        <header className="mb-10 text-center">
          <p className="eyebrow mb-2">Arte y Tierra</p>
          <h1 className="font-display text-3xl text-ink-950">{t('Política de Privacidad')}</h1>
          <p className="mt-2 text-sm text-ink-700/70">
            {t('Última actualización: {fecha}', { fecha: t(ACTUALIZADO) })}
          </p>
        </header>

        <div className="space-y-8 rounded-2xl border border-bone-200 bg-white p-6 shadow-paper sm:p-8">
          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('1. Quién es responsable, y alcance')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'El *responsable del tratamiento* de tus datos, en los términos de la Ley 25.326 de Protección de los Datos Personales, es:',
                undefined,
                negrita,
              )}
            </p>
            <IdentificacionProveedor locale={locale} />
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'Esta política explica qué datos trata *acequia* (el «Servicio»), la herramienta de diseño ecosistémico del territorio.',
                undefined,
                negrita,
              )}{' '}
              {tr(
                'Complementa la *política general de Arte y Tierra*, que cubre el sitio, la tienda y los canales de atención.',
                undefined,
                texto => (
                  <a href="https://arteytierra.org/privacidad" className={ENLACE}>{texto}</a>
                ),
              )}{' '}
              {t('Ante cualquier diferencia sobre el Servicio, manda esta.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('2. Qué datos guardamos')}</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
              <li>
                {tr(
                  '*Cuenta:* tu correo electrónico y tu nombre. Si entrás con Google, recibimos esos mismos datos de tu perfil; nunca tu contraseña.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*Tus proyectos:* las coordenadas de los mojones que marcás y todo lo que dibujás encima (zonas, sectores, caminos, pines, capas), junto con los resultados de los análisis que corrés sobre ese predio. Son tuyos: los guardamos para que puedas volver a abrirlos.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*Bitácora de campo:* la fecha, el lugar, la nota, las mediciones y las fotos que cargás de cada visita.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*Avisos de lluvia por correo:* si los prendés, el punto del predio y desde cuántos milímetros avisarte, que se borran cuando los apagás; y qué avisos ya te mandamos.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*Plan y pagos:* qué plan tenés, desde cuándo y por qué medio. Los datos de tu tarjeta los procesan Mercado Pago o PayPal —*nosotros no los vemos ni los almacenamos*.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*Uso del Servicio:* registros técnicos y eventos mínimos —por ejemplo, que intentaste abrir una función que tu plan no incluye— para entender qué mejorar.',
                  undefined,
                  negrita,
                )}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('3. La ubicación de tu terreno')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Las coordenadas de un predio son un dato sensible: pueden identificar dónde vivís o trabajás. Por eso:')}
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
              <li>
                {tr(
                  'Tus proyectos son *privados por defecto*. Nadie más que vos los ve.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  'Sólo se vuelven accesibles si vos generás un *enlace de informe compartido*. Ese enlace lleva un identificador aleatorio y no adivinable, y podés dejar de publicarlo cuando quieras.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {tr(
                  '*No vendemos ni cedemos* las coordenadas de tu predio a terceros, ni las usamos para publicidad.',
                  undefined,
                  negrita,
                )}
              </li>
              <li>
                {/* El nombre del botón pasa por el traductor con su propia
                    clave, la misma que va a usar `MojonForm.tsx` el día que
                    se traduzca. Escribirlo pegado adentro de la oración
                    dejaría el castellano ahí para siempre. */}
                {t('Si usás «{boton}», el navegador te pide permiso y la posición se usa sólo para centrar el mapa en ese momento.', { boton: t('Mi ubicación') })}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('4. Servicios externos de datos')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'Para analizar tu predio, el Servicio consulta fuentes públicas de datos abiertos (clima, relieve, suelo, cobertura, biodiversidad, mapas base). Esas consultas se hacen *desde nuestros servidores*, no desde tu navegador, y viajan sólo las coordenadas del área a analizar: nunca tu nombre, tu correo ni el nombre de tu proyecto. Los resultados se guardan en una caché propia para no repetir pedidos.',
                undefined,
                negrita,
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('5. Con quién los compartimos')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Con nadie, salvo los proveedores necesarios para que el Servicio funcione: Supabase (base de datos y autenticación), Vercel (alojamiento), Resend (envío de correos), Anthropic (el asistente) y las plataformas de pago mencionadas. Cada uno trata los datos por nuestra cuenta y bajo sus propias obligaciones de seguridad. También podríamos compartirlos si nos lo exige una autoridad competente.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Cuando le preguntás algo al asistente, a Anthropic le llegan tu pregunta, el nombre del proyecto, los resultados de los análisis y lo que anotaste en la bitácora. No le mandamos tu nombre, tu correo, las coordenadas del predio ni las fotos.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('6. Cuánto los conservamos')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Mientras tengas la cuenta activa. Si la cerrás, borramos tus proyectos y tus datos personales, salvo los registros contables de pagos que la ley nos obliga a conservar.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('7. Tus derechos')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Podés pedirnos acceder, rectificar, actualizar o eliminar tus datos, y llevarte tus proyectos (el Servicio ya exporta a GeoJSON, KML, GPX y DXF según tu plan).')}{' '}
              {/* Un enlace y dos negritas en la misma oración: el envoltorio
                  decide por el orden del énfasis. Ver `lib/enfasis.tsx`. */}
              {tr(
                'Escribinos a *{correo}* y respondemos dentro de los plazos legales: *diez (10) días corridos* para el acceso y *cinco (5) días hábiles* para la rectificación o supresión.',
                { correo: PROVEEDOR.email },
                (texto, i) => (i === 0 ? correo(texto) : negrita(texto)),
              )}{' '}
              {tr(
                'Si considerás que no cumplimos, podés reclamar ante la *Agencia de Acceso a la Información Pública*, que es el órgano de control de la Ley 25.326.',
                undefined,
                negrita,
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('8. Menores de edad')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('El Servicio no está dirigido a menores de 16 años y no recopilamos sus datos a sabiendas. Si detectás que ocurrió, avisanos y los eliminamos.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('9. Cambios')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Si cambiamos esta política, actualizamos la fecha de arriba y, cuando el cambio sea relevante, te avisamos por correo o dentro de la aplicación.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('10. Contacto')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'Por cualquier consulta sobre tus datos, escribinos a *{correo}*.',
                { correo: PROVEEDOR.email },
                correo,
              )}
            </p>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-ink-700/60">
          Arte y Tierra · arteytierra.org ·{' '}
          <a href="/terminos" className="underline hover:text-moss-700">{t('Términos de Servicio')}</a> ·{' '}
          <a href="/arrepentimiento" className="underline hover:text-moss-700">{t('Botón de arrepentimiento')}</a>
        </p>
        <p className="mt-2 text-center text-xs text-ink-700/60">
          {t('Las traducciones de esta página son de referencia: la versión en castellano es la que rige.')}
        </p>
      </article>
    </div>
  );
}
