import type { Metadata } from 'next';
import IdentificacionProveedor from '@/components/IdentificacionProveedor';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { MARCA, PROVEEDOR, TITULAR_PI } from '@/lib/titular';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { rico, type TraductorRico } from '@/lib/enfasis';

/**
 * Los Términos de Servicio.
 *
 * ## El idioma (2d-36)
 *
 * Hasta el 12/12/2026 esta página no estaba en la lista de traducidas y eso
 * no era una deuda de implementación: era una decisión pendiente sobre **en
 * qué idioma obliga un contrato**. Jonatan la tomó ese día —se traduce— y con
 * ella la que la traducción sola no contesta: cuál de las dos versiones rige.
 * Rige el castellano, y lo dice la propia página, al pie, en los dos idiomas.
 * La frase no es una traducción de nada: es texto legal nuevo, y por eso la
 * decidió él.
 *
 * Lo que de acá **no se traduce**, y no es un olvido:
 *
 * - **El nombre de las normas.** `Ley 24.240`, `Ley 11.723`, `Ley 25.326` y la
 *   `Resolución 424/2020` se nombran como se llaman, con el mismo argumento
 *   que las citas de `lib/aviso.ts`: una norma con el nombre traducido deja de
 *   poder buscarse, que es para lo que sirve nombrarla. Lo mismo el `INPI`, el
 *   `COPREC` y la `Agencia de Acceso a la Información Pública`, que son
 *   nombres propios de organismos argentinos. La oración que las cita sí se
 *   traduce.
 * - **La identificación del proveedor** —razón social, domicilio, correo— y
 *   los números de registro de la marca, que son datos.
 *
 * ## Lo que cuesta
 *
 * Esta página sale `○ (Static)` mientras `ENABLE_LOCALES` esté apagada, igual
 * que `/guia` y `/auth/nueva-password`, y pasa a dinámica el día que se
 * prenda. Las tres comparten la misma salida si alguna vez molesta: servirlas
 * en dos rutas con `generateStaticParams`. Está escrito en el docblock de
 * `app/guia/page.tsx` y es una decisión de URL, no de traducción.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Términos de Servicio') };
}

const ACTUALIZADO = '18 de noviembre de 2026';

/** Cómo se dibuja un enlace adentro de una oración, en esta página. */
const ENLACE = 'text-moss-700 underline';

export default async function TerminosPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  const tr: TraductorRico = (es, valores, fuerte) => rico(t, es, valores, fuerte);
  const negrita = (texto: string) => <strong>{texto}</strong>;

  /**
   * Los dos registros de la marca, unidos.
   *
   * El «y» que los une es texto de pantalla: unir con el castellano dejaría
   * un «y N.º» castellano adentro de una oración portuguesa. Es el mismo
   * argumento que el de los meses sueltos en `lib/aviso.ts` —unir es una
   * decisión de idioma y se toma del lado del idioma—, y por eso la forma de
   * dos está escrita entera en el catálogo. Que sean dos lo fija el test
   * «LOS DOS REGISTROS DE LA MARCA SE UNEN CON UNA FRASE TRADUCIDA»; si
   * alguna vez son tres, el `join` neutro los muestra todos y el test avisa.
   */
  const registros = MARCA.registros.length === 2
    ? t('N.º {a} y N.º {b}', { a: MARCA.registros[0]!, b: MARCA.registros[1]! })
    : MARCA.registros.join(' · ');

  return (
    <div className="min-h-screen bg-bone-50 px-4 py-12">
      <ScriptIdioma locale={locale} />
      <article className="mx-auto w-full max-w-2xl">
        <header className="mb-10 text-center">
          <p className="eyebrow mb-2">Arte y Tierra</p>
          <h1 className="font-display text-3xl text-ink-950">{t('Términos de Servicio')}</h1>
          <p className="mt-2 text-sm text-ink-700/70">
            {t('Última actualización: {fecha}', { fecha: t(ACTUALIZADO) })}
          </p>
        </header>

        <div className="space-y-8 rounded-2xl border border-bone-200 bg-white p-6 shadow-paper sm:p-8">
          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('1. Quién presta el Servicio, y aceptación')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr('*acequia* (el «Servicio») es prestado por:', undefined, negrita)}
            </p>
            <IdentificacionProveedor locale={locale} />
            <p className="text-sm leading-relaxed text-ink-700">
              {/* La oración entera, una por forma jurídica: lo que cambia es
                  una palabra en el medio y una oración armada con un ternario
                  adentro no es una oración que el catálogo pueda tener. Es el
                  mismo criterio que `EXPANSIVO_MEDIDO`/`EXPANSIVO_POSIBLE` en
                  `lib/aspectosInforme.ts`. */}
              {PROVEEDOR.forma === 'sociedad'
                ? t('«{nombre}» es el nombre comercial con el que se conoce al estudio; quien contrata con vos y responde por el Servicio es la sociedad identificada arriba.', { nombre: PROVEEDOR.nombreComercial })
                : t('«{nombre}» es el nombre comercial con el que se conoce al estudio; quien contrata con vos y responde por el Servicio es la persona identificada arriba.', { nombre: PROVEEDOR.nombreComercial })}
              {' '}
              {t('Cuando estos Términos dicen «nosotros», se refieren a ella.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Al crear una cuenta o usar el Servicio aceptás estos Términos de Servicio. Si no estás de acuerdo, no uses el Servicio.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('2. El Servicio')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('El Servicio es una herramienta web de análisis catastral y de terreno que permite trazar mojones, medir superficie y perímetro, calcular rumbos y generar análisis de diseño. Se ofrece en distintos planes, gratuitos y pagos, según se detalla en la página de planes. Podemos modificar, suspender o discontinuar funciones en cualquier momento.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('3. Propiedad intelectual')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'El Servicio, su código, diseño, interfaz, algoritmos, cálculos y bases de conocimiento propias son obra de *{titular}*, su único titular, y están protegidos por la Ley 11.723 de Propiedad Intelectual.',
                { titular: TITULAR_PI.nombre },
                negrita,
              )}{' '}
              {tr(
                '*«acequia»* es una marca registrada ante el Instituto Nacional de la Propiedad Industrial (INPI) bajo los registros {registros}, clase {clase}, de la que es titular la misma persona.',
                { registros, clase: MARCA.clase },
                negrita,
              )}
              {TITULAR_PI.explotaBajoLicencia
                ? ` ${t('El Servicio se explota comercialmente bajo licencia exclusiva de su titular.')}`
                : ''}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('No se te transfiere ningún derecho de propiedad: sólo recibís una licencia limitada de uso según estos Términos. Los datos y contenidos que cargás vos no están comprendidos acá: son tuyos, y de eso se ocupa el punto 6.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('4. Licencia de uso')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Te otorgamos una licencia personal, limitada, no exclusiva, intransferible y revocable para usar el Servicio con fines propios, conforme al plan que tengas activo. Esta licencia no incluye ningún derecho a copiar, distribuir, sublicenciar ni explotar comercialmente el Servicio.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('5. Usos prohibidos')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('No está permitido, ni por vos ni por terceros que actúen en tu nombre:')}
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
              <li>
                {t('Realizar ingeniería inversa, descompilar, desensamblar o intentar obtener el código fuente, la lógica o los algoritmos del Servicio.')}
              </li>
              <li>
                {t('Copiar, reproducir, replicar, modificar o crear obras derivadas del Servicio, su interfaz, su diseño o cualquiera de sus componentes.')}
              </li>
              <li>
                {t('Extraer datos de forma automatizada (scraping, crawling, bots, scripts) o acceder al Servicio por medios distintos a la interfaz provista.')}
              </li>
              <li>
                {t('Revender, alquilar, sublicenciar, redistribuir o explotar comercialmente el Servicio o su contenido sin autorización escrita.')}
              </li>
              <li>
                {t('Eludir, desactivar o interferir con medidas de seguridad, límites de plan, marcas de agua o controles de acceso.')}
              </li>
              <li>
                {t('Usar el Servicio para desarrollar un producto o servicio competidor.')}
              </li>
              <li>
                {t('Sobrecargar la infraestructura o intentar acceder a cuentas o datos de otros usuarios.')}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('6. Cuentas y responsabilidad')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Sos responsable de la información que cargás, de mantener la confidencialidad de tus credenciales y de toda la actividad de tu cuenta. Los datos y análisis que generás son tuyos; nos autorizás a procesarlos para prestarte el Servicio.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('7. Planes y pagos')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Los planes pagos se facturan de forma recurrente (mensual o anual) según el plan elegido, a través de los medios de pago habilitados (Mercado Pago para Argentina, PayPal para el resto del mundo). Podés cancelar la renovación en cualquier momento; el acceso continúa hasta el fin del período ya abonado. Los precios pueden actualizarse con aviso previo.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              <strong>{t('Derecho de revocación.')}</strong>{' '}
              {tr(
                'Si contratás como consumidor, tenés derecho a revocar la contratación dentro de los *diez (10) días corridos* contados desde la contratación, sin expresar motivo y sin costo alguno (arts. 34 y siguientes de la Ley 24.240).',
                undefined,
                negrita,
              )}{' '}
              {/* Dos enlaces a destinos distintos en una sola oración: el
                  envoltorio decide por el orden del énfasis. El riesgo que eso
                  abre —una traducción que los invierta— y el test que lo
                  cubre están en el encabezado de `lib/enfasis.tsx`. */}
              {tr(
                'Para ejercerlo alcanza con escribir a *{correo}* desde el correo de tu cuenta, o usar el *botón de arrepentimiento*: devolvemos el importe por el mismo medio de pago.',
                { correo: PROVEEDOR.email },
                (texto, i) => (i === 0
                  ? <a href={`mailto:${PROVEEDOR.email}`} className={ENLACE}>{texto}</a>
                  : <a href="/arrepentimiento" className={ENLACE}>{texto}</a>),
              )}{' '}
              {t('La baja de la suscripción se puede pedir por la misma vía, sin trámite adicional ni necesidad de justificar.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('8. Sin garantías y limitación de responsabilidad')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('El Servicio se provee «tal cual», sin garantías de exactitud. Los análisis, mediciones y cálculos son orientativos y no reemplazan un relevamiento profesional, una mensura oficial ni asesoramiento técnico o legal. En la máxima medida que permita la ley aplicable, no responderemos por decisiones tomadas en base a la información del Servicio ni por daños indirectos derivados de su uso.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Nada de este punto limita los derechos que te reconoce la Ley 24.240 de Defensa del Consumidor si contratás como consumidor: las cláusulas que desnaturalicen las obligaciones o limiten la responsabilidad por daños son inválidas, y acá se tienen por no escritas en lo que a vos respecta.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('9. Cambios')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Podemos actualizar estos Términos. Si el cambio es significativo, lo avisaremos por la plataforma o por correo. El uso continuado del Servicio implica la aceptación de la versión vigente.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('10. Ley aplicable y jurisdicción')}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Estos Términos se rigen por las leyes de la República Argentina. Si contratás como consumidor, es competente el tribunal que corresponda a tu domicilio, y podés recurrir además al Servicio de Conciliación Previa en las Relaciones de Consumo (COPREC) y a la autoridad de defensa del consumidor de tu jurisdicción. En los demás casos, las partes se someten a los tribunales ordinarios de la Provincia de Córdoba.')}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">{t('11. Contacto')}</h2>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'Por cualquier consulta sobre estos Términos, escribinos a *{correo}*.',
                { correo: PROVEEDOR.email },
                texto => <a href={`mailto:${PROVEEDOR.email}`} className={ENLACE}>{texto}</a>,
              )}
            </p>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-ink-700/60">
          Arte y Tierra · arteytierra.org ·{' '}
          <a href="/privacidad" className="underline hover:text-moss-700">{t('Política de Privacidad')}</a> ·{' '}
          <a href="/arrepentimiento" className="underline hover:text-moss-700">{t('Botón de arrepentimiento')}</a>
        </p>
        <p className="mt-2 text-center text-xs text-ink-700/60">
          {t('Las traducciones de esta página son de referencia: la versión en castellano es la que rige.')}
        </p>
      </article>
    </div>
  );
}
