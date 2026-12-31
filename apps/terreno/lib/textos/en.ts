import type { Catalogo } from '@arteytierra/i18n/catalogo';

/**
 * acequia en inglés. **A medio escribir, y por eso apagado.**
 *
 * `en` no está en `LOCALES_CON_INTERFAZ` (`lib/idiomas.ts`), así que ninguna
 * persona lo puede elegir. Se suma cuando estén las cuatro tandas de
 * `_research/PLAN_INGLES_ACEQUIA.md`: lo que falta sale en castellano, y una
 * pantalla mitad y mitad es peor que una entera en castellano.
 *
 * La clave es la oración en castellano, igual que en `pt.ts`, y van en el mismo
 * orden y con las mismas secciones. Qué palabra se eligió para cada término está en
 * `_research/GLOSARIO_EN_ACEQUIA.md`.
 *
 * Ortografía británica, unidades métricas, segunda persona. El decimal es el
 * punto: «0,5 %» es «0.5%». No se traducen los nombres de plan, `Ley 24.240`, las
 * citas ni los nombres de las fuentes.
 */
export const en: Catalogo = {
  // ── Ingreso ─────────────────────────────────────────────────────────────────
  'Ingresá para acceder a la herramienta': 'Sign in to use the tool',
  'Botón de arrepentimiento': 'Right of withdrawal',
  'Términos': 'Terms',
  'Privacidad': 'Privacy',
  'Tu sesión terminó por seguridad. Volvé a ingresar para continuar.':
    'Your session ended for security reasons. Sign in again to continue.',
  'El enlace venció o ya fue utilizado. Solicitá uno nuevo si necesitás recuperar el acceso.':
    'The link has expired or was already used. Request a new one if you need to recover your access.',
  'El enlace no es válido. Ingresá nuevamente desde esta pantalla.':
    'The link is not valid. Sign in again from this screen.',
  'La contraseña se actualizó. Ya podés ingresar con la nueva clave.':
    'Your password was updated. You can now sign in with the new one.',
  'Ingresá para completar los datos que faltan en tu cuenta.':
    'Sign in to complete the missing details in your account.',
  'Email o contraseña incorrectos.': 'Wrong email or password.',
  'No pudimos abrir el acceso con Google. Probá nuevamente.':
    'We could not open Google sign-in. Try again.',
  'Esperá unos minutos antes de solicitar otro correo.':
    'Wait a few minutes before requesting another email.',
  'Si existe una cuenta con ese correo, vas a recibir un enlace seguro para cambiar la contraseña.':
    'If there is an account with that email, you will receive a secure link to change the password.',
  'Recuperar acceso': 'Recover access',
  'Te enviaremos un enlace seguro al correo de tu cuenta.':
    'We will send a secure link to your account email.',
  'Email': 'Email',
  'Enviando…': 'Sending…',
  'Enviar enlace': 'Send link',
  'Volver a ingresar': 'Back to sign in',
  'Redirigiendo…': 'Redirecting…',
  'Continuar con Google': 'Continue with Google',
  'o': 'or',
  'Contraseña': 'Password',
  'Olvidé mi contraseña': 'I forgot my password',
  'Ingresando…': 'Signing in…',
  'Ingresar': 'Sign in',
  '¿No tenés cuenta?': 'No account yet?',
  'Creá una gratis': 'Create one for free',

  // ── Registro ────────────────────────────────────────────────────────────────
  'Creá tu cuenta': 'Create your account',
  'Ingresá para continuar con Acequia': 'Sign in to continue with Acequia',
  'La prueba comercial ofrece {dias} días de acceso completo al plan Personal con un medio de pago autorizado. Si cancelás antes del primer cobro, continuás en Semilla con acceso limitado. Profesional y Estudio se cobran desde el primer día.':
    'The trial gives {dias} days of full access to the Personal plan with an authorised payment method. If you cancel before the first charge, you carry on in Semilla with limited access. Profesional and Estudio are charged from day one.',
  'Crear la cuenta es gratis. Empezás en Semilla, con un proyecto y sin ningún cobro asociado; los planes pagos se contratan después, desde tu cuenta.':
    'Creating an account is free. You start in Semilla, with one project and no charge attached; paid plans are taken out later, from your account.',
  'La contraseña necesita al menos 8 caracteres.': 'The password needs at least 8 characters.',
  'Ese email ya tiene cuenta. Probá ingresar.':
    'That email already has an account. Try signing in.',
  'No pudimos crear la cuenta. Revisá los datos e intentá de nuevo.':
    'We could not create the account. Check your details and try again.',
  'Te enviamos un email para confirmar tu cuenta. Revisá tu bandeja (y el spam).':
    'We sent you an email to confirm your account. Check your inbox (and the spam folder).',
  'No pudimos abrir el registro con Google. Probá nuevamente.':
    'We could not open Google sign-up. Try again.',
  'Ir a ingresar': 'Go to sign in',
  'Crear cuenta con Google': 'Create account with Google',
  'Nombre': 'Name',
  'Cómo te llamás': 'What you are called',
  'Mínimo 8 caracteres': 'At least 8 characters',
  'Creando cuenta…': 'Creating account…',
  'Crear cuenta': 'Create account',
  'Al crear tu cuenta aceptás los': 'By creating your account you accept the',
  'Términos de Servicio': 'Terms of Service',
  'y la': 'and the',
  'Política de Privacidad': 'Privacy Policy',
  '¿Ya tenés cuenta?': 'Already have an account?',
  'Ingresá': 'Sign in',

  // ── Nueva contraseña ────────────────────────────────────────────────────────
  'Seguridad de la cuenta': 'Account security',
  'Elegí una nueva contraseña.': 'Choose a new password.',
  'Nueva contraseña': 'New password',
  'Repetir contraseña': 'Repeat password',
  'Usá al menos 8 caracteres.': 'Use at least 8 characters.',
  'Las contraseñas no coinciden.': 'The passwords do not match.',
  'El enlace venció o no pudimos actualizar la contraseña. Solicitá uno nuevo.':
    'The link has expired or we could not update the password. Request a new one.',
  'Guardando…': 'Saving…',
  'Guardar contraseña': 'Save password',

  // ── Bienvenida ──────────────────────────────────────────────────────────────
  'Ubicá el predio': 'Locate the site',
  'Buscá una localidad, dirección o coordenada y acercate hasta reconocer el lugar.':
    'Search for a town, address or coordinate and zoom in until you recognise the place.',
  'Marcá sus límites': 'Mark its boundary',
  'Cargá al menos tres mojones. La superficie y el perímetro se actualizan mientras trazás.':
    'Place at least three markers. Area and perimeter update as you draw.',
  'Empezá por las raíces': 'Start at the roots',
  'Leé primero clima y relieve; después sumá agua, suelo, cobertura y contexto.':
    'Read climate and terrain first; then add water, soil, land cover and context.',
  'Contrastá lo remoto': 'Check the remote data',
  'Usá la fuente, escala y confianza para decidir qué verificar en campo.':
    'Use the source, scale and confidence to decide what to verify in the field.',
  'Diseñá una alternativa': 'Design an alternative',
  'Trazá una hipótesis, guardala y comparala con otra antes de intervenir.':
    'Lay out a hypothesis, save it and compare it with another one before intervening.',
  'Mi cuenta': 'My account',
  'Tu cuenta está casi lista.': 'Your account is almost ready.',
  'Completá tu nombre para personalizar la experiencia.':
    'Add your name to personalise the experience.',
  'Completar cuenta': 'Complete account',
  'Bienvenida': 'Welcome',
  'Bienvenida, {nombre}': 'Welcome, {nombre}',
  'Leé el territorio antes de intervenirlo.': 'Read the land before intervening.',
  'Este recorrido te lleva de un mapa vacío a una primera hipótesis territorial. No hace falta usar todas las herramientas en la primera sesión.':
    'This walkthrough takes you from an empty map to a first hypothesis about the land. You do not need every tool in the first session.',
  'Prepará una pregunta concreta.': 'Prepare a specific question.',
  'Por ejemplo: por dónde captar agua, dónde ubicar un acceso o qué sector conviene observar con más detalle.':
    'For example: where to harvest water, where to put an access, or which part is worth observing more closely.',
  'Empezar en el mapa': 'Start on the map',
  'Abrir la guía de uso': 'Open the user guide',
  'La guía explica fuentes, cruces, escala y limitaciones.':
    'The guide explains sources, cross-checks, scale and limitations.',

  // ── Cuenta ──────────────────────────────────────────────────────────────────
  'Sin cargo': 'No charge',
  'El plan Semilla no tiene ningún cobro asociado.': 'The Semilla plan has no charge attached.',
  'En prueba': 'On trial',
  'El detalle y la baja están más abajo.': 'The details and the cancellation are further down.',
  'Al día': 'Up to date',
  'Vencido': 'Expired',
  'El acceso volvió a Semilla. El detalle está más abajo.':
    'Your access went back to Semilla. The details are further down.',
  'Diste de baja la suscripción. El detalle está más abajo.':
    'You cancelled the subscription. The details are further down.',
  'Volver al mapa': 'Back to the map',
  'Cuenta': 'Account',
  'Tu plan, tus datos y tus decisiones.': 'Your plan, your data and your decisions.',
  'El plan que ves acá es el que el servidor usa para habilitar las herramientas.':
    'The plan you see here is the one the server uses to unlock the tools.',
  'Plan actual': 'Current plan',
  'Acceso efectivo calculado en el servidor.': 'Effective access, calculated on the server.',
  'Sesión protegida con Supabase Auth.': 'Session protected with Supabase Auth.',
  'Cobro': 'Billing',
  'Falta completar tu nombre.': 'Your name is missing.',
  'La cuenta funciona, pero la bienvenida y los mensajes no pueden personalizarse todavía.':
    'The account works, but the welcome and the messages cannot be personalised yet.',
  'Estás en Semilla, sin ningún cobro': 'You are on Semilla, with no charge',
  'Semilla incluye un proyecto. Los planes pagos amplían el límite y las herramientas, y se dan de baja desde acá mismo, en un clic.':
    'Semilla includes one project. Paid plans raise the limit and add tools, and you can cancel them right here, in one click.',
  'Ver planes': 'See plans',
  'Guía de uso y fuentes': 'User guide and sources',
  'Bitácora de campo': 'Field log',

  // ── Selector de idioma ──────────────────────────────────────────────────────
  'Idioma': 'Language',
  'Cambia toda la app: los paneles, los avisos, el informe y la guía. Las fichas del territorio —el ecosistema, las prácticas y los saberes de cada lugar— salen en castellano.':
    'Changes the whole app: panels, notices, report and guide. The place records —the ecosystem, the practices and the local knowledge of each place— are in Spanish.',
  'Guardar idioma': 'Save language',
  'Listo. La interfaz queda en este idioma en todos tus navegadores.':
    'Done. The interface stays in this language in all your browsers.',
  'No pudimos guardar el idioma. Probá de nuevo.': 'We could not save the language. Try again.',

  // ── Completar cuenta ────────────────────────────────────────────────────────
  'Volver a mi cuenta': 'Back to my account',
  'Cuenta incompleta': 'Incomplete account',
  'Terminemos de preparar tu acceso.': 'Let us finish setting up your access.',
  'Tu sesión está activa y tus proyectos están seguros. Sólo falta cómo querés que te llamemos.':
    'Your session is active and your projects are safe. All that is missing is what you would like us to call you.',
  'Nombre completo': 'Full name',
  'Cómo querés que te llamemos': 'What you would like us to call you',
  'Lo usamos para personalizar la bienvenida y las comunicaciones de la cuenta. No modifica el correo con el que ingresás.':
    'We use it to personalise the welcome and the account messages. It does not change the email you sign in with.',
  'No pudimos guardar los cambios.': 'We could not save the changes.',
  'Guardar y continuar': 'Save and continue',

  // ── Canje de invitación ─────────────────────────────────────────────────────
  'acequia · Invitación': 'acequia · Invitation',
  'Activá tu prueba': 'Activate your trial',
  'Ingresá tu código y desbloqueá el plan por unos días, sin tarjeta.':
    'Enter your code and unlock the plan for a few days, no card needed.',
  'No pudimos activar el código.': 'We could not activate the code.',
  'No pudimos activar el código. Probá de nuevo.': 'We could not activate the code. Try again.',
  '¡Listo! Tu prueba de {dias} días está activa.': 'Done! Your {dias}-day trial is active.',
  'Te llevamos al mapa…': 'Taking you to the map…',
  'Código de invitación': 'Invitation code',
  'Activando…': 'Activating…',
  'Activar mi prueba': 'Activate my trial',
  'Ir al mapa': 'Go to the map',

  // ── Suscripción ─────────────────────────────────────────────────────────────
  'Suscripción': 'Subscription',
  'Listo. Cancelaste durante la prueba, así que no se te cobró nada.':
    'Done. You cancelled during the trial, so nothing was charged.',
  'Listo. No se renueva más, y tenés acceso hasta el {fecha}.':
    'Done. It will not renew again, and you have access until {fecha}.',
  'Listo. La suscripción quedó dada de baja.': 'Done. The subscription is cancelled.',
  'No pudimos dar de baja la suscripción.': 'We could not cancel the subscription.',
  'Estás en la prueba de {dias} días': 'You are on the {dias}-day trial',
  'Tu suscripción': 'Your subscription',
  'Estado': 'Status',
  'Primer cobro': 'First charge',
  'Próximo cobro': 'Next charge',
  'No hay más cobros': 'No further charges',
  'Sin cobro programado': 'No charge scheduled',
  'Medio de pago': 'Payment method',
  'Sin cobro': 'No charge',
  'Si das de baja antes del {fecha}, no se te cobra nada.':
    'If you cancel before {fecha}, you will not be charged anything.',
  '¿Te queda chico?': 'Outgrowing it?',
  '¿Necesitás más?': 'Need more?',
  'Podés pasar a': 'You can move to',
  '{plan} (el alta la hacemos nosotros: escribinos)': '{plan} (we set it up for you: write to us)',
  'Cerramos esta prueba sin cobrarte y arranca el plan nuevo.':
    'We close this trial without charging you and the new plan starts.',
  'Cerramos esta suscripción y arranca la nueva.':
    'We close this subscription and the new one starts.',
  'Este acceso fue otorgado a mano y no tiene ningún cobro asociado, así que no hay nada que dar de baja. Si querés cerrarlo, escribinos.':
    'This access was granted by hand and has no charge attached, so there is nothing to cancel. If you want to close it, write to us.',
  'Dar de baja la suscripción': 'Cancel the subscription',
  '¿Damos de baja? No se te va a cobrar nada.': 'Cancel it? You will not be charged anything.',
  '¿Damos de baja la renovación?': 'Cancel the renewal?',
  'Perdés el acceso al plan y volvés a Semilla.':
    'You lose access to the plan and go back to Semilla.',
  'No se cobra más. Conservás el acceso hasta que termine el período que ya pagaste.':
    'No further charges. You keep your access until the period you already paid for ends.',
  'Las cuentas que invitaste siguen con el plan hasta esa misma fecha y después vuelven al suyo. No se borra ningún proyecto.':
    'The accounts you invited keep the plan until that same date and then go back to their own. No project is deleted.',
  'Dando de baja…': 'Cancelling…',
  'Sí, dar de baja': 'Yes, cancel it',
  'Mejor no': 'Better not',
  'Podés arrepentirte dentro de los 10 días de contratado y pedir el reintegro, según el artículo 34 de la Ley 24.240.':
    'You can withdraw within 10 days of subscribing and ask for a refund, under article 34 of Argentina\'s Ley 24.240.',
  'Activa, sin renovación': 'Active, not renewing',
  'Activa': 'Active',
  'Vencida': 'Expired',
  'Dada de baja': 'Cancelled',

  // ── mapa · el riel de navegación ────────────────────────────────────────────
  'Tu terreno': 'Your land',
  'Lugar': 'Place',
  '1 · Clima y contexto': '1 · Climate and context',
  '1 Clima': '1 Climate',
  '2 · Relieve y suelo': '2 · Terrain and soil',
  '2 Relieve': '2 Terrain',
  '3 · Agua': '3 · Water',
  '3 Agua': '3 Water',
  '4 · Zonas, sectores e infraestructuras': '4 · Zones, sectors and infrastructure',
  '4 Zonas': '4 Zones',
  '5 · Sistemas productivos': '5 · Production systems',
  '5 Prod.': '5 Prod.',
  'Mojones': 'Markers',
  'Topografía': 'Topography',
  'Suelo': 'Soil',
  'Cobertura': 'Land cover',
  'Aptitud': 'Suitability',
  'Análisis': 'Analysis',
  'Clima': 'Climate',
  'Calendario': 'Calendar',
  'Cuenca': 'Catchment',
  'Represas': 'Dams',
  'Red de servicios': 'Services network',
  'Riego': 'Irrigation',
  'Swales': 'Swales',
  'Captación': 'Harvesting',
  'Balance de agua': 'Water balance',
  'Solar': 'Solar',
  'Sombras': 'Shade',
  'Visibilidad': 'Visibility',
  'Contexto': 'Context',
  'Entorno': 'Surroundings',
  'Carbono': 'Carbon',
  'Zonas': 'Zones',
  'Master plan': 'Master plan',
  'Sectores': 'Sectors',
  'Caminos': 'Roads',
  'Cortinas': 'Windbreaks',
  'Cortafuegos': 'Firebreaks',
  'Infraestructuras': 'Infrastructure',
  'Elementos': 'Elements',
  'Pastoreo': 'Grazing',
  'Silvopastura': 'Silvopasture',
  'Keyline': 'Keyline',
  'Producción': 'Production',
  'Economía': 'Economics',
  'Proyectos': 'Projects',
  '{grupo} — abre {herramienta}': '{grupo} — opens {herramienta}',
  '{herramienta} · plan pago': '{herramienta} · paid plan',
  'Mostrar menos': 'Show less',
  'Más herramientas ({cantidad})': 'More tools ({cantidad})',
  'Menos': 'Less',
  'Más': 'More',
  'Presupuesto — economía del proyecto': 'Budget — project economics',
  'Presup.': 'Budget',
  'Archivo — guardar, importar y exportar': 'File — save, import and export',
  'Archivo': 'File',
  'Ajustes': 'Settings',
  'Dibujando… terminá el trazo para volver': 'Drawing… finish the line to go back',

  // ── mapa · la barra superior ────────────────────────────────────────────────
  'Mostrar/ocultar panel': 'Show/hide panel',
  'Proyecto sin guardar': 'Unsaved project',
  'Capturar mapa · plan pago': 'Capture map · paid plan',
  'Capturar mapa — editor de plano (rótulo + leyenda)':
    'Capture map — plan editor (title block + legend)',
  'Capturar': 'Capture',
  'Guardar PNG del mapa · plan pago': 'Save map as PNG · paid plan',
  'Guardar PNG del mapa': 'Save map as PNG',
  'Deshacer (Ctrl+Z)': 'Undo (Ctrl+Z)',
  'Rehacer (Ctrl+Shift+Z)': 'Redo (Ctrl+Shift+Z)',
  'Guardando en la nube': 'Saving to the cloud',
  'Guardado': 'Saved',
  'Guardado en la nube': 'Saved to the cloud',
  'En la nube': 'In the cloud',
  'Proyecto: {nombre}': 'Project: {nombre}',
  'Sin guardar': 'Unsaved',
  'El trabajo todavía no está en la nube': 'Your work is not in the cloud yet',

  // ── mapa · la paleta de comandos (Ctrl+K) ───────────────────────────────────
  'Ir a': 'Go to',
  'pestaña panel': 'tab panel',
  'Herramienta': 'Tool',
  'dibujar dibujo': 'draw drawing sketch',
  'Acción': 'Action',
  'Guardar en la nube': 'Save to the cloud',
  'supabase proyecto': 'supabase project',
  'Deshacer': 'Undo',
  'Rehacer': 'Redo',
  'Exportar': 'Export',
  'Informe PDF': 'PDF report',
  'reporte imprimir': 'report print',
  'Imagen PNG del plano': 'Plan as PNG image',
  'captura foto': 'screenshot photo picture',
  'GeoTIFF de elevación': 'Elevation GeoTIFF',
  'mde dem relieve raster qgis': 'dem terrain relief raster qgis',
  'MDE (puntos XYZ)': 'DEM (XYZ points)',
  'dem relieve cotas nube': 'dem terrain elevations point cloud',
  'Calcular topografía': 'Calculate topography',
  'elevación shader': 'elevation shader',
  'Capas': 'Layers',
  'Escala': 'Scale',
  'Plantilla: Escala de permanencia (Keyline)': 'Template: Scale of Permanence (Keyline)',
  'yeomans capas': 'yeomans layers',
  'Activar / desactivar SNAP': 'Turn SNAP on / off',
  'f3 imán': 'f3 magnet',
  'Activar / desactivar ORTO': 'Turn ORTHO on / off',
  'Vista': 'View',
  'Mostrar panel de Capas': 'Show Layers panel',
  'Mostrar / ocultar panel lateral': 'Show / hide side panel',
  'Ver atajos de teclado': 'See keyboard shortcuts',
  'help shortcuts': 'help shortcuts',
  'ayuda manual tutorial cómo funciona': 'help manual tutorial how it works',
  'Abrir la bitácora de campo': 'Open the field log',
  'foto observación tormenta registro': 'photo observation storm record',

  // ── mapa · Archivo y Ajustes ────────────────────────────────────────────────
  'Proyecto': 'Project',
  'Guardar como…': 'Save as…',
  'Mis proyectos': 'My projects',
  'Importar': 'Import',
  'Imagen (PNG/JPG)': 'Image (PNG/JPG)',
  'GeoTIFF (dron / IGN)': 'GeoTIFF (drone / IGN)',
  'MDE propio (relieve)': 'Own DEM (terrain)',
  'Enviar devolución del piloto': 'Send pilot feedback',
  'Atajos de teclado': 'Keyboard shortcuts',
  'Tema': 'Theme',
  'claro': 'light',
  'oscuro': 'dark',
  'sepia': 'sepia',
  'Datos del profesional…': 'Professional details…',
  'Mi cuenta · {plan}': 'My account · {plan}',
  'Sesión: {usuario}': 'Session: {usuario}',
  'Cerrar sesión': 'Sign out',

  // ── mapa · el panel lateral ─────────────────────────────────────────────────
  'Ocultar panel': 'Hide panel',
  'Ubicar el predio': 'Locate the site',
  'Limpiar': 'Clear',
  '⚠ El polígono tiene lados que se cruzan.': '⚠ The polygon has sides that cross each other.',
  'Ordenar auto': 'Sort automatically',
  'Empecemos por tu tierra 🌱': 'Let us start with your land 🌱',
  'Marcá tu terreno': 'Mark your land',
  'Dibujá los mojones en el mapa, cargá coordenadas o importá un archivo.':
    'Place the markers on the map, enter coordinates or import a file.',
  'Escuchá lo que dice': 'Listen to what it says',
  'Subí la Escala de Permanencia desde el riel: 1 Clima, 2 Relieve, 3 Agua. El terreno te cuenta lo esencial antes de dibujar nada.':
    'Climb the Scale of Permanence from the rail: 1 Climate, 2 Terrain, 3 Water. The land tells you the essentials before you draw anything.',
  'Diseñá encima': 'Design on top',
  'Zonas y sistemas productivos (4 y 5). Al final, el Presupuesto y tu informe, listos para compartir.':
    'Zones and production systems (4 and 5). At the end, the Budget and your report, ready to share.',
  'Cargar terreno de ejemplo': 'Load a sample site',
  '…o agregá tus mojones abajo o haciendo clic en el mapa.':
    '…or add your markers below or by clicking on the map.',
  'Hacé clic en el mapa…': 'Click on the map…',
  'Agregar pin': 'Add pin',
  'Cancelar': 'Cancel',
  'Ícono': 'Icon',
  'Color del marcador': 'Pin colour',
  'Elegí un símbolo y hacé clic en el mapa para colocar infraestructuras y elementos. Aparecen como pines editables (en Mojones · Puntos de referencia).':
    'Choose a symbol and click on the map to place infrastructure and elements. They appear as editable pins (in Markers · Reference points).',
  'Hacé clic en el mapa: {simbolo}': 'Click on the map: {simbolo}',
  'Ningún símbolo seleccionado.': 'No symbol selected.',
  'Con qué técnica de tierra o de paja se puede construir acá sale de la serie climática mensual. *Traela desde Clima* y vuelve.':
    'Which earth or straw technique can be built with here comes from the monthly climate series. *Fetch it from Climate* and come back.',
  'Elegí un elemento y colocalo *a escala real* sobre el mapa. Los redondos y los vehículos se estampan con un clic (el sello queda activo para poner varios); los *canteros y masas* se dibujan a mano (clic en cada vértice, Enter para cerrar). Se ven también en la vista 3D.':
    'Choose an element and place it *to real scale* on the map. Round ones and vehicles are stamped with one click (the stamp stays active so you can place several); *beds and masses* are drawn by hand (click on each vertex, Enter to close). They also show in the 3D view.',
  'Dibujá el contorno de {elemento}': 'Draw the outline of {elemento}',
  '· Enter para cerrar': '· Enter to close',
  'Colocá en el mapa: {elemento}': 'Place on the map: {elemento}',
  'Ningún elemento seleccionado.': 'No element selected.',
  'Visibilidad (viewshed)': 'Visibility (viewshed)',
  'Calculá primero la *topografía* (grilla densa) para analizar la visibilidad del terreno.':
    'Calculate the *topography* first (dense grid) to analyse visibility on the land.',
  'Altura del observador (m)': 'Observer height (m)',
  'Persona ≈ 1,7 m · vivienda ≈ 3–6 m · torre/molino ≈ 10–20 m.':
    'Person ≈ 1.7 m · house ≈ 3–6 m · tower/windpump ≈ 10–20 m.',
  'Elegir otro punto': 'Choose another point',
  'Elegir punto de observación': 'Choose observation point',
  'Área visible': 'Visible area',

  // ── mapa · la barra de estado y el banner del modo ──────────────────────────
  'Listo': 'Ready',
  'Midiendo': 'Measuring',
  'Seleccionar': 'Select',
  'Elemento seleccionado': 'Element selected',
  'Dibujando {herramienta}': 'Drawing {herramienta}',
  'Dibujando': 'Drawing',
  'Dibujando zona': 'Drawing zone',
  'Dibujando sector': 'Drawing sector',
  'Trazando cortina': 'Laying out windbreak',
  'Trazando camino': 'Laying out road',
  'Colocando pin': 'Placing pin',
  'Colocando elemento': 'Placing element',
  'Colocando árbol': 'Placing tree',
  'Marcá el punto de cierre': 'Mark the outlet point',
  'Marcá el punto de observación': 'Mark the observation point',
  'Marcá la casa': 'Mark the house',
  'Marcá la tranquera': 'Mark the gate',
  'Agregando mojones': 'Adding markers',
  'Enter finaliza · Esc cancela': 'Enter finishes · Esc cancels',
  'falta 1 punto para cerrar · Esc cancela': '1 more point to close · Esc cancels',
  'faltan {cuantos} puntos para cerrar · Esc cancela':
    '{cuantos} more points to close · Esc cancels',
  'Dibujando {forma} — 1 punto · {cola}': 'Drawing {forma} — 1 point · {cola}',
  'Dibujando {forma} — {puntos} puntos · {cola}': 'Drawing {forma} — {puntos} points · {cola}',
  'Dibujando zona — {vertices} vértices · Enter finaliza · Esc cancela':
    'Drawing zone — {vertices} vertices · Enter finishes · Esc cancels',
  'Dibujando sector — {vertices} vértices · Enter finaliza · Esc cancela':
    'Drawing sector — {vertices} vertices · Enter finishes · Esc cancels',
  '{trazando} — {puntos} puntos · Enter finaliza · Esc cancela':
    '{trazando} — {puntos} points · Enter finishes · Esc cancels',
  'Hacé clic en el mapa para colocar el pin': 'Click on the map to place the pin',
  'Hacé clic en el mapa para plantar el árbol': 'Click on the map to plant the tree',
  'Hacé clic en el mapa para elegir el punto de observación':
    'Click on the map to choose the observation point',
  'Hacé clic en el mapa para elegir el punto de cierre de la cuenca':
    'Click on the map to choose the catchment outlet',
  'Midiendo — {puntos} puntos · distancia · área · ∠ · Backspace borra · Enter/Esc limpia':
    'Measuring — {puntos} points · distance · area · ∠ · Backspace deletes · Enter/Esc clears',
  'Clic en el punto final de la cota': 'Click on the end point of the dimension',
  'Clic en el punto inicial de la cota': 'Click on the start point of the dimension',
  'Dibujando {forma} — hacé clic para el primer punto · Esc cancela':
    'Drawing {forma} — click for the first point · Esc cancels',
  'Hacé clic en el mapa para agregar un mojón': 'Click on the map to add a marker',
  'Descartar': 'Discard',
  '1 mojón{area}': '1 marker{area}',
  '{cuantos} mojones{area}': '{cuantos} markers{area}',
  ' · {ha} ha': ' · {ha} ha',
  'Coordenadas del cursor': 'Cursor coordinates',
  'Snap a puntos (F3)': 'Snap to points (F3)',
  'Modo ortogonal 90° (F8)': 'Orthogonal mode 90° (F8)',
  'Escala gráfica aproximada': 'Approximate scale bar',
  'Paleta de comandos (Ctrl+K)': 'Command palette (Ctrl+K)',
  'Atajos de teclado (?)': 'Keyboard shortcuts (?)',
  'Escribí el largo en metros (usa la dirección del cursor) o largo<ángulo':
    'Type the length in metres (uses the cursor direction) or length<angle',
  '20 · 20<90': '20 · 20<90',
  '+punto': '+point',

  // ── mapa · el popover de CAD ────────────────────────────────────────────────
  'Archivo CAD / plano de referencia': 'CAD file / reference plan',
  'Archivo CAD / plano': 'CAD file / plan',
  'Exportar dibujos a DXF (AutoCAD)': 'Export drawings to DXF (AutoCAD)',
  'Importar un archivo DXF': 'Import a DXF file',
  'Pegar una imagen de plano para calcar encima': 'Paste a plan image to trace over',
  'Pegar plano': 'Paste plan',
  'Opacidad plano': 'Plan opacity',
  'Quitar plano': 'Remove plan',
  'Arrastrá ↙ ↗ para escalar y ✥ para mover.': 'Drag ↙ ↗ to scale and ✥ to move.',
  'Importar un GeoTIFF de dron o IGN (se georreferencia solo)':
    'Import a GeoTIFF from a drone or IGN (it georeferences itself)',
  'Importar un modelo de elevación propio (dron RTK, estación total, MDE oficial). Reemplaza al satelital para las curvas de nivel.':
    'Import your own elevation model (RTK drone, total station, official DEM). It replaces the satellite one for the contour lines.',
  'MDE propio': 'Own DEM',
  'MDE propio ✓': 'Own DEM ✓',
  'Volver al modelo satelital': 'Back to the satellite model',

  // ── mapa · la barra de dibujo ───────────────────────────────────────────────
  'Seleccionar / borrar': 'Select / delete',
  'Línea': 'Line',
  'Rectángulo (2 esquinas)': 'Rectangle (2 corners)',
  'Polígono libre': 'Free polygon',
  'Flecha': 'Arrow',
  'Círculo': 'Circle',
  'Radio de acción': 'Radius of action',
  'Curva suave': 'Smooth curve',
  'Mano libre (polilínea orgánica)': 'Freehand (organic polyline)',
  'Punto / marcador': 'Point / pin',
  'Cota (acotar distancia)': 'Dimension (measure a distance on the plan)',
  'Medir distancia y área (no crea objeto)': 'Measure distance and area (creates no object)',
  'Texto': 'Text',
  'Medir distancia / área': 'Measure distance / area',
  'Curva': 'Curve',
  'Polígono': 'Polygon',
  'Cota': 'Dimension',
  'Elevación': 'Elevation',
  'Punto': 'Point',
  'Rectángulo': 'Rectangle',
  'Mano libre': 'Freehand',
  'Clic: centro': 'Click: centre',
  'Clic: radio': 'Click: radius',
  'Clic: inicio': 'Click: start',
  'Clic: fin': 'Click: end',
  'Clic: esquina 1': 'Click: corner 1',
  'Clic: esquina opuesta': 'Click: opposite corner',
  'Clic: punta': 'Click: tip',
  'Clic: colocar punto': 'Click: place point',
  '{puntos} pts': '{puntos} pts',
  '{puntos} pts / mín {minimo}': '{puntos} pts / min {minimo}',
  'Color del elemento': 'Element colour',
  'Mover atrás': 'Send backward',
  'Mover adelante': 'Bring forward',
  'Sin nombre…': 'Unnamed…',
  'Elegir color de dibujo': 'Choose drawing colour',
  'Finalizar (Enter)': 'Finish (Enter)',
  'Cancelar (Esc)': 'Cancel (Esc)',
  'Propiedades / transformar elemento': 'Properties / transform element',
  'Eliminar seleccionado (Supr)': 'Delete selected (Del)',
  'Mostrar herramientas de dibujo': 'Show drawing tools',
  'Ocultar barra de herramientas': 'Hide toolbar',
  'Factor de escala': 'Scale factor',
  'Ángulo (° antihorario)': 'Angle (° anticlockwise)',
  'Distancia de desfase (m). Negativo = lado opuesto':
    'Offset distance (m). Negative = opposite side',
  'Desfasar / offset': 'Offset',
  'Radio de redondeo (m)': 'Rounding radius (m)',
  'Redondear esquinas (fillet)': 'Round corners (fillet)',
  'Chaflán': 'Chamfer',
  'Distancia de chaflán (m)': 'Chamfer distance (m)',
  'Achaflanar esquinas (chamfer)': 'Chamfer corners',
  'Espejo horizontal': 'Mirror horizontally',
  'Espejo vertical': 'Mirror vertically',
  'Paso (m)': 'Step (m)',
  'Matriz rectangular': 'Rectangular array',
  'Ángulo total (°)': 'Total angle (°)',
  'Matriz polar': 'Polar array',

  // ── mapa · lo que la app contesta ───────────────────────────────────────────
  'Se colocaron {cuantos} swales en el plano (pestaña Caminos). Podés editarlos o exportarlos.':
    '{cuantos} swales placed on the plan (Roads tab). You can edit or export them.',
  'Primero calculá la topografía (Topografía → Calcular).':
    'Calculate the topography first (Topography → Calculate).',
  'No se detectaron líneas de cresta claras en el predio.':
    'No clear ridge lines were found on the site.',
  'Se colocaron {cuantos} cortafuegos en el plano (pestaña Caminos).':
    '{cuantos} firebreaks placed on the plan (Roads tab).',
  'Cargá el terreno (al menos 3 mojones) primero.': 'Enter the site first (at least 3 markers).',
  'No se pudo ubicar la cortina en el predio.': 'The windbreak could not be placed on the site.',
  'Cortina colocada en el plano ({largo} m de largo, protege {protegidos} m a sotavento). Queda como dibujo editable.':
    'Windbreak placed on the plan ({largo} m long, protects {protegidos} m downwind). It stays as an editable drawing.',
  'No se pudieron trazar hileras con esos valores (poco desnivel o separación muy grande).':
    'No rows could be laid out with those values (little elevation difference or spacing too wide).',
  'Se colocaron {cuantos} hileras en el plano (pestaña Caminos). Los árboles quedan como referencia en la capa Silvopastura.':
    '{cuantos} rows placed on the plan (Roads tab). The trees stay as a reference on the Silvopasture layer.',
  '¿Eliminar los {cuantos} mojones y reiniciar el mapa?':
    'Delete all {cuantos} markers and reset the map?',
  'Escribí el texto a mostrar en el mapa:': 'Type the text to show on the map:',
  'Texto…': 'Text…',
  'No se pudo construir la cortina (trazá el eje dentro del predio).':
    'The windbreak could not be built (draw its axis inside the site).',
  'Se importaron {cuantos} elemento(s) del DXF.': '{cuantos} element(s) imported from the DXF.',
  'No se encontraron entidades compatibles en el DXF.':
    'No compatible entities were found in the DXF.',
  'No se pudo leer el archivo DXF.': 'The DXF file could not be read.',
  'Trazá al menos un mojón antes de guardar.': 'Place at least one marker before saving.',
  'No se pudo guardar en la nube: {motivo}': 'Could not save to the cloud: {motivo}',
  'Todavía no hay relieve. Marcá el terreno (o cargá un MDE propio) para generar el modelo de elevación.':
    'There is no terrain yet. Mark the site (or load your own DEM) to generate the elevation model.',
  'GeoTIFF cargado y georreferenciado ({px} px, 1 banda{epsg}). Ajustá la opacidad desde el panel CAD.':
    'GeoTIFF loaded and georeferenced ({px} px, 1 band{epsg}). Adjust the opacity from the CAD panel.',
  'GeoTIFF cargado y georreferenciado ({px} px, {bandas} bandas{epsg}). Ajustá la opacidad desde el panel CAD.':
    'GeoTIFF loaded and georeferenced ({px} px, {bandas} bands{epsg}). Adjust the opacity from the CAD panel.',
  'No se pudo leer el GeoTIFF.': 'The GeoTIFF could not be read.',
  'Primero calculá la topografía (panel Capas → Calcular topografía) para poder ubicar los elementos.':
    'Calculate the topography first (Layers panel → Calculate topography) so the elements can be placed.',
  'Marcá la zona 0 (casa) y el punto de acceso al terreno para generar el master plan.':
    'Mark zone 0 (the house) and the access point to the site to generate the master plan.',
  'Cargá el terreno primero.': 'Enter the site first.',
  'No hay bebederos que conectar.': 'There are no troughs to connect.',
  'No se pudieron trazar los caminos (relieve insuficiente).':
    'The roads could not be laid out (not enough terrain data).',
  '{caminos} camino(s) por lomas · {km} km en total{cruces}. Se guardaron en Caminos.':
    '{caminos} road(s) along ridges · {km} km in total{cruces}. Saved in Roads.',
  ' · {cuantos} cruce(s) marcados': ' · {cuantos} crossing(s) marked',
  'Nombre de la nueva carpeta:': 'Name of the new folder:',
  'Ej: Propuesta casa…': 'E.g. House proposal…',
  'Falta la dirección del viento: calculá el clima (pestaña Clima) o elegí en el panel el rumbo del que entra.':
    'The wind direction is missing: calculate the climate (Climate tab) or choose in the panel the bearing it comes from.',

  // ── El candado de las features pagas ────────────────────────────────────────
  'Desbloqueá con {plan}': 'Unlock with {plan}',
  'Tu plan actual es {plan}.': 'Your current plan is {plan}.',
  '{beneficio}\n\nEsta descarga está incluida en el plan {necesario}. Tu plan actual es {actual}.\n\n¿Querés ver los planes?':
    '{beneficio}\n\nThis download is included in the {necesario} plan. Your current plan is {actual}.\n\nWould you like to see the plans?',
  'Rumbos y replanteo de mojones, con precisión de campo profesional.':
    'Bearings and marker stake-out, with professional field precision.',
  'Pendientes, orientaciones, curvas de nivel y relieve de tu predio.':
    'Slopes, orientations, contour lines and terrain of your site.',
  'La topografía de un predio de cualquier tamaño, sin el tope de la muestra.':
    'The topography of a site of any size, without the sample\'s cap.',
  'Lluvia, temperatura, heladas y extremos climáticos del lugar.':
    'Rainfall, temperature, frosts and climate extremes of the place.',
  'El bioma, los saberes locales y análogos climáticos de tu territorio.':
    'The biome, the local knowledge and the climate analogues of your area.',
  'Biodiversidad observada alrededor y el contexto vivo del predio.':
    'Biodiversity observed nearby and the living context of the site.',
  'Perfil del suelo, agua útil y grupo hidrológico.':
    'Soil profile, available water and hydrologic group.',
  'La cobertura del suelo (bosque, pastura, construido) desde satélite.':
    'Land cover (forest, pasture, built-up) from satellite.',
  'Cómo escurre el agua, dónde se capta, se infiltra y se retiene.':
    'How water runs off, and where it is harvested, infiltrated and held.',
  'Trayectoria solar, sombras y radiación sobre el terreno.':
    'Sun path, shade and radiation over the land.',
  'El mapa de sombras del relieve a cualquier hora y fecha.':
    'The terrain shade map at any time and date.',
  'Qué se ve y qué no desde cualquier punto del predio.':
    'What can and cannot be seen from any point on the site.',
  'Receptividad ganadera y potencial productivo del predio.':
    'Carrying capacity and productive potential of the site.',
  'Qué parte del terreno sirve para qué, según su análisis.':
    'Which part of the land suits what, according to its analysis.',
  'El potencial de captura de carbono de tu diseño.':
    'The carbon capture potential of your design.',
  'Diseñá la captación de agua de lluvia de techos y superficies.':
    'Design rainwater harvesting from roofs and other surfaces.',
  'Zonificá el predio por usos e intensidad de manejo.':
    'Zone the site by use and intensity of management.',
  'Marcá sectores según sol, viento y agua.': 'Mark sectors by sun, wind and water.',
  'Ubicá aguadas y bebederos con su radio de cobertura.':
    'Place watering points and troughs with their radius of coverage.',
  'Trazá caminos con su perfil de elevación.': 'Lay out roads with their elevation profile.',
  'Dimensioná la red de agua por tubería (presión y caudal).':
    'Size the piped water network (pressure and flow rate).',
  'Delimitá cuencas de aporte y dimensioná represas.':
    'Delineate contributing catchments and size dams.',
  'Diseñá el pastoreo rotativo (PRV) con potreros y rotación.':
    'Design rotational grazing (Voisin) with paddocks and rotation.',
  'Calculá el riego por sector (necesidad, caudal y turno).':
    'Calculate irrigation by sector (demand, flow rate and interval).',
  'El diseño Keyline de líneas maestras según Yeomans.':
    'The Keyline design of guide lines after Yeomans.',
  'La economía del proyecto: costos, ingresos y retorno.':
    'The project\'s economics: costs, income and return.',
  'Recomendaciones de diseño generadas del análisis del terreno.':
    'Design recommendations generated from the site analysis.',
  'Descargá el informe completo en PDF para imprimirlo o mandarlo.':
    'Download the full report as a PDF to print or send.',
  'Descargá el informe sin la marca de agua de acequia.':
    'Download the report without the acequia watermark.',
  'El informe con tu propia marca, logo y matrícula.':
    'The report with your own brand, logo and licence number.',
  'Exportá el plano en PNG, con rótulo, leyenda, norte y escala.':
    'Export the plan as PNG, with title block, legend, north and scale.',
  'Exportá tu predio a GeoJSON, KML y GPX.': 'Export your site to GeoJSON, KML and GPX.',
  'Exportá a DXF/CAD por capas para tu estudio.': 'Export to DXF/CAD by layers for your studio.',
  'Hasta 5 cuentas para tu equipo, cada una con sus proyectos.':
    'Up to 5 accounts for your team, each with its own projects.',

  // ── 2c · El panel de capas ──────────────────────────────────────────────────
  'Cerrar capas': 'Close layers',
  'Escala de permanencia (bitácora de diseño)': 'Scale of Permanence (design log)',
  'Tus capas': 'Your layers',
  'Terreno': 'Land',
  'Polígono del predio': 'Site polygon',
  'Análisis del mapa': 'Map analysis',
  'Aislar': 'Isolate',
  'Aislado': 'Isolated',
  'Aislar: ver sólo el análisis (esconde tus carpetas)':
    'Isolate: see only the analysis (hides your folders)',
  'Mostrar todo de nuevo': 'Show everything again',
  'Aislar: ver sólo esta carpeta': 'Isolate: see only this folder',
  'Mostrar todas las carpetas': 'Show all folders',
  'Arrastrá un análisis (escorrentías, erosión, swales…) a una de tus carpetas para archivarlo ahí.':
    'Drag an analysis (runoff, erosion, swales…) onto one of your folders to file it there.',
  'Hipsométrico global · altitud absoluta': 'Global hypsometric · absolute altitude',
  'Hipsométrico global · altitud absoluta ({min}–{max} m)':
    'Global hypsometric · absolute altitude ({min}–{max} m)',
  '↺ Recalcular rango desde vista actual': '↺ Recalculate range from current view',
  'Sin topografía calculada, el rango es 0–500 m. Acercate al terreno y recalculá, o calculá la topografía primero.':
    'With no topography calculated, the range is 0–500 m. Zoom in to the site and recalculate, or calculate the topography first.',
  'Elevación del predio ({min}–{max} m)': 'Site elevation ({min}–{max} m)',
  'Pendiente (0–{max} %)': 'Slope (0–{max} %)',
  'Intensidad:': 'Intensity:',
  'Paleta:': 'Palette:',
  'Recalcular en Topo →': 'Recalculate in Topo →',
  'Ir a Topo': 'Go to Topo',
  'El relieve (shader de altura, pendiente y curvas) se calcula desde la herramienta *Topo*.':
    'The terrain (height shader, slope and contour lines) is calculated from the *Topo* tool.',
  'Viridis': 'Viridis',
  'Clásica': 'Classic',
  'Semáforo': 'Traffic light',
  'Extrema': 'Extreme',
  'Violeta abajo, verdes al medio, amarillos arriba y rojo en los picos.':
    'Violet at the bottom, greens in the middle, yellows higher up and red on the peaks.',
  'Perceptualmente uniforme: se lee igual en escala de grises y con daltonismo.':
    'Perceptually uniform: it reads the same in greyscale and with colour blindness.',
  'La de los mapas de relieve: verde abajo, ocres al medio, marrón y cumbres claras.':
    'The one used in relief maps: green at the bottom, ochres in the middle, brown and pale summits.',
  'Verde llano, amarillo laborable, rojo empinado.':
    'Green is flat, yellow is workable, red is steep.',
  'Sigue después del rojo: morado y negro para lo que ya no se trabaja.':
    'It carries on past red: purple and black for what is no longer worked.',
  'Crema a marrón oscuro, como los manuales; ordena también por brillo.':
    'Cream to dark brown, as in the manuals; it also sorts by brightness.',
  'Plano Profesional': 'Professional plan',
  'Etiquetas de lindero': 'Boundary labels',
  'Cotas (dimensiones)': 'Dimensions',
  'Cotas automáticas (linderos)': 'Automatic dimensions (boundaries)',
  'Medidas de figuras': 'Shape measurements',
  'Curvas de nivel': 'Contour lines',
  'Curvas de nivel (calculando…)': 'Contour lines (calculating…)',
  'Curvas de nivel (cada {metros} m)': 'Contour lines (every {metros} m)',
  'Cada:': 'Every:',
  'Auto': 'Auto',
  'Otro:': 'Other:',
  'Normal:': 'Intermediate:',
  'Maestra:': 'Index:',
  'Color curvas normales': 'Intermediate contour colour',
  'Color curvas maestras (cada 5)': 'Index contour colour (every 5)',
  'Calculando las curvas de nivel': 'Calculating the contour lines',
  'Agregá al menos 3 mojones para ver curvas de nivel.':
    'Add at least 3 markers to see contour lines.',
  'Ese intervalo pide *{cuantas} curvas*. Se dibujan igual, pero el mapa puede tardar unos segundos y verse cargado.':
    'That interval asks for *{cuantas} contours*. They are drawn anyway, but the map may take a few seconds and look crowded.',
  'Fuente: *{fuente}*.': 'Source: *{fuente}*.',
  'Fuente: *{fuente}* (paso ≈ {paso}).': 'Source: *{fuente}* (step ≈ {paso}).',
  'Confiable hasta {piso}.': 'Reliable down to {piso}.',
  'Por debajo de {piso} estas curvas ya no describen el terreno.':
    'Below {piso} these contours no longer describe the land.',
  'Por debajo de {piso} estas curvas ya no describen el terreno: el relieve es {fuente}, muestreado cada ~{paso}, y a esta escala lo que se dibuja es la interpolación.':
    'Below {piso} these contours no longer describe the land: the terrain is {fuente}, sampled every ~{paso}, and at this scale what is drawn is the interpolation.',
  'Sirve para intuir la forma, *no para replantear*.':
    'Good for sensing the shape, *not for staking out*.',
  'Cargá un relevamiento propio desde *{menu} → {item}*.':
    'Load your own survey from *{menu} → {item}*.',
  'Estas curvas pueden estar corridas hasta {cuanto} en horizontal.':
    'These contours may be shifted by up to {cuanto} horizontally.',
  'En terreno plano estas curvas no tienen una posición definida.':
    'On flat land these contours have no defined position.',
  'El intervalo dice cada cuántos metros de altura se dibuja una curva; esto dice cuánto puede estar corrida de lugar. Son dos cosas distintas, y bajar el intervalo no mejora esto.':
    'The interval says how many metres of height separate one contour from the next; this says how far a contour may be out of place. They are two different things, and lowering the interval does not improve this one.',
  'La pendiente de esa cuenta es la media de las celdas del modelo, y es más grande que la «pendiente general» de Topografía: ésa mide el desnivel entre las dos puntas del predio, y las ondas del terreno se le cancelan.':
    'The slope in that calculation is the mean of the model\'s cells, and it is larger than the “overall slope” in Topography: that one measures the elevation difference between the two ends of the site, and the undulations of the land cancel out.',
  'Análisis Hídrico': 'Water analysis',
  'Escorrentías': 'Runoff',
  'Escorrentías de agua': 'Water runoff',
  'Erosión (RUSLE)': 'Erosion (RUSLE)',
  'Riesgo de erosión': 'Erosion risk',
  'Bajo': 'Low',
  'Moderado': 'Moderate',
  'Alto': 'High',
  'Severo': 'Severe',
  '{min}–{max} t/ha/año': '{min}–{max} t/ha/year',
  '{min}–{max} t/ha/año · {veces}× la tolerancia': '{min}–{max} t/ha/year · {veces}× the tolerance',
  'Pendiente × flujo acumulado (relativo al predio).':
    'Slope × accumulated flow (relative to the site).',
  'Pendiente × flujo acumulado (relativo al predio) × factor C de cobertura.':
    'Slope × accumulated flow (relative to the site) × cover factor C.',
  'La pérdida sale de la USLE completa (R·K·LS·C) con la lluvia anual y tu suelo; tolerancia de referencia {tolerancia} t/ha/año.':
    'The loss comes from the full USLE (R·K·LS·C) with the annual rainfall and your soil; reference tolerance {tolerancia} t/ha/year.',
  'Orientativo — señala dónde proteger el suelo con swales y cobertura.':
    'Indicative — it shows where to protect the soil with swales and cover.',
  'Zanjas de infiltración': 'Infiltration trenches',
  'Cortinas rompevientos': 'Windbreaks',
  'Franja + zona protegida': 'Strip + protected area',
  'Fajas sobre crestas': 'Strips along ridges',
  'Hileras de árboles': 'Tree rows',
  'Caminos conectores': 'Connecting roads',
  'Análisis del predio': 'Site analysis',
  'Arco solar': 'Sun path',
  'Arco Solar': 'Sun path',
  'Radio: {radio} m · Centro: {lat}°': 'Radius: {radio} m · Centre: {lat}°',
  'Casa / vivienda': 'House / dwelling',
  'Cabaña de alquiler': 'Rental cabin',
  'Galpón': 'Shed',
  'Garage / cochera': 'Garage / carport',
  'Quincho / fogón': 'Barbecue shelter / fire pit',
  'SUM / salón': 'Community hall / function room',
  'Gallinero': 'Henhouse',
  'Colmenas / apiario': 'Beehives / apiary',
  'Invernadero / vivero': 'Greenhouse / nursery',
  'Compostera': 'Compost bay',
  'Corrales / manga': 'Yards / cattle race',
  'Acopio de agua': 'Water storage',
  'Otro elemento': 'Other element',
  'Huerta intensiva': 'Intensive vegetable garden',
  'Pastoreo / ganadería': 'Grazing / livestock',
  'Cultivo extensivo': 'Broadacre crop',
  'Monte frutal': 'Orchard',
  'Línea {n}': 'Line {n}',
  'Polígono {n}': 'Polygon {n}',
  'Círculo {n}': 'Circle {n}',
  'Curva {n}': 'Curve {n}',
  'Cota {n}': 'Dimension {n}',
  'Dibujo {n}': 'Drawing {n}',
  '{nombre} · {area} ha': '{nombre} · {area} ha',
  'Doble clic: centrar en el mapa · arrastrar: mover de carpeta':
    'Double click: centre on the map · drag: move to another folder',
  'Doble clic para renombrar': 'Double click to rename',
  'Mover a otra carpeta': 'Move to another folder',
  'Mover a otra carpeta o devolver al análisis': 'Move to another folder or return to the analysis',
  'Sacar de la carpeta (vuelve al análisis)': 'Take out of the folder (goes back to the analysis)',
  'Carpeta vacía · soltá una capa o un análisis acá':
    'Empty folder · drop a layer or an analysis here',
  'Mostrar': 'Show',
  'Ocultar': 'Hide',
  'Calculá esta capa primero': 'Calculate this layer first',
  '· análisis': '· analysis',
  '+ Nueva carpeta': '+ New folder',
  '+ Restaurar carpetas de la Escala': '+ Restore Scale folders',
  'Crea las 8 carpetas en orden de permanencia: Clima, Geografía, Agua, Accesos, Sistemas, Estructuras, Subdivisiones, Suelo':
    'Creates the 8 folders in order of permanence: Climate, Geography, Water, Access, Systems, Structures, Subdivisions, Soil',
  'Mostrar grupo': 'Show group',
  'Ocultar grupo': 'Hide group',
  'Mostrar capa': 'Show layer',
  'Ocultar capa': 'Hide layer',
  'Capa activa (los nuevos dibujos van acá)': 'Active layer (new drawings go here)',
  'Hacer capa activa': 'Make layer active',
  'Color de la capa (recolorea sus dibujos)': 'Layer colour (recolours its drawings)',
  'Arrastrar para reordenar': 'Drag to reorder',
  'Subir capa': 'Move layer up',
  'Bajar capa': 'Move layer down',
  'Eliminar capa (los dibujos pasan a la capa principal)':
    'Delete layer (its drawings move to the main layer)',

  // ── 2c · La cautela y la salud del cálculo ──────────────────────────────────
  'por qué': 'why',
  'cerrar': 'close',
  'Salud del cálculo': 'Calculation health',
  'Confianza alta': 'High confidence',
  'Confianza media': 'Medium confidence',
  'Confianza baja': 'Low confidence',
  'sin observaciones': 'no observations',
  '1 observación': '1 observation',
  '{cuantas} observaciones': '{cuantas} observations',
  'Relieve': 'Terrain',
  '{fuente}: dato del predio': '{fuente}: site data',
  '{fuente}: sin cargar, se asumió un valor neutro':
    '{fuente}: not loaded, a neutral value was assumed',

  // ── 2c · Lo que la 2b había declarado y no estaba ───────────────────────────
  'El camino necesita al menos 2 puntos (inicio y destino).':
    'The road needs at least 2 points (start and destination).',
  'No se pudo trazar por crestas (relieve insuficiente o sin datos).':
    'It could not be laid out along ridges (not enough terrain, or no data).',
  ' · sin cruces de vertiente': ' · no drainage line crossings',
  ' · 1 cruce de vertiente: {tipos} (marcado con pin)':
    ' · 1 drainage line crossing: {tipos} (marked with a pin)',
  ' · {cuantos} cruces de vertiente: {tipos} (marcados con pin)':
    ' · {cuantos} drainage line crossings: {tipos} (marked with pins)',
  'DXF descargado': 'DXF downloaded',
  'GeoJSON descargado': 'GeoJSON downloaded',
  'KML descargado': 'KML downloaded',
  'GPX descargado': 'GPX downloaded',
  'GeoTIFF de elevación descargado': 'Elevation GeoTIFF downloaded',
  'MDE descargado': 'DEM downloaded',
  'Todavía no usaste ninguna herramienta.': 'You have not used any tool yet.',
  'Terminá el trazo (Enter) o cancelalo (Esc) antes de repetir la herramienta.':
    'Finish the line (Enter) or cancel it (Esc) before repeating the tool.',
  'Todo el predio': 'The whole site',
  'Mapa del terreno': 'Site map',
  'Solsticio de verano (21 dic)': 'Summer solstice (21 Dec)',
  'Equinoccios (21 mar / 23 sep)': 'Equinoxes (21 Mar / 23 Sep)',
  'Solsticio de invierno (21 jun)': 'Winter solstice (21 Jun)',
  'Caminos y accesos': 'Roads and access',
  'Cargando mapa…': 'Loading map…',
  'Cargando el contexto del predio…': 'Loading the site context…',
  'Arrastrá para cambiar el ancho': 'Drag to change the width',
  'Puntos de referencia': 'Reference points',
  'Cota del punto': 'Point elevation',
  'Tenés trabajo sin guardar de una sesión anterior':
    'You have unsaved work from an earlier session',
  'Borrador sin guardar': 'Unsaved draft',
  'Seleccioná un dibujo en el mapa para rotar, escalar, desfasar y más.':
    'Select a drawing on the map to rotate, scale, offset and more.',
  'Copiar / Matriz': 'Copy / Array',

  // ── 2d-4 · Lo que el guardia no podía ver ───────────────────────────────────
  'Trabajo sin guardar del {fecha}': 'Unsaved work from {fecha}',
  'Restaurar': 'Restore',
  'Trazado por crestas: {largo} · pend. media {media}% (máx {maxima}%) · {cresta}% por cresta{cruces}':
    'Laid out along ridges: {largo} · mean slope {media}% (max {maxima}%) · {cresta}% on ridge{cruces}',
  'Predio': 'Site',
  'Hipsométrico global ({min}–{max} m)': 'Global hypsometric ({min}–{max} m)',
  'ETP {mes}: {mm} mm': 'PET {mes}: {mm} mm',
  'Orden': 'Order',
  '← Atrás': '← Back',
  'Adelante →': 'Forward →',
  'Capa': 'Layer',
  'Dibujo': 'Drawing',
  'Elemento': 'Element',
  'Transformar': 'Transform',
  'Redond.': 'Fillet',
  'Espejo': 'Water surface',
  'Espejar': 'Mirror',
  'Rectangular': 'Rectangular',
  'Notas': 'Notes',
  'Coordenadas': 'Coordinates',
  'Sugerencias': 'Suggestions',
  'Embalse': 'Storage',
  'Año': 'Year',

  // ── 2d-17 · La red de servicios ─────────────────────────────────────────────
  'Agua': 'Water',

  // ── 2d-38c · el master plan por etapas ──────────────────────────────────────
  'Geografía': 'Geography',
  'Accesos': 'Access',
  'Sistemas': 'Systems',
  'Estructuras': 'Structures',
  'Subdivisiones': 'Subdivisions',

  // ── Lo que la app pone en el plano ──────────────────────────────────────────
  'Swale {n} ({cota} m · {volumen} m³)': 'Swale {n} ({cota} m · {volumen} m³)',
  'Cortafuego {n} ({largo} m)': 'Firebreak {n} ({largo} m)',
  'Cortina rompevientos ({ancho}×{alto} m · {protegidos} m protegidos)':
    'Windbreak ({ancho}×{alto} m · {protegidos} m protected)',
  'Hilera silvopastoril {n} ({arboles} árb.)': 'Silvopasture row {n} ({arboles} trees)',
  'Cuenca (editable)': 'Catchment (editable)',
  'Punto de interés': 'Point of interest',
  'Camino': 'Road',
  'Cruce de vertiente ({tipo}) sobre el camino "{camino}"':
    'Drainage line crossing ({tipo}) on the road "{camino}"',
  'Espejo de agua': 'Water body',
  'Error desconocido.': 'Unknown error.',
  'Keyline — guías': 'Keyline — guide lines',
  'Keyline {cota} m (principal)': 'Keyline {cota} m (main)',
  'Línea clave (maestra)': 'Keyline (master)',
  'Camellón — línea guía ({grado} %)': 'Broadbed — guide line ({grado}%)',
  'Camellón — desagüe de parcela': 'Broadbed — field drain',
  'Camellón — cauce empastado de salida': 'Broadbed — grassed outlet waterway',
  'Zona: {nombre}': 'Zone: {nombre}',
  'Sector: {nombre}': 'Sector: {nombre}',
  'Represa sugerida #{n} (ef. {eficiencia}:1)': 'Suggested dam #{n} (eff. {eficiencia}:1)',
  'Muro sugerido — {ancho} m de ancho por {alto} m de alto, {volumen} m³ de terraplén.':
    'Suggested dam wall — {ancho} m wide by {alto} m high, {volumen} m³ of fill.',
  'Embalsaría {agua} sobre un espejo de ~{area} ha.':
    'It would hold {agua} with a water surface of ~{area} ha.',
  'Represa {n} (ef. {eficiencia}:1)': 'Dam {n} (eff. {eficiencia}:1)',
  'Sitio sugerido — agua {agua}, muro {muro} m³':
    'Suggested site — water {agua}, dam wall {muro} m³',
  'Vivienda {n} ({puntaje}%)': 'House {n} ({puntaje}%)',
  'Acceso bebedero {n}': 'Trough access {n}',
  'Cruce de vertiente ({tipo}) — acceso bebedero {n}':
    'Drainage line crossing ({tipo}) — trough access {n}',
  'Borrador': 'Draft',
  'Presupuesto': 'Budget',
  'Verde = superficie visible desde el punto (línea de visión sobre el MDE{fuente}). No considera vegetación ni construcciones. Útil para miradores, torres de agua, cámaras y privacidad.':
    'Green = area visible from the point (line of sight over the DEM{fuente}). It does not take vegetation or buildings into account. Useful for viewpoints, water towers, cameras and privacy.',
  'no cierra nada': 'closes nothing',
  'muy chico para medirlo': 'too small to measure',
  'Calculá': 'Calculate',
  'No se pudo consultar SoilGrids.': 'SoilGrids could not be queried.',
  'L/día': 'L/day',

  // ── La puerta publica: el prediagnostico ────────────────────────────────────
  'Prediagnóstico hídrico, gratis y sin cuenta':
    'Preliminary water diagnosis, free and with no account',
  'Con un punto y la superficie, acequia devuelve cuánto llueve en ese lugar, en qué parte del año, cuánta agua falta, cuánta se podría juntar y en qué ecorregión está el predio, con las fuentes a la vista.':
    'From one point and the area, acequia returns how much it rains in that place, at what time of year, how much water is missing, how much could be harvested and which ecoregion the site is in, with the sources in plain view.',
  'Gratis y sin cuenta': 'Free and with no account',
  '¿Cuánta agua tiene tu campo?': 'How much water does your land have?',
  'Poné dónde está el predio y cuántas hectáreas tiene. acequia te devuelve cuánto llueve ahí, en qué parte del año cae, cuánta agua falta, cuánta se podría juntar y en qué ecorregión estás parado —con la fuente de cada número y con lo que cada número no sabe—.':
    'Enter where the site is and how many hectares it has. acequia tells you how much it rains there, at what time of year it falls, how much water is missing, how much could be harvested and which ecoregion you are standing in —with the source of every number and with what every number does not know—.',
  '*Es un prediagnóstico de un punto, no el análisis del predio.* Alcanza para saber con qué agua se cuenta y si vale la pena seguir; no alcanza para dimensionar una obra. Funciona hasta {ha} ha: más arriba de eso un punto solo ya no describe al campo.':
    '*This is a preliminary diagnosis of one point, not the site analysis.* It is enough to know what water you can count on and whether it is worth going on; it is not enough to size any works. It works up to {ha} ha: above that, a single point no longer describes the land.',
  'No se pudo buscar el lugar. Probá de nuevo o escribí las coordenadas.':
    'The place could not be searched. Try again or type the coordinates.',
  'El servidor respondió {codigo}.': 'The server answered {codigo}.',
  'No se pudo calcular el prediagnóstico. Reintentá en unos segundos.':
    'The preliminary diagnosis could not be calculated. Try again in a few seconds.',
  'Elegí un lugar de la lista o escribí la latitud y la longitud, por ejemplo -31,42 y -64,18.':
    'Choose a place from the list or type the latitude and longitude, for example -31.42 and -64.18.',
  'Escribí la superficie en hectáreas.': 'Type the area in hectares.',
  'Dónde está el predio': 'Where the site is',
  'Localidad, paraje o departamento': 'Town, locality or district',
  'Buscar': 'Search',
  'Superficie (ha)': 'Area (ha)',
  'Ver el agua de este lugar': 'See the water of this place',
  'Pidiendo la climatología del punto. La primera consulta de un lugar nuevo puede tardar hasta medio minuto.':
    'Requesting the climatology of the point. The first query for a new place can take up to half a minute.',
  'El agua que cae': 'The water that falls',
  'Lluvia del año': 'Annual rainfall',
  'Lo que la atmósfera pide': 'What the atmosphere demands',
  'Clima, por aridez': 'Climate, by aridity',
  'Del año': 'Over the year',
  'El mes más seco es {seco} y el más húmedo {humedo}.':
    'The driest month is {seco} and the wettest is {humedo}.',
  'El agua que falta': 'The water that is missing',
  'Déficit del año': 'Annual deficit',
  'Excedente del año': 'Annual surplus',
  'Meses con déficit': 'Months with a deficit',
  '{meses} de 12': '{meses} of 12',
  'Balance mensual de Thornthwaite-Mather, iterado hasta que el año cierra, con una capacidad de agua útil supuesta de {awc} mm.':
    'Thornthwaite-Mather monthly balance, iterated until the year closes, with an assumed available water capacity of {awc} mm.',
  'El agua que se podría juntar': 'The water that could be harvested',
  '{min} a {max} m³ por año': '{min} to {max} m³ per year',
  'Con un coeficiente de escurrimiento de {min} a {max} sobre {superficie} ha.':
    'With a runoff coefficient of {min} to {max} over {superficie} ha.',
  'Dónde está parado': 'Where it stands',
  'Acá ya se hizo antes': 'This has already been done here',
  'Lo que hay que saber de estos números': 'What you need to know about these numbers',
  'De dónde salen': 'Where they come from',
  'Y esto es sólo el punto': 'And this is only the point',
  'Dibujando el predio, acequia calcula por dónde corre el agua: la cuenca que aporta a cada punto, cuánto escurre, dónde da el nivel para una represa y cuánta tierra hay que mover, las líneas clave con los criterios de Yeomans, el riego desde la evapotranspiración, el suelo con datos y el master plan por etapas. Eso ya necesita una cuenta, y la primera es gratis.':
    'Once you draw the site, acequia works out where the water runs: the catchment that contributes to each point, how much runs off, where the levels allow a dam and how much earth has to be moved, the keylines by Yeomans\' criteria, irrigation from evapotranspiration, the soil with data and the master plan by stages. That does need an account, and the first one is free.',
  'Dibujar el predio': 'Draw the site',
  'Cómo se lee un predio': 'How to read a piece of land',

  // ── El asistente del agua ───────────────────────────────────────────────────
  'No se pudo responder.': 'No answer could be given.',
  'Se cortó la conexión. Probá de nuevo.': 'The connection was cut. Try again.',
  'Preguntar sobre este predio': 'Ask about this site',
  'Asistente del agua': 'Water assistant',
  'Cerrar': 'Close',
  'Preguntá sobre el análisis de este predio: qué significa un número, de dónde sale, qué conviene correr después.':
    'Ask about the analysis of this site: what a number means, where it comes from, what is worth running next.',
  'Leyó: {leidos} · le faltó: {faltaron}': 'It read: {leidos} · it lacked: {faltaron}',
  'Leyó: {leidos}': 'It read: {leidos}',
  'Leyendo el análisis…': 'Reading the analysis…',
  '¿Por qué el déficit es tan alto en enero?': 'Why is the deficit so high in January?',
  'Preguntar': 'Ask',
  'Lee lo que acequia ya calculó para este predio y cita el módulo de cada número. No calcula, no estima y no dimensiona obra.':
    'It reads what acequia already calculated for this site and cites the module behind every number. It does not calculate, estimate or size any works.',

  // ── Los asientos de Estudio ─────────────────────────────────────────────────
  'No se pudo invitar.': 'The invitation could not be sent.',
  'No se pudo invitar. Revisá la conexión.':
    'The invitation could not be sent. Check your connection.',
  'No se pudo devolver el asiento.': 'The seat could not be released.',
  'No se pudo devolver el asiento. Revisá la conexión.':
    'The seat could not be released. Check your connection.',
  'Asientos': 'Seats',
  'Tu Estudio incluye cinco cuentas': 'Your Estudio plan includes five accounts',
  'La tuya y {invitadas} más. Cada una es una cuenta independiente: tiene sus propios proyectos, con el mismo tope que la tuya, y no ve los de nadie. No son {todas} personas trabajando sobre el mismo predio.':
    'Yours and {invitadas} more. Each one is an independent account: it has its own projects, with the same cap as yours, and does not see anyone else\'s. They are not {todas} people working on the same site.',
  'Todavía no invitaste a nadie.': 'You have not invited anyone yet.',
  'Invitado el {fecha}': 'Invited on {fecha}',
  'Vuelve a su propio plan. Sus proyectos no se borran.':
    'They go back to their own plan. Their projects are not deleted.',
  'Confirmar': 'Confirm',
  'Devolver el asiento': 'Release the seat',
  'Te queda un asiento libre.': 'You have one free seat left.',
  'Te quedan {libres} asientos libres.': 'You have {libres} free seats left.',
  'mail de la cuenta': 'account email',
  'quién es (opcional)': 'who it is (optional)',
  'Invitando…': 'Inviting…',
  'Invitar': 'Invite',
  'Usaste los {asientos} asientos. Devolvé uno para invitar a otra persona.':
    'You have used all {asientos} seats. Release one to invite someone else.',
  'El asiento queda anotado apenas invitás, y vale desde que esa persona se registra con ese mail. Mientras acequia esté en acceso restringido, cada cuenta nueva se habilita a mano: avisanos y la damos de alta.':
    'The seat is recorded as soon as you invite, and it counts from the moment that person signs up with that email. While acequia is in restricted access, every new account is enabled by hand: tell us and we will set it up.',
  '*Tu plan viene de un asiento de Estudio.* Lo recibiste el {fecha}. Tus proyectos son tuyos y nadie más los ve; el plan vale mientras el Estudio que te invitó siga vigente, y quien lo administra puede devolver el asiento. Si eso pasa, tu cuenta vuelve al plan que tengas propio y no se borra ningún proyecto.':
    '*Your plan comes from an Estudio seat.* You received it on {fecha}. Your projects are yours and nobody else sees them; the plan holds while the Estudio that invited you is active, and whoever manages it can release the seat. If that happens, your account goes back to whatever plan you have of your own and no project is deleted.',

  // ── El pago ─────────────────────────────────────────────────────────────────
  '/año': '/year',
  '/mes': '/month',
  'No pudimos iniciar el pago.': 'We could not start the payment.',
  'acequia · Suscripción': 'acequia · Subscription',
  'Plan {nombre}': '{nombre} plan',
  'Facturación anual (2 meses gratis)': 'Yearly billing (2 months free)',
  'Facturación mensual': 'Monthly billing',
  'o AR$ {ars}/año desde Argentina': 'or AR$ {ars}/year from Argentina',
  'o AR$ {ars}/mes desde Argentina': 'or AR$ {ars}/month from Argentina',
  'Incluye {cuentas} cuentas: la tuya y {invitadas} más, que invitás desde tu cuenta. Cada una tiene sus propios proyectos y no ve los de las demás.':
    'Includes {cuentas} accounts: yours and {invitadas} more, which you invite from your account. Each one has its own projects and does not see the others\'.',
  '*Hoy: USD 0.* Acceso completo por {dias} días. Primer cobro previsto: {fecha}, salvo cancelación previa.':
    '*Today: USD 0.* Full access for {dias} days. First charge expected: {fecha}, unless you cancel before.',
  'El primer cobro es hoy y la renovación es automática.':
    'The first charge is today and renewal is automatic.',
  'La prueba sin cargo es del plan {plan}, que ya trae todo el análisis y todo el diseño; desde ahí podés pasar a este plan cuando quieras.':
    'The free trial belongs to the {plan} plan, which already has all the analysis and all the design; from there you can move to this plan whenever you want.',
  'Elegí cómo pagar:': 'Choose how to pay:',
  'Los cobros están cerrados por ahora. Escribinos y te damos de alta a mano.':
    'Payments are closed for now. Write to us and we will set you up by hand.',
  'Mercado Pago · Argentina (AR$)': 'Mercado Pago · Argentina (AR$)',
  'PayPal · Internacional (USD)': 'PayPal · International (USD)',
  'La renovación es automática. Podés cancelar antes del primer cobro o más adelante; tu cuenta vuelve a Semilla y conservás tus proyectos.':
    'Renewal is automatic. You can cancel before the first charge or later on; your account goes back to Semilla and you keep your projects.',
  'Al suscribirte aceptás los *Términos de Servicio* y la *Política de Privacidad*.':
    'By subscribing you accept the *Terms of Service* and the *Privacy Policy*.',
  'Tenés diez días corridos para arrepentirte y que te devolvamos el importe: *botón de arrepentimiento*.':
    'You have ten calendar days to change your mind and get your money back: *right of withdrawal*.',
  '¿Tenés un código de invitación?': 'Do you have an invitation code?',

  // ── La escala de permanencia ────────────────────────────────────────────────
  'Escala de permanencia': 'Scale of Permanence',
  'Los 8 factores de Yeomans para diseñar el predio, de lo más permanente a lo más cambiable. Marcá lo que ya analizaste o decidiste y anotá la decisión. Se guarda con el proyecto.':
    'Yeomans\' 8 factors for designing the site, from the most permanent to the most changeable. Tick what you have already analysed or decided and write down the decision. It is saved with the project.',
  'Nota / decisión…': 'Note / decision…',
  '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% medio':
    '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% mean',
  'Cerrar perfil': 'Close profile',
  '{pend}% local': '{pend}% local',

  // ── Lo que contestan las rutas ──────────────────────────────────────────────
  'Necesitás iniciar sesión.': 'You need to sign in.',
  'Esta función está incluida en el plan {plan}.': 'This feature is included in the {plan} plan.',
  'Demasiadas solicitudes. Probá de nuevo en un momento.':
    'Too many requests. Try again in a moment.',
  'Tu sesión venció. Volvé a ingresar.': 'Your session has expired. Sign in again.',
  'Los asientos los incluye el plan Estudio.': 'Seats come with the Estudio plan.',
  'Solicitud inválida.': 'Invalid request.',
  'Escribí un mail válido, con arroba y dominio.':
    'Type a valid email, with an at sign and a domain.',
  'Falta el asiento.': 'The seat is missing.',
  'El asistente todavía no está disponible.': 'The assistant is not available yet.',
  'Esperá unos segundos antes de la próxima pregunta.':
    'Wait a few seconds before the next question.',
  'JSON inválido.': 'Invalid JSON.',
  'Escribí una pregunta.': 'Type a question.',
  'La pregunta no puede pasar de {tope} caracteres.':
    'The question cannot be longer than {tope} characters.',
  'Falta el análisis del proyecto.': 'The project analysis is missing.',
  'No se pudo responder ahora. Probá de nuevo; si sigue pasando, avisanos con el código {codigo}.':
    'No answer could be given right now. Try again; if it keeps happening, let us know with the code {codigo}.',
  'El asistente no devolvió una respuesta.': 'The assistant did not return an answer.',
  'Faltan lat/lng.': 'lat/lng are missing.',
  'Coordenadas fuera de rango.': 'Coordinates out of range.',
  'Iniciá sesión.': 'Sign in.',
  'Demasiados intentos. Esperá un momento y probá de nuevo.':
    'Too many attempts. Wait a moment and try again.',
  'Ingresá un código.': 'Enter a code.',
  'No pudimos validar el código.': 'We could not validate the code.',
  'Falta arranque, el día de rebrote en formato MM-DD.':
    'arranque is missing: the regrowth day in MM-DD format.',
  'El 29 de febrero no existe en tres de cada cuatro años: elegí otro día de arranque.':
    '29 February does not exist in three out of every four years: choose another start day.',
  'Falta dias, el largo de la temporada, entre 1 y 365.':
    'dias is missing: the length of the season, between 1 and 365.',
  'Falta aw: el agua útil de las tres capas de 30 cm en mm, separadas por coma.':
    'aw is missing: the available water of the three 30 cm layers in mm, separated by commas.',
  'cn tiene que estar entre 0 y 100 sin incluirlos: en 0 la retención es infinita y en 100 escurre toda la lluvia.':
    'cn must be between 0 and 100, both excluded: at 0 retention is infinite and at 100 all the rain runs off.',
  'lat/lng no son números.': 'lat/lng are not numbers.',
  'Open-Meteo no disponible, reintentá en unos segundos.':
    'Open-Meteo is not available, try again in a few seconds.',
  'Open-Meteo respondió con error {codigo}.': 'Open-Meteo answered with error {codigo}.',
  'Respuesta inválida de Open-Meteo.': 'Invalid response from Open-Meteo.',
  'Open-Meteo no devolvió serie para este punto.': 'Open-Meteo returned no series for this point.',
  'La serie de este punto trae {dias} días incompletos y la cadena es continua, así que un hueco se arrastra a las temporadas siguientes. No se puede calcular el índice acá.':
    'The series for this point has {dias} incomplete days and the chain is continuous, so a gap carries over into the following seasons. The index cannot be calculated here.',
  'La ventana de temporada pedida no es válida.': 'The season window requested is not valid.',
  'El balance no corrió con estas entradas: revisá el agua útil y la ventana.':
    'The balance did not run with these inputs: check the available water and the window.',
  'Open-Meteo no devolvió serie diaria para este punto.':
    'Open-Meteo returned no daily series for this point.',
  'Serie insuficiente para calcular extremos.': 'The series is too short to calculate extremes.',
  'Faltan desde/hasta, en formato YYYY-MM-DD.': 'desde/hasta are missing, in YYYY-MM-DD format.',
  'Las fechas van en formato YYYY-MM-DD.': 'Dates go in YYYY-MM-DD format.',
  'Alguna de las dos fechas no existe.': 'One of the two dates does not exist.',
  'La fecha de inicio tiene que ser anterior o igual a la de fin.':
    'The start date must be earlier than or equal to the end date.',
  'La ventana pedida son {dias} días y el tope es {tope}. Se pide una temporada de crecimiento y su calentamiento, no la serie entera.':
    'The window requested is {dias} days and the cap is {tope}. Request one growing season and its warm-up, not the whole series.',
  'El archivo de ERA5 arranca el {dia}.': 'The ERA5 archive starts on {dia}.',
  'Open-Meteo no devolvió serie para esta ventana.':
    'Open-Meteo returned no series for this window.',
  'Daymet no disponible.': 'Daymet is not available.',
  'Daymet respondió {codigo}.': 'Daymet answered {codigo}.',
  'Daymet cambió el formato de la tabla.': 'Daymet changed the format of its table.',
  'NASA POWER no disponible, reintentá en unos segundos.':
    'NASA POWER is not available, try again in a few seconds.',
  'NASA POWER respondió con error {codigo}.': 'NASA POWER answered with error {codigo}.',
  'Se necesitan al menos 3 mojones.': 'At least 3 markers are needed.',
  'Planetary Computer respondió {codigo}.': 'Planetary Computer answered {codigo}.',
  'No se pudo consultar la cobertura (Planetary Computer no disponible).':
    'Land cover could not be queried (Planetary Computer is not available).',
  'Sin datos de cobertura para esta ubicación.': 'No land cover data for this location.',
  'No se pudo calcular la cobertura ({codigo}).': 'Land cover could not be calculated ({codigo}).',
  'El cálculo de cobertura tardó demasiado, reintentá.':
    'The land cover calculation took too long, try again.',
  'Respuesta de cobertura sin datos.': 'Land cover response with no data.',
  'Ese idioma no está disponible.': 'That language is not available.',
  'No pudimos guardar el idioma. Probá nuevamente.': 'We could not save the language. Try again.',
  'Ingresá un nombre de entre 2 y 120 caracteres.': 'Enter a name of between 2 and 120 characters.',
  'No pudimos guardar el nombre. Probá nuevamente.': 'We could not save the name. Try again.',
  'Faltan los puntos.': 'The points are missing.',
  'Un pedido no puede pasar de 500 puntos.': 'A request cannot have more than 500 points.',
  'No se pudo obtener el contexto (servicios no disponibles).':
    'The context could not be fetched (services not available).',
  'Demasiadas búsquedas seguidas. Esperá unos segundos.':
    'Too many searches in a row. Wait a few seconds.',
  'Servicio de búsqueda no disponible.': 'The search service is not available.',
  'No se pudo buscar la localidad.': 'The town could not be searched.',
  'Macrostrat respondió {codigo}.': 'Macrostrat answered {codigo}.',
  'No se pudo consultar la geología (Macrostrat no disponible).':
    'The geology could not be queried (Macrostrat is not available).',
  'Ningún mapa geológico cubre ese punto.': 'No geological map covers that point.',
  'CHIRPS sólo cubre entre {tope}°S y {tope}°N.':
    'CHIRPS only covers between {tope}°S and {tope}°N.',
  'ClimateSERV no responde.': 'ClimateSERV is not responding.',
  'ClimateSERV rechazó el pedido.': 'ClimateSERV rejected the request.',
  'CHIRPS no tiene datos para este punto.': 'CHIRPS has no data for this point.',
  'Falta la superficie en hectáreas.': 'The area in hectares is missing.',
  'La superficie tiene que estar entre {min} y {max} ha. Abajo del piso el resultado es ruido; arriba del techo un punto solo ya no describe al predio.':
    'The area must be between {min} and {max} ha. Below the minimum the result is noise; above the maximum a single point no longer describes the site.',
  'El servidor de clima (NASA POWER) no respondió. Reintentá en unos segundos.':
    'The climate server (NASA POWER) did not respond. Try again in a few seconds.',
  'El servidor de clima respondió {codigo}. Reintentá en unos segundos.':
    'The climate server answered {codigo}. Try again in a few seconds.',
  'El servidor de clima devolvió una respuesta que no se pudo leer.':
    'The climate server returned a response that could not be read.',
  'El servidor de clima no devolvió los parámetros esperados.':
    'The climate server did not return the expected parameters.',
  'No se pudo calcular el prediagnóstico con esos datos.':
    'The preliminary diagnosis could not be calculated with those data.',
  'Esta ecorregión todavía no tiene ficha propia en el catálogo, así que lo que se muestra es el bioma global, que es más grueso.':
    'This ecoregion has no record of its own in the catalogue yet, so what is shown is the global biome, which is coarser.',
  'No se pudo determinar la ecorregión: {detalle}':
    'The ecoregion could not be determined: {detalle}',
  'El pronóstico todavía no está disponible.': 'The forecast is not available yet.',
  'lat/lng fuera de rango.': 'lat/lng out of range.',
  'Falta el proyecto.': 'The project is missing.',
  'No se encontró el proyecto.': 'The project was not found.',
  'La medición satelital todavía no está disponible.':
    'The satellite measurement is not available yet.',
  'SoilGrids rechazó la consulta ({codigo}).': 'SoilGrids rejected the query ({codigo}).',
  'No se pudo leer SoilGrids (ISRIC) ni desde los rásters ni desde la API de consulta. El dato del punto existe: volvé a tocar «Analizar suelo» en un minuto. Cuando entre queda guardado 30 días y no se vuelve a pedir.':
    'SoilGrids (ISRIC) could not be read, neither from the rasters nor from the query API. The data for this point exists: press “Analyse soil” again in a minute. Once it comes through it is kept for 30 days and is not requested again.',
  'Soil Data Access no disponible.': 'Soil Data Access is not available.',
  'Soil Data Access respondió {codigo}.': 'Soil Data Access answered {codigo}.',
  'Wayback respondió {codigo}.': 'Wayback answered {codigo}.',
  'No se pudo cargar el índice histórico (Wayback no disponible).':
    'The historical index could not be loaded (Wayback is not available).',

  // ── Cuando algo falla ───────────────────────────────────────────────────────
  'No hubo respuesta. Revisá la conexión y probá de nuevo.':
    'There was no response. Check your connection and try again.',
  'La consulta tardó demasiado. Probá de nuevo en unos segundos.':
    'The query took too long. Try again in a few seconds.',
  'El servicio de relieve no contestó. Probá de nuevo en unos minutos.':
    'The terrain service did not answer. Try again in a few minutes.',
  'Pasaron 30 segundos sin respuesta. Intentá de nuevo.':
    '30 seconds went by with no response. Try again.',
  'Sin datos de elevación válidos.': 'No valid elevation data.',
  'El servidor de clima (NASA POWER) tardó demasiado. Reintentá en unos segundos.':
    'The climate server (NASA POWER) took too long. Try again in a few seconds.',
  'El servicio de cobertura respondió {codigo}.': 'The land cover service answered {codigo}.',
  'No se obtuvieron píxeles de cobertura para el predio.':
    'No land cover pixels were obtained for the site.',
  'Marcá al menos 3 mojones para ubicar el predio.': 'Place at least 3 markers to locate the site.',
  'El servicio de contexto respondió {codigo}.': 'The context service answered {codigo}.',
  'El servicio de suelo no respondió ({codigo}). Probá de nuevo en un minuto.':
    'The soil service did not respond ({codigo}). Try again in a minute.',
  'El servicio histórico respondió {codigo}.': 'The historical service answered {codigo}.',
  'No se pudo leer el archivo KMZ.': 'The KMZ file could not be read.',
  'El KMZ no contiene un archivo .kml.': 'The KMZ does not contain a .kml file.',
  'Archivo .kml vacío.': 'Empty .kml file.',
  'El CSV no tiene datos.': 'The CSV has no data.',
  'El CSV necesita columnas «lat» y «lng» (o latitude/longitude). Columnas encontradas: {columnas}.':
    'The CSV needs “lat” and “lng” columns (or latitude/longitude). Columns found: {columnas}.',
  'No se encontraron coordenadas válidas en el CSV.': 'No valid coordinates were found in the CSV.',
  'No se encontraron coordenadas en el archivo.': 'No coordinates were found in the file.',
  'No hay sesión activa.': 'There is no active session.',
  'Tu plan incluye 1 proyecto activo. Eliminá alguno o pasá a un plan superior para crear más.':
    'Your plan includes 1 active project. Delete one or move to a higher plan to create more.',
  'Tu plan incluye {tope} proyectos activos. Eliminá alguno o pasá a un plan superior para crear más.':
    'Your plan includes {tope} active projects. Delete one or move to a higher plan to create more.',
  'Se necesitan al menos 2 puntos.': 'At least 2 points are needed.',
  'No se pudo construir la línea.': 'The line could not be built.',
  'No se pudieron generar puntos de muestra.': 'Sample points could not be generated.',
  'Polígono inválido.': 'Invalid polygon.',
  'Ninguna celda del grid cayó dentro del polígono.': 'No grid cell fell inside the polygon.',
  'No recibimos la URL de pago.': 'We did not receive the payment URL.',
  'Iniciá sesión para dar de baja la suscripción.': 'Sign in to cancel the subscription.',
  'El servicio de pronóstico no respondió, probá de nuevo en un rato.':
    'The forecast service did not respond, try again in a while.',
  'El servicio de pronóstico respondió con error {codigo}.':
    'The forecast service answered with error {codigo}.',
  'Respuesta inválida del servicio de pronóstico.': 'Invalid response from the forecast service.',
  'El servicio no devolvió pronóstico para este punto.':
    'The service returned no forecast for this point.',
  'El proyecto todavía no tiene un predio dibujado.': 'The project does not have a site drawn yet.',
  'El predio del proyecto no cierra un polígono.':
    'The project\'s site does not close into a polygon.',
  'La medición satelital no está configurada todavía.':
    'The satellite measurement is not configured yet.',
  'El servicio satelital no respondió, probá de nuevo en un rato.':
    'The satellite service did not respond, try again in a while.',
  'La medición satelital rechazó las credenciales.':
    'The satellite measurement rejected the credentials.',
  'Se agotó la cuota mensual de mediciones satelitales.':
    'The monthly quota of satellite measurements has run out.',
  'El servicio satelital respondió con error {codigo}.':
    'The satellite service answered with error {codigo}.',
  'Respuesta inválida del servicio satelital.': 'Invalid response from the satellite service.',
  'RESOLVE respondió {codigo}.': 'RESOLVE answered {codigo}.',
  'No se pudo consultar la ecorregión (RESOLVE no disponible).':
    'The ecoregion could not be queried (RESOLVE is not available).',
  'RESOLVE contestó con un error: {mensaje}.': 'RESOLVE answered with an error: {mensaje}.',
  'Sin ecorregión terrestre en ese punto.': 'No terrestrial ecoregion at that point.',
  'Ese mail ya tiene un asiento. Revisá la lista de abajo.':
    'That email already has a seat. Check the list below.',
  'Ese mail no parece válido. Revisalo y probá de nuevo.':
    'That email does not look valid. Check it and try again.',
  'Tu cuenta ya es una de las {cuentas}; los asientos son para las otras {asientos}.':
    'Your account is already one of the {cuentas}; the seats are for the other {asientos}.',
  'Estudio incluye {cuentas} cuentas (la tuya y {asientos} asientos). Revocá uno para invitar a otra persona.':
    'Estudio includes {cuentas} accounts (yours and {asientos} seats). Revoke one to invite someone else.',
  'No se pudo revocar.': 'It could not be revoked.',
  'Ese asiento no está vigente.': 'That seat is not active.',
  'Esta forma se coloca con un solo clic.': 'This shape is placed with a single click.',
  '{forma} necesita {minimo} puntos: todavía no marcaste ninguno.':
    '{forma} needs {minimo} points: you have not marked any yet.',
  '{forma} necesita {minimo} puntos: marcaste 1.': '{forma} needs {minimo} points: you marked 1.',
  '{forma} necesita {minimo} puntos: marcaste {puestos}.':
    '{forma} needs {minimo} points: you marked {puestos}.',
  'Una línea': 'A line',
  'Una curva': 'A curve',
  'Un polígono': 'A polygon',
  'Un círculo': 'A circle',
  'Una cota': 'A dimension',
  'Una flecha': 'An arrow',
  'No pudimos verificar tu sesión. Probá recargar la página; si sigue pasando, avisanos con el código {codigo}.':
    'We could not verify your session. Try reloading the page; if it keeps happening, let us know with the code {codigo}.',
  'La muestra gratis de topografía llega hasta {tope} ha y este predio tiene {predio} ha. Sin tope de tamaño está en el plan {plan}.':
    'The free topography sample goes up to {tope} ha and this site has {predio} ha. Without a size cap it comes with the {plan} plan.',
  'Unidad sin nombre en el mapa': 'Unnamed unit on the map',
  'Mapa no identificado': 'Unidentified map',
  'Sin cita en la fuente': 'No citation in the source',
  'Mercado Pago no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con PayPal o escribinos.':
    'Mercado Pago could not start this payment. Nothing was charged and your plan stays as it was. Try PayPal or write to us.',
  'PayPal no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con Mercado Pago o escribinos.':
    'PayPal could not start this payment. Nothing was charged and your plan stays as it was. Try Mercado Pago or write to us.',

  // ── Lo que el prediagnostico no sabe ────────────────────────────────────────
  'Es un rango porque el coeficiente de escurrimiento lo decide el suelo, y este prediagnóstico no lo mide: entre un suelo arenoso y uno arcilloso hay un factor {factor}, sobre pastura en estado regular. En suelos que se agrietan —vertisoles— hasta el extremo bajo puede quedar alto: con escurrimiento medido durante años en Patancheru, un vertisol escurrió entre el 7 y el 11 % de la lluvia donde esta tabla da 32 %. Para dimensionar un tanque o una represa hace falta el análisis de suelo del predio.':
    'It is a range because the runoff coefficient is decided by the soil, and this preliminary diagnosis does not measure it: between a sandy soil and a clay one there is a factor of {factor}, on pasture in fair condition. On soils that crack —Vertisols— even the low end can turn out high: with runoff measured over years at Patancheru, a Vertisol shed between 7 and 11% of the rainfall where this table gives 32%. Sizing a tank or a dam takes the soil analysis of the site.',
  'La lluvia y la temperatura salen de una grilla de unos 50 km, así que en montaña o cerca de la costa pueden diferir bastante de las del predio. Adentro de acequia se calibran con el dato de una estación cercana.':
    'Rainfall and temperature come from a grid of about 50 km, so in the mountains or near the coast they can differ quite a lot from those of the site. Inside acequia they are calibrated with data from a nearby station.',
  'El déficit se calculó suponiendo una capacidad de agua útil de {awc} mm, que es un valor medio: el suelo real del predio puede guardar la mitad o el doble, y eso mueve el déficit.':
    'The deficit was calculated assuming an available water capacity of {awc} mm, which is a middle value: the real soil of the site may hold half or double that, and it shifts the deficit.',
  'Es el prediagnóstico de un punto, no el análisis del predio: todavía no hay cuenca de aporte, ni pendiente, ni líneas clave, ni sitios de represa.':
    'This is the preliminary diagnosis of one point, not the site analysis: there is no contributing catchment yet, no slope, no keylines and no dam sites.',
  'NASA POWER — climatología 1981-2023, grilla de ~50 km, consultada por punto':
    'NASA POWER — 1981-2023 climatology, ~50 km grid, queried by point',
  'Coeficiente de escorrentía anual orientativo por grupo hidrológico y cobertura (es una fracción media del año y no el CN de una tormenta, y en suelos que se agrietan se sabe alta)':
    'Indicative annual runoff coefficient by hydrologic soil group and cover (it is a mean fraction of the year and not the CN of one storm, and on soils that crack it is known to run high)',

  // ── Los modulos que el asistente dice que leyo ──────────────────────────────
  'clima': 'climate',
  'relieve': 'terrain',
  'suelo': 'soil',
  'captación': 'harvesting',
  'represa': 'dam',
  'riego': 'irrigation',
  'cobertura': 'land cover',
  'carbono': 'carbon',
  'entorno': 'surroundings',
  'red de servicios': 'services network',
  'camellones': 'broadbeds',
  'zonificación': 'zoning',

  // ── Los ocho factores de la Escala ──────────────────────────────────────────
  '1 · Clima': '1 · Climate',
  'Lluvias, vientos, heladas, Köppen, asoleamiento.':
    'Rainfall, winds, frosts, Köppen, sun exposure.',
  '2 · Geografía': '2 · Geography',
  'Relieve, pendientes, orientación, curvas de nivel.':
    'Terrain, slopes, orientation, contour lines.',
  'Keyline, represas, swales, cosecha y distribución.':
    'Keyline, dams, swales, harvesting and distribution.',
  '4 · Accesos': '4 · Access',
  'Caminos principales por lomas y divisorias.': 'Main roads along ridges and drainage divides.',
  '5 · Sistemas': '5 · Systems',
  'Vegetación, cultivos, animales, zonas de uso.': 'Vegetation, crops, animals, zones of use.',
  '6 · Estructuras': '6 · Structures',
  'Casa, galpones, infraestructura productiva.': 'House, sheds, production infrastructure.',
  '7 · Subdivisiones': '7 · Subdivisions',
  'Potreros, cercos, parcelas de manejo.': 'Paddocks, fences, management plots.',
  '8 · Suelo': '8 · Soil',
  'Fertilidad, materia orgánica, manejo regenerativo.':
    'Fertility, organic matter, regenerative management.',

  // ── Los simbolos y los elementos a escala ───────────────────────────────────
  'Construcción': 'Building',
  'Animales': 'Animals',
  'Energía': 'Energy',
  'Acceso': 'Access',
  'Casa': 'House',
  'Invernadero': 'Greenhouse',
  'Depósito': 'Store',
  'Molino / bomba': 'Windpump / pump',
  'Huerta': 'Vegetable garden',
  'Frutal': 'Fruit tree',
  'Colmena': 'Beehive',
  'Vacas': 'Cows',
  'Corral': 'Yard',
  'Estanque peces': 'Fish pond',
  'Panel solar': 'Solar panel',
  'Eólico': 'Wind turbine',
  'Biodigestor': 'Biodigester',
  'Portón / acceso': 'Gate / access',
  'Estacionamiento': 'Parking',
  'Mirador': 'Viewpoint',
  'Canteros y masas': 'Beds and masses',
  'Personas y vehículos': 'People and vehicles',
  'Árbol grande': 'Large tree',
  'Árbol': 'Tree',
  'Conífera': 'Conifer',
  'Palmera': 'Palm',
  'Arbusto': 'Shrub',
  'Herbácea': 'Herbaceous plant',
  'Gramíneas': 'Grasses',
  'Pastura': 'Pasture',
  'Flores': 'Flowers',
  'Masa arbustiva': 'Shrub mass',
  'Monte / bosque': 'Woodland / forest',
  'Persona': 'Person',
  'Camioneta': 'Pickup truck',
  'Tractor': 'Tractor',
  'Bicicleta': 'Bicycle',
  'Dibujos': 'Drawings',

  // ── Por que falta la clase del mapa de climas ───────────────────────────────
  'el mapa respondió con un error': 'the map answered with an error',
  'el mapa respondió sin la clase': 'the map answered without the class',
  'el mapa tardó más de 12 s': 'the map took more than 12 s',
  'no se pudo consultar el mapa': 'the map could not be queried',
  'Punto más alto: *{cota_alto} m* → más bajo: *{cota_bajo} m*':
    'Highest point: *{cota_alto} m* → lowest: *{cota_bajo} m*',

  // ── Unidades del consumo de agua y categoria por defecto del presupuesto ────
  'personas': 'people',
  'animales': 'animals',
  'unidades': 'units',
  'Otros': 'Others',

  // ── 28/12/2026 · lo que quedaba del mapa y los carteles ─────────────────────
  'Notas…': 'Notes…',
  'Escalar': 'Scale',
  'Rotar': 'Rotate',
  'Filas': 'Rows',
  'Columnas': 'Columns',
  'Buscar localidad…': 'Search for a town…',
  'Sin resultados': 'No results',
  'Buscar acción… (ir a, herramienta, exportar…)': 'Search for an action… (go to, tool, export…)',
  'Sin resultados para “{busqueda}”.': 'No results for “{busqueda}”.',
  '↑↓ navegar': '↑↓ navigate',
  '⏎ ejecutar': '⏎ run',
  '1 acción': '1 action',
  '{n} acciones': '{n} actions',
  'Guía de uso — qué hace cada análisis y cómo se conectan':
    'User guide — what each analysis does and how they connect',
  'Vista 3D del relieve': '3D view of the terrain',
  'Alejar': 'Zoom out',
  'Acercar': 'Zoom in',
  'Rumbo {grados}° — arrastrá para girar, clic para volver el norte arriba':
    'Bearing {grados}° — drag to rotate, click to put north back at the top',
  'Norte arriba — arrastrá para girar el plano': 'North up — drag to rotate the plan',
  'Mapa topográfico': 'Topographic map',
  'Imagen satelital histórica': 'Historical satellite imagery',
  'Mostrar capas': 'Show layers',
  'Escenarios': 'Scenarios',
  'Guardá variantes del diseño (Opción A, B…) y alterná entre ellas sin perder ninguna.':
    'Save variants of the design (Option A, B…) and switch between them without losing any.',
  'Nombre del escenario…': 'Scenario name…',
  'Guardar': 'Save',
  'Todavía no guardaste escenarios.': 'You have not saved any scenarios yet.',
  'Renombrar': 'Rename',
  'Eliminar': 'Delete',
  'Reemplazar con el diseño actual': 'Replace with the current design',
  '{cuenca} · salida': '{cuenca} · outlet',
  'Arrastrar para mover el arco solar': 'Drag to move the sun path',
  'Aceptar': 'OK',
  'Coordenadas inválidas. Ejemplo: -31.234567 / -64.123456':
    'Invalid coordinates. Example: -31.234567 / -64.123456',
  'Formato inválido. Ejemplo: 31°14\'04"S / 64°07\'24"O':
    'Invalid format. Example: 31°14\'04"S / 64°07\'24"W',
  'Ingresá Este y Norte como números.': 'Enter Easting and Northing as numbers.',
  'Zona o coordenadas UTM inválidas. Ejemplo: Zona 20S, Este 398700, Norte 6541200':
    'Invalid UTM zone or coordinates. Example: Zone 20S, Easting 398700, Northing 6541200',
  'Tu navegador no soporta geolocalización.': 'Your browser does not support geolocation.',
  'Permiso de ubicación denegado. Habilitalo en la configuración del navegador.':
    'Location permission denied. Allow it in the browser settings.',
  'Posición no disponible. Revisá que el GPS o la red estén activos.':
    'Position not available. Check that the GPS or the network is on.',
  'Tiempo agotado al obtener la ubicación. Intentá de nuevo.':
    'Getting the location took too long. Try again.',
  'Formato no soportado. Usá .kml, .kmz o .csv': 'Format not supported. Use .kml, .kmz or .csv',
  'Error al importar el archivo.': 'Error importing the file.',
  'No se encontraron coordenadas válidas. Usá formato: lat, lng (una por línea).':
    'No valid coordinates were found. Use the format: lat, lng (one per line).',
  'Agregar mojón': 'Add marker',
  'Usar mi ubicación GPS': 'Use my GPS location',
  'Decimal': 'Decimal',
  'GMS': 'DMS',
  'Latitud: -31.234567': 'Latitude: -31.234567',
  'Longitud: -64.123456': 'Longitude: -64.123456',
  'Lat: 31°14\'04"S': 'Lat: 31°14\'04"S',
  'Lng: 64°07\'24"O': 'Lng: 64°07\'24"W',
  'Zona: 20S': 'Zone: 20S',
  'Este: 398700': 'Easting: 398700',
  'Norte: 6541200': 'Northing: 6541200',
  'Clic en el mapa': 'Click on the map',
  'Importar límites del terreno': 'Import site boundary',
  'Abrir KML / KMZ / CSV': 'Open KML / KMZ / CSV',
  'Pegar lista de coordenadas': 'Paste a list of coordinates',
  'Una coordenada por línea:': 'One coordinate per line:',
  'Cargar coordenadas': 'Load coordinates',
  'El logo es muy pesado (máx. 500 KB). Usá una imagen más chica.':
    'The logo is too large (max. 500 KB). Use a smaller image.',
  'Datos del profesional': 'Professional details',
  'Aparecen en la portada y el pie del informe.':
    'They appear on the cover and in the footer of the report.',
  'Nombre o estudio': 'Name or studio',
  'Ej: Estudio Regenera / Ing. Ana Pérez': 'E.g. Estudio Regenera / Ana Pérez, engineer',
  'Matrícula': 'Licence number',
  'MP 1234': 'LN 1234',
  'Contacto': 'Contact',
  'tel / email': 'phone / email',
  'Web': 'Website',
  'misitio.com': 'mysite.com',
  'Logo': 'Logo',
  'logo': 'logo',
  'sin logo': 'no logo',
  'Subir': 'Upload',
  'Quitar logo': 'Remove logo',
  'Si dejás el nombre vacío, el informe usa la marca Arte y Tierra.':
    'If you leave the name empty, the report uses the Arte y Tierra brand.',
  'Az.': 'Az.',
  'Rumbo': 'Bearing',
  'Azimut y rumbo para replanteo — ver planes': 'Azimuth and bearing for stake-out — see plans',
  'No se pudieron cargar los proyectos: {motivo}': 'The projects could not be loaded: {motivo}',
  'Escribí un nombre para el proyecto.': 'Type a name for the project.',
  'No hay mojones para guardar.': 'There are no markers to save.',
  'Error al guardar: {motivo}': 'Error saving: {motivo}',
  'Primero guardá el proyecto para poder compartirlo.':
    'Save the project first so you can share it.',
  'No se pudo generar el link: {motivo}': 'The link could not be generated: {motivo}',
  'No se pudo eliminar el proyecto: {motivo}': 'The project could not be deleted: {motivo}',
  '¿Eliminar «{nombre}»? Esta acción no se puede deshacer.':
    'Delete “{nombre}”? This action cannot be undone.',
  'Formato no soportado. Usá .kml, .kmz, .csv, .geojson o .gpx':
    'Format not supported. Use .kml, .kmz, .csv, .geojson or .gpx',
  'Archivo JSON inválido: falta "mojones".': 'Invalid JSON file: "mojones" is missing.',
  'Error al leer el archivo JSON.': 'Error reading the JSON file.',
  'Proyecto actual': 'Current project',
  'Guardar proyecto': 'Save project',
  'Nuevo': 'New',
  'Nombre del terreno': 'Site name',
  'Descripción (opcional)': 'Description (optional)',
  'Guardar proyecto en la nube': 'Save project to the cloud',
  'Guardar proyecto completo como archivo JSON local':
    'Save the whole project as a local JSON file',
  'Exportar mojones como CSV': 'Export markers as CSV',
  'Exportar como GeoJSON (predio + capas)': 'Export as GeoJSON (site + layers)',
  'Exportar mojones como KML (Google Earth)': 'Export markers as KML (Google Earth)',
  'Exportar mojones como GPX (GPS)': 'Export markers as GPX (GPS)',
  'Generar link público de sólo lectura': 'Generate a public read-only link',
  'Generando link…': 'Generating link…',
  'Compartir informe': 'Share report',
  'Link de sólo lectura:': 'Read-only link:',
  'Copiar link': 'Copy link',
  'Cualquier persona con este link puede ver el informe.':
    'Anyone with this link can see the report.',
  'Importando…': 'Importing…',
  'Importar KML / KMZ / CSV': 'Import KML / KMZ / CSV',
  'Cargar proyecto JSON local': 'Load local JSON project',
  'Todavía no guardaste ningún proyecto.': 'You have not saved any projects yet.',
  '{n} mojones': '{n} markers',
  'compartido': 'shared',
  'Eliminar «{nombre}»': 'Delete “{nombre}”',
  'Cargando la imagen satelital…': 'Loading the satellite image…',
  'Levantando el relieve…': 'Building the terrain…',
  'Vista 3D': '3D view',
  'Girar': 'Rotate',
  'Volver al norte': 'Back to north',
  'Detener el giro': 'Stop rotating',
  'Giro automático': 'Rotate automatically',
  'Mostrar u ocultar lo dibujado en el plano': 'Show or hide what is drawn on the plan',
  'Plano': 'Plan',
  'Girá e incliná con la ruedita del mouse apretada + arrastrar (o botón derecho) · arrastrá para desplazar · rueda para zoom · relieve: {relieve}, orientativo':
    'Rotate and tilt by holding the mouse wheel + dragging (or right button) · drag to pan · wheel to zoom · terrain: {relieve}, indicative',
  'No se pudo cargar el histórico de imágenes.': 'The image history could not be loaded.',
  'Cargando imágenes históricas…': 'Loading historical imagery…',
  'Imagen histórica': 'Historical image',
  '↔ actual': '↔ current',
  'Fecha de la imagen (izquierda)': 'Image date (left)',
  'Cortina': 'Slider',
  '← histórica · actual →': '← historical · current →',
  'Título…': 'Title…',
  'Leyenda': 'Legend',
  '✏ Editar leyenda': '✏ Edit legend',
  'Color del ítem': 'Item colour',
  'Quitar de leyenda': 'Remove from legend',
  'Texto para el ítem de leyenda:': 'Text for the legend item:',
  'Etiqueta…': 'Label…',
  '+ Agregar ítem': '+ Add item',
  'Plano del terreno': 'Site plan',
  'Propietario': 'Owner',
  'Ubicación': 'Location',
  'barra {escala}': 'bar {escala}',
  'Autor': 'Author',
  '✏ Editar rótulo': '✏ Edit title block',
  'Escala (ej: 1:2000)': 'Scale (e.g. 1:2000)',
  'Tu marca': 'Your brand',
  'Nombre de tu estudio / marca': 'Name of your studio / brand',
  'Cambiar logo': 'Change logo',
  'Subir logo': 'Upload logo',
  'El logo es muy pesado (máx. 400 KB). Reducilo antes de subirlo.':
    'The logo is too large (max. 400 KB). Make it smaller before uploading it.',
  'Quitar logo propio': 'Remove own logo',
  '🔒 Logo y marca propios todavía no forman parte de los planes públicos.':
    '🔒 Own logo and brand are not part of the public plans yet.',
  'Guardar PNG': 'Save PNG',
  'Imprimir / PDF': 'Print / PDF',
  'Mostrar/ocultar rótulo de plano': 'Show/hide plan title block',
  'Rótulo': 'Title block',
  '{categoria} · no pastorea': '{categoria} · does not graze',
  'Quitar lote': 'Remove group',
  'L/cab./día': 'L/head/day',
  'Agregar un lote': 'Add a group',
  'Riego de la misma fuente (m³/mes)': 'Irrigation from the same source (m³/month)',
  '{cabezas} cabezas': '{cabezas} head',
  '{agua} L/día': '{agua} L/day',
  'área {area}': 'area {area}',
  'total {largo}': 'total {largo}',
  'No pudimos cargar esta parte': 'We could not load this part',
  'Tu trabajo no se perdió.': 'Your work was not lost.',
  'Puede ser un problema momentáneo de conexión o de sesión. Reintentá antes de repetir una acción.':
    'It may be a passing connection or session problem. Try again before repeating an action.',
  'Página no encontrada': 'Page not found',
  'Este cauce no llega hasta acá.': 'This channel does not reach this far.',
  'El enlace puede haber cambiado o estar incompleto.':
    'The link may have changed or be incomplete.',
  'Abrir la guía': 'Open the guide',
  'No pudimos mostrar este informe': 'We could not show this report',
  'El enlace está bien.': 'The link is fine.',
  'Algo del informe no se pudo dibujar. No es algo que hayas hecho vos, y el enlace sigue sirviendo. Probá de nuevo; si vuelve a pasar, avisale a quien te lo compartió: el dato se arregla desde su cuenta.':
    'Something in the report could not be drawn. It is nothing you did, and the link still works. Try again; if it happens again, tell whoever shared it with you: the data is fixed from their account.',
  'Terreno sin nombre': 'Unnamed site',
  'Informe': 'Report',
  'Análisis de terreno — datos orientativos generados con la herramienta de Arte y Tierra.':
    'Site analysis — indicative data generated with the Arte y Tierra tool.',
  'Activar invitación': 'Activate invitation',
  'Suscribirme': 'Subscribe',
  'Mapa': 'Map',
  'Hay una versión nueva': 'There is a new version',
  'Recargar': 'Reload',
  'General': 'General',
  'Ctrl + K': 'Ctrl + K',
  'Paleta de comandos': 'Command palette',
  'Mostrar / ocultar esta ayuda': 'Show / hide this help',
  'Ctrl + Z': 'Ctrl + Z',
  'Ctrl + Shift + Z': 'Ctrl + Shift + Z',
  'Enter': 'Enter',
  'Finalizar figura en curso': 'Finish the current shape',
  'Espacio': 'Space',
  'Repetir la última herramienta usada': 'Repeat the last tool used',
  'Backspace': 'Backspace',
  'Quitar último vértice': 'Remove last vertex',
  'Esc': 'Esc',
  'Cancelar / deseleccionar': 'Cancel / deselect',
  'Supr': 'Del',
  'Eliminar elemento seleccionado': 'Delete selected element',
  'F3': 'F3',
  'Snap a puntos': 'Snap to points',
  'F8': 'F8',
  'Modo ortogonal 90°': 'Orthogonal mode 90°',
  '20  ·  20<90': '20  ·  20<90',
  'Entrada por teclado: largo (· largo<ángulo)': 'Keyboard entry: length (· length<angle)',
  'Rueda': 'Wheel',
  'Zoom': 'Zoom',
  'Botón central': 'Middle button',
  'Desplazar (pan)': 'Pan',
  'Shift + ← →': 'Shift + ← →',
  'Girar el plano 15°': 'Rotate the plan 15°',
  'Shift + ↑': 'Shift + ↑',
  'Volver el norte arriba': 'Put north back at the top',
  'Arrastrar la brújula': 'Drag the compass',
  'Girar el plano': 'Rotate the plan',
  'Shift + central': 'Shift + middle',
  'Arrastre izquierdo': 'Left drag',
  'Desplazar, salvo con una herramienta activa': 'Pan, unless a tool is active',
  'Doble clic en vértice': 'Double click on a vertex',
  'Borrar vértice del dibujo': 'Delete a vertex of the drawing',
  'Cargá primero el terreno (al menos 3 mojones) para calcular la cuenca.':
    'Enter the site first (at least 3 markers) to calculate the catchment.',
  'No se pudo delinear la cuenca en ese punto. Marcá sobre un cauce o cañada (donde concentraría el agua).':
    'No catchment could be delineated at that point. Mark a channel or hollow (where water would gather).',
  'Hubo un error al calcular la cuenca. Reintentá.':
    'There was an error calculating the catchment. Try again.',
  'No se pudo calcular la cuenca del polígono. Fijate que tenga relieve cargado.':
    'The catchment of the polygon could not be calculated. Check that it has terrain loaded.',
  'Hubo un error al calcular la cuenca manual. Reintentá.':
    'There was an error calculating the manual catchment. Try again.',
  'No se pudo guardar la imagen. Usá el botón "Imprimir" y guardá como PDF.':
    'The image could not be saved. Use the "Print" button and save as PDF.',

  // ── Volúmenes en litros ─────────────────────────────────────────────────────
  '1 millón de litros': '1 million litres',
  '{n} millones de litros': '{n} million litres',
  '{n} litros': '{n} litres',

  // ── La pantalla de cuando se cayó hasta el layout ───────────────────────────
  'Acequia necesita volver a cargar.': 'Acequia needs to load again.',
  'No se completó ninguna acción mientras apareció este mensaje.':
    'No action was completed while this message was showing.',
  'Volver a intentar': 'Try again',
  'tu@email.com': 'you@email.com',
};
