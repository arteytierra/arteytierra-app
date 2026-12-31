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

  // ── 2d · El clima del terreno ───────────────────────────────────────────────
  'No se pudieron calcular los extremos.': 'The extremes could not be calculated.',
  'No se pudo obtener los datos climáticos.': 'The climate data could not be retrieved.',
  'Trazá al menos 3 mojones para consultar el clima del centroide del terreno.':
    'Set at least 3 markers to look up the climate at the centre of the land.',
  'Clima del terreno': 'Climate of the land',
  'Cargando…': 'Loading…',
  'Actualizar': 'Refresh',
  'Cargar': 'Load',
  'Clasificación climática': 'Climate classification',
  'Mapa de 1 km (Beck et al., 1991–2020)': '1 km map (Beck et al., 1991–2020)',
  'Calculado con las medias mensuales del predio': 'Calculated from the site\'s monthly means',
  '· con las medias daría {codigo}: estás sobre un límite':
    '· the means would give {codigo}: you are on a boundary',
  '· el mapa de 1 km dice {codigo}: estás sobre un límite y tu lluvia lo cruza':
    '· the 1 km map says {codigo}: you are on a boundary and your rainfall crosses it',
  'Sin proyección a futuro: {motivo}. La clase de arriba es la calculada; volvé a actualizar el clima en un rato.':
    'No future projection: {motivo}. The class above is the calculated one; refresh the climate again in a while.',
  'Aridez': 'Aridity',
  'Cómo se mueve este clima': 'How this climate is shifting',
  'hoy': 'today',
  'Lo que se mueve es {que}.': 'What shifts is {que}.',
  'Un monte tarda treinta años en ser monte: la especie conviene elegirla para ese clima, no para el de hoy.':
    'A woodland takes thirty years to become a woodland: choose the species for that climate, not for today\'s.',
  'El salto ya ocurrió: lo que anduvo históricamente acá puede no ser lo que ande ahora.':
    'The jump has already happened: what did well here historically may not be what does well now.',
  'La clase es la misma en los tres períodos: el tipo de clima del predio no cambia. Adentro de una clase igual se mueven los números —una clase abarca un rango ancho—, pero el régimen de fondo se mantiene.':
    'The class is the same in all three periods: the site\'s climate type does not change. Within one class the numbers do move —a class covers a wide range—, but the underlying regime holds.',
  'Era {periodo}': 'It was {periodo}',
  'Va a ser {periodo}': 'It will be {periodo}',
  'Escenario intermedio (SSP2-4.5), el que se usa de referencia para planificar. Es una proyección, no un pronóstico.':
    'Intermediate scenario (SSP2-4.5), the one used as a planning reference. It is a projection, not a forecast.',
  'Precipitación': 'Precipitation',
  'anual · afinando…': 'annual · refining…',
  'anual': 'annual',
  'Temperatura': 'Temperature',
  'media anual': 'annual mean',
  'Humedad rel.': 'Rel. humidity',
  'anual Hargreaves': 'annual, Hargreaves',
  'Radiación': 'Radiation',
  'kWh/m²/día': 'kWh/m²/day',
  'Viento ppal.': 'Prevailing wind',
  '{ms} m/s medio': '{ms} m/s mean',
  'dirección': 'direction',
  'La rosa del viento está partida (concentración *{valor}* de 1): el viento no entra siempre por el mismo lado, así que «{rumbo}» es un promedio de direcciones distintas. Mirá la columna de dirección mes a mes, y para orientar una cortina usá la pestaña Cortinas, que lee el trimestre más frío.':
    'The wind rose is split (concentration *{valor}* out of 1): the wind does not always come from the same side, so “{rumbo}” is an average of different directions. Look at the direction column month by month, and to orient a windbreak use the Windbreaks tab, which reads the coldest quarter.',
  'Temperatura corregida por altura': 'Temperature corrected for elevation',
  'La lluvia no se corrige así: cambia con la altura pero no con un gradiente, y eso lo resuelve la calibración de abajo.':
    'Rainfall is not corrected this way: it changes with elevation but not along a gradient, and the calibration below takes care of that.',
  'base 10°C': 'base 10°C',
  'Amplitud': 'Range',
  'térmica': 'thermal',
  'Racha máx.': 'Max. gust',
  'Con qué técnica de tierra o de paja se puede construir con este clima se ve en *{donde}*, que es donde se decide.':
    'Which earth or straw technique can be built with in this climate is shown under *{donde}*, which is where it is decided.',
  'ETP por Hargreaves y Köppen-Geiger (Peel et al. 2007) — orientativos.':
    'PET by Hargreaves and Köppen-Geiger (Peel et al. 2007) — indicative.',
  'Ver en Weather Spark': 'View on Weather Spark',
  'Extremos y clima de riesgo': 'Extremes and climate risk',
  'Serie diaria (ERA5, 1991–2025): tormenta de diseño, heladas con percentiles, rachas secas y variabilidad — para dimensionar represas, vertederos y swales con criterio.':
    'Daily series (ERA5, 1991–2025): design storm, frosts with percentiles, dry spells and variability — to size dams, spillways and swales on a sound basis.',
  'Calculando 35 años…': 'Calculating 35 years…',
  'Calcular extremos y riesgo': 'Calculate extremes and risk',
  'Extremos y riesgo': 'Extremes and risk',
  '{n} años': '{n} years',
  '*Esta serie está escalada al dato local.* De {antes} a {despues} mm/año{con} (×{factor}{modo}). Lo escalado son las acumulaciones: el balance hídrico y los totales del año. *La tormenta de diseño de acá abajo no.*':
    '*This series is scaled to the local figure.* From {antes} to {despues} mm/year{con} (×{factor}{modo}). What is scaled are the accumulated amounts: the water balance and the yearly totals. *The design storm below is not.*',
  ' con {fuente}': ' with {fuente}',
  ', mes por mes': ', month by month',
  'Por qué la tormenta queda sin calibrar.': 'Why the storm is left uncalibrated.',
  'Tormenta de diseño (P24h)': 'Design storm (24 h rainfall)',
  '· sin calibrar': '· uncalibrated',
  'T {n} años': 'T {n} years',
  'Máx. registrada {mm} mm. Base para vertederos, alcantarillas y separación de swales.':
    'Max. recorded {mm} mm. Basis for spillways, culverts and swale spacing.',
  'Heladas (tmin ≤ 0 °C)': 'Frosts (tmin ≤ 0 °C)',
  'Última (fin invierno):': 'Last (end of winter):',
  'Primera (otoño):': 'First (autumn):',
  'Período libre de heladas:': 'Frost-free period:',
  '{n} días': '{n} days',
  '{n} días de helada/año promedio.': '{n} frost days/year on average.',
  'El reanálisis (~10 km) suele subestimar heladas en valles y hondonadas — verificá con registros locales.':
    'The reanalysis (~10 km) tends to underestimate frosts in valleys and hollows — check against local records.',
  'Sin heladas registradas en el período (zona libre de heladas según ERA5).':
    'No frosts recorded in the period (frost-free area according to ERA5).',
  'Heladas (estimación)': 'Frosts (estimate)',
  'Riesgo estimado a partir de la temperatura mínima media mensual (azul intenso = mínima media ≤ 0 °C). Orientativo.':
    'Risk estimated from the mean monthly minimum temperature (deep blue = mean minimum ≤ 0 °C). Indicative.',
  'Racha seca': 'Dry spell',
  'máx {n}d': 'max {n}d',
  'Lluvia CV': 'Rainfall CV',
  'Calor': 'Heat',
  '≥35°C/año': '≥35°C/year',
  'Tormenta: {metodo}. Precip. media de esta serie {precip} mm/año, ET0 {et0} mm/año. Orientativo — verificar con estaciones locales.':
    'Storm: {metodo}. Mean rainfall of this series {precip} mm/year, ET0 {et0} mm/year. Indicative — check against local stations.',
  'Precipitación vs ETP mensual': 'Monthly precipitation vs PET',
  'Precip.': 'Precip.',
  'Viento predominante por mes': 'Prevailing wind by month',
  'máx': 'max',
  'La flecha indica la dirección desde la que sopla el viento (procedencia). Intensidad de color ∝ velocidad media (m/s).':
    'The arrow shows the direction the wind blows from. Colour intensity ∝ mean speed (m/s).',
  'Lluvia menos demanda mensual (P − ETP)': 'Monthly rainfall minus demand (P − PET)',
  'Llueve más que la demanda': 'It rains more than the demand',
  'La demanda supera la lluvia': 'Demand exceeds rainfall',
  'Mes': 'Month',
  'Balance': 'Balance',
  'T med.': 'Mean T',
  'HR': 'RH',
  'Calibrar precipitación': 'Calibrate precipitation',
  'Buscando la lluvia de CHIRPS (~5 km) para este punto…':
    'Looking up CHIRPS rainfall (~5 km) for this point…',
  'Afinada a {mm} mm/año': 'Refined to {mm} mm/year',
  'Calibrada a {mm} mm/año': 'Calibrated to {mm} mm/year',
  '· la grilla de ~50 km daba {mm} mm': '· the ~50 km grid gave {mm} mm',
  'Fuente: {fuente}': 'Source: {fuente}',
  'Dato satelital de ~5 km, mucho más fino que el de POWER. Si tenés el de una estación cercana, cargalo abajo y tiene prioridad.':
    'Satellite figure at ~5 km, much finer than POWER\'s. If you have one from a nearby station, enter it below and it takes priority.',
  'Volver al dato crudo (~50 km)': 'Go back to the raw figure (~50 km)',
  'Quitar calibración': 'Remove calibration',
  'Un dato medido en el campo siempre gana. Si tenés el de una estación cercana o tu propio pluviómetro, cargalo acá y reemplaza al satelital.':
    'A figure measured in the field always wins. If you have one from a nearby station or your own rain gauge, enter it here and it replaces the satellite one.',
  'El dato satelital es de grilla gruesa (~50 km) y suele *subestimar la lluvia* en terreno quebrado. Si conocés el valor de una estación cercana, cargalo y se re-escala la curva mensual.':
    'The satellite figure comes from a coarse grid (~50 km) and tends to *underestimate rainfall* on broken ground. If you know the value from a nearby station, enter it and the monthly curve is rescaled.',
  'Pendiente media {pct} %: terreno quebrado, conviene calibrar.':
    'Mean slope {pct} %: broken ground, worth calibrating.',
  'Lluvia anual conocida (mm)': 'Known annual rainfall (mm)',
  'Aplicar': 'Apply',
  'Fuente del dato (opcional)': 'Source of the figure (optional)',
  'Estación INTA, vecino, pluviómetro propio…': 'INTA station, neighbour, your own rain gauge…',
  '− Ocultar': '− Hide',
  '+ Cargar los 12 meses': '+ Enter all 12 months',
  '(más preciso)': '(more accurate)',
  'Aplicar los 12 meses': 'Apply all 12 months',
  'Sólo cambia la lluvia. La ETP no se toca, y el balance, la aridez y el Köppen se recalculan.':
    'Only the rainfall changes. PET is left alone, and the balance, the aridity and the Köppen class are recalculated.',

  // ── 2d · Las tablas que se traducen en el borde ─────────────────────────────
  'Tropical': 'Tropical',
  'Selva tropical lluviosa': 'Tropical rainforest',
  'Monzónico tropical': 'Tropical monsoon',
  'Sabana tropical (invierno seco)': 'Tropical savanna (dry winter)',
  'Sabana tropical (verano seco)': 'Tropical savanna (dry summer)',
  'Árido': 'Arid',
  'Desierto cálido': 'Hot desert',
  'Desierto frío': 'Cold desert',
  'Estepa cálida (semiárido cálido)': 'Hot steppe (hot semi-arid)',
  'Estepa fría (semiárido frío)': 'Cold steppe (cold semi-arid)',
  'Templado': 'Temperate',
  'Mediterráneo de verano cálido': 'Hot-summer Mediterranean',
  'Mediterráneo de verano templado': 'Warm-summer Mediterranean',
  'Mediterráneo de verano fresco': 'Cool-summer Mediterranean',
  'Subtropical húmedo de invierno seco': 'Humid subtropical, dry winter',
  'Subtropical de altura, invierno seco': 'Subtropical highland, dry winter',
  'Templado frío de invierno seco': 'Cool temperate, dry winter',
  'Subtropical húmedo sin estación seca': 'Humid subtropical, no dry season',
  'Oceánico templado': 'Temperate oceanic',
  'Oceánico subpolar': 'Subpolar oceanic',
  'Continental': 'Continental',
  'Continental, verano seco y cálido': 'Continental, dry hot summer',
  'Continental, verano seco y templado': 'Continental, dry warm summer',
  'Continental, verano seco y fresco': 'Continental, dry cool summer',
  'Continental, verano seco e invierno extremo': 'Continental, dry summer and extreme winter',
  'Continental, invierno seco y verano cálido': 'Continental, dry winter and hot summer',
  'Continental, invierno seco y verano templado': 'Continental, dry winter and warm summer',
  'Continental, invierno seco y verano fresco': 'Continental, dry winter and cool summer',
  'Continental, invierno seco y extremo': 'Continental, dry extreme winter',
  'Continental húmedo, verano cálido': 'Humid continental, hot summer',
  'Continental húmedo, verano templado': 'Humid continental, warm summer',
  'Subártico (taiga)': 'Subarctic (taiga)',
  'Subártico de invierno extremo': 'Subarctic, extreme winter',
  'Polar': 'Polar',
  'Tundra / altoandino': 'Tundra / high Andean',
  'Hielo permanente': 'Permanent ice',
  'Clima tropical: el mes más frío promedia 18 °C o más, así que no hay invierno térmico y ningún mes frena el crecimiento por frío.':
    'Tropical climate: the coldest month averages 18 °C or more, so there is no thermal winter and no month holds growth back through cold.',
  'Clima árido: lo que llueve en el año no alcanza para lo que ese calor evapora. El umbral con el que Köppen lo decide sube con la temperatura media y con la estación en que cae la lluvia, así que los mismos milímetros pueden ser sequía acá y suficiencia doscientos kilómetros más al sur.':
    'Arid climate: the year\'s rainfall falls short of what that heat evaporates. The threshold Köppen uses to decide it rises with the mean temperature and with the season the rain falls in, so the same millimetres can be drought here and enough two hundred kilometres further south.',
  'Clima templado: el mes más frío promedia entre 0 y 18 °C. Hiela, pero el invierno no llega a congelar el suelo de manera sostenida.':
    'Temperate climate: the coldest month averages between 0 and 18 °C. There is frost, but the winter does not keep the ground frozen for long.',
  'Clima continental: el mes más frío promedia 0 °C o menos y el más cálido pasa de 10 °C. Invierno con el suelo congelado y verano de crecimiento, con la amplitud que eso supone.':
    'Continental climate: the coldest month averages 0 °C or less and the warmest goes above 10 °C. A winter with frozen ground and a growing summer, with the temperature range that implies.',
  'Clima polar o de altura: ningún mes llega a 10 °C de media, que es el umbral por debajo del cual Köppen ya no reconoce bosque.':
    'Polar or high-mountain climate: no month reaches a 10 °C mean, the threshold below which Köppen no longer recognises forest.',
  'Llueve todo el año: hasta el mes más seco pasa los 60 mm.':
    'It rains all year: even the driest month goes above 60 mm.',
  'Monzónico: hay una estación seca corta —el mes más seco baja de 60 mm—, pero el total del año es tan alto que la compensa y el suelo no llega a secarse del todo.':
    'Monsoon: there is a short dry season —the driest month falls below 60 mm—, but the yearly total is so high that it makes up for it and the soil never quite dries out.',
  'Con invierno seco: la estación seca cae en los meses frescos y la lluvia se junta en los cálidos.':
    'Dry winter: the dry season falls in the cool months and the rain gathers in the warm ones.',
  'Con verano seco: la estación seca cae en los meses cálidos, que en el trópico es la combinación rara.':
    'Dry summer: the dry season falls in the warm months, which in the tropics is the unusual combination.',
  'Desierto: la lluvia del año no llega ni a la mitad de ese umbral.':
    'Desert: the year\'s rainfall does not reach even half of that threshold.',
  'Estepa: la lluvia queda entre la mitad y el total del umbral — seco, pero con una estación en que alcanza para el pasto.':
    'Steppe: rainfall lies between half and the whole of the threshold — dry, but with a season when there is enough for grass.',
  'Cálido: la media anual es de 18 °C o más, así que a la falta de agua no se le suma el frío.':
    'Hot: the annual mean is 18 °C or more, so cold is not added to the lack of water.',
  'Frío: la media anual no llega a 18 °C. El invierno puede ser duro y el problema del agua sigue estando igual.':
    'Cold: the annual mean does not reach 18 °C. Winter can be hard and the water problem is still the same.',
  'Verano seco: el mes más seco del verano baja de 40 mm y recibe menos de un tercio de lo que cae en el mes más lluvioso del invierno. Es el régimen mediterráneo: el agua llega cuando hace frío y falta cuando hace calor.':
    'Dry summer: the driest summer month falls below 40 mm and gets less than a third of what falls in the wettest winter month. This is the Mediterranean regime: water comes when it is cold and is missing when it is hot.',
  'Invierno seco: el mes más seco del invierno recibe menos de la décima parte de lo que cae en el mes más lluvioso del verano. El agua del año llega junto con el calor.':
    'Dry winter: the driest winter month gets less than a tenth of what falls in the wettest summer month. The year\'s water comes together with the heat.',
  'Sin estación seca: la lluvia se reparte entre las cuatro estaciones y ningún mes se descuelga del resto.':
    'No dry season: rainfall is spread over the four seasons and no month drops away from the rest.',
  'Verano caluroso: el mes más cálido supera los 22 °C de media.':
    'Hot summer: the warmest month exceeds a 22 °C mean.',
  'Verano templado: ningún mes llega a 22 °C de media, pero hay cuatro o más por encima de 10 °C.':
    'Warm summer: no month reaches a 22 °C mean, but four or more are above 10 °C.',
  'Verano corto: entre uno y tres meses superan los 10 °C de media.':
    'Short summer: between one and three months exceed a 10 °C mean.',
  'Verano corto e invierno extremo: entre uno y tres meses pasan de 10 °C, y el mes más frío promedia menos de −38 °C.':
    'Short summer and extreme winter: between one and three months go above 10 °C, and the coldest month averages below −38 °C.',
  'Tundra: el mes más cálido queda entre 0 y 10 °C. Hay estación de crecimiento, y es corta.':
    'Tundra: the warmest month lies between 0 and 10 °C. There is a growing season, and it is short.',
  'Hielo permanente: ningún mes llega a 0 °C de media.':
    'Permanent ice: no month reaches a 0 °C mean.',
  'Ene': 'Jan',
  'Feb': 'Feb',
  'Mar': 'Mar',
  'Abr': 'Apr',
  'May': 'May',
  'Jun': 'Jun',
  'Jul': 'Jul',
  'Ago': 'Aug',
  'Sep': 'Sep',
  'Oct': 'Oct',
  'Nov': 'Nov',
  'Dic': 'Dec',
  'Hiperárido': 'Hyper-arid',
  'Semiárido': 'Semi-arid',
  'Seco subhúmedo': 'Dry sub-humid',
  'Subhúmedo': 'Sub-humid',
  'Húmedo': 'Humid',
  'hiperárido': 'hyper-arid',
  'árido': 'arid',
  'semiárido': 'semi-arid',
  'seco subhúmedo': 'dry sub-humid',
  'subhúmedo': 'sub-humid',
  'húmedo': 'humid',
  'el tipo de clima: cambia el régimen de fondo, no un matiz':
    'the climate type: the underlying regime changes, not a nuance',
  'la estación de las lluvias: el calendario de siembra se corre':
    'the rainy season: the sowing calendar moves',
  'el rigor térmico: cambia qué especies aguantan el verano o el invierno':
    'the harshness of heat or cold: it changes which species get through summer or winter',
  'la clase, dentro del mismo grupo': 'the class, within the same group',

  // ── 2d-2 · El balance hídrico del suelo ─────────────────────────────────────
  'Balance hídrico y variabilidad entre años': 'Water balance and variability between years',
  'Calculá primero los extremos (el botón de arriba): el balance se corre año por año sobre esa misma serie diaria, porque el balance del año promedio no es el promedio de los balances.':
    'Calculate the extremes first (the button above): the balance is run year by year on that same daily series, because the balance of the average year is not the average of the balances.',
  'Balance hídrico del suelo': 'Soil water balance',
  '{anios} años': '{anios} years',
  'Esto corre sobre otra lluvia que el panel de arriba.':
    'This runs on a different rainfall from the panel above.',
  'La climatología del predio da *{clim} mm/año* y la serie diaria de este balance, *{serie} mm/año*: *{dif} % de diferencia*. Son dos fuentes para el mismo punto. La aridez, la receptividad y la captación usan la primera; el período de crecimiento y las lluvias dependientes de acá, la segunda.':
    'The site\'s climatology gives *{clim} mm/year* and the daily series behind this balance, *{serie} mm/year*: *{dif} % apart*. They are two sources for the same point. Aridity, carrying capacity and rainwater harvesting use the first; the growing period and the dependable rainfall here, the second.',
  'Déficit y excedente: el año promedio contra los años':
    'Deficit and surplus: the average year against the years',
  'Déficit': 'Deficit',
  'El año promedio dice *{promedio}*': 'The average year says *{promedio}*',
  'esconde *{brecha} mm*': 'it hides *{brecha} mm*',
  'Mismo clima y misma lluvia media: {serie} mm/año contra {promedio} del año promedio. Lo que cambia es que acá los años existen de a uno. El año arranca en {mes} y no en enero, para que la temporada seca entre entera en un año.':
    'Same climate and same mean rainfall: {serie} mm/year against {promedio} for the average year. What changes is that here the years exist one at a time. The year starts in {mes} and not in January, so that the dry season fits whole within one year.',
  'La forma del año promedio (mm por mes)': 'The shape of the average year (mm per month)',
  '{mes}: ETR {etr} · déficit {deficit} · excedente {excedente} · reserva {reserva} mm':
    '{mes}: AET {etr} · deficit {deficit} · surplus {excedente} · storage {reserva} mm',
  'Lo que se evaporó de verdad': 'What actually evaporated',
  'Déficit (ETP − ETR)': 'Deficit (PET − AET)',
  'Excedente': 'Surplus',
  'Reserva del suelo al cierre de cada mes, en mm:':
    'Soil water storage at the end of each month, in mm:',
  'Convergió en 1 vuelta al año.': 'Converged after 1 pass through the year.',
  'Convergió en {ciclos} vueltas al año.': 'Converged after {ciclos} passes through the year.',
  'Cuándo se puede sembrar': 'When you can sow',
  '{dias} días': '{dias} days',
  'Sin período de crecimiento de secano: la lluvia nunca llega a la mitad de la demanda.':
    'No rainfed growing period: rainfall never reaches half the demand.',
  'Con el suelo de referencia de los mapas globales ({ref} mm) serían *{dias} días* y régimen {regimen}. La diferencia es el suelo de este predio, que el mapa no conoce.':
    'With the reference soil of the global maps ({ref} mm) it would be *{dias} days* and a {regimen} regime. The difference is this site\'s soil, which the map does not know.',
  'Con qué lluvia conviene dimensionar': 'Which rainfall to design for',
  '{pct} % chance': '{pct} % chance',
  'El 80 % de chance es un número *chico*: es la lluvia que se iguala o supera en cuatro años de cada cinco. La media anual ({media} mm) se supera en menos de la mitad de los años, así que dimensionar con la media deja el proyecto corto la mitad del tiempo.':
    'An 80 % chance is a *small* number: it is the rainfall equalled or exceeded in four years out of five. The annual mean ({media} mm) is exceeded in fewer than half the years, so designing with the mean leaves the works short half the time.',
  'nueve años de cada diez — cultivo de alto valor, o lo que no puede fallar':
    'nine years out of ten — high-value crops, or whatever cannot fail',
  'cuatro de cada cinco — el nivel habitual de diseño de riego':
    'four out of five — the usual design level for irrigation',
  'un año de cada dos — la mediana, que no es la media':
    'one year in two — the median, which is not the mean',
  'un año de cada cinco — el año húmedo, para dimensionar desagües':
    'one year in five — the wet year, for sizing drains',
  'Las dos reglas publicadas': 'The two published rules',
  '{mm} mm de déficit': '{mm} mm deficit',
  '{mm} mm de excedente': '{mm} mm surplus',
  'Difieren por un factor *{factor}*.': 'They differ by a factor of *{factor}*.',
  'Acá las dos casi coinciden.': 'Here the two almost agree.',
  'Agua útil del suelo': 'Available water in the soil',
  'editado a mano': 'edited by hand',
  'del panel de suelo, 0–100 cm': 'from the soil panel, 0–100 cm',
  'valor por defecto del USGS ({mm} mm)': 'USGS default value ({mm} mm)',
  '{origen}. Es el número que más mueve el resultado: con un suelo más profundo el déficit baja, el excedente baja y la temporada se estira.':
    '{origen}. It is the number that moves the result most: with a deeper soil the deficit falls, the surplus falls and the season stretches.',
  'Volver al {mm} mm del panel de suelo': 'Go back to the soil panel\'s {mm} mm',
  'Por qué estos números': 'Why these numbers',
  'El suelo que se regala.': 'The free soil water.',
  'El balance se itera hasta que la reserva deja de moverse de un año al siguiente. Corrido una sola vez desde capacidad de campo —que es lo que sale de no iterar— inventaría *{fantasma} mm* de evapotranspiración por año y daría un déficit de {sinIterar} mm en vez de {conIterar}.':
    'The balance is iterated until storage stops moving from one year to the next. Run only once from field capacity —which is what you get without iterating— it would invent *{fantasma} mm* of evapotranspiration a year and give a deficit of {sinIterar} mm instead of {conIterar}.',
  'Las dos ETP de la app.': 'The app\'s two PET figures.',
  'El panel de clima usa Hargreaves (FAO-56 ec. 52): *{hargreaves} mm/año*. Esta serie trae Penman-Monteith, que usa además viento, humedad y radiación: *{penman} mm/año*. Difieren *{dif} %*. El balance de acá usa la segunda.':
    'The climate panel uses Hargreaves (FAO-56 eq. 52): *{hargreaves} mm/year*. This series comes with Penman-Monteith, which also uses wind, humidity and radiation: *{penman} mm/year*. They differ by *{dif} %*. The balance here uses the second.',
  'Acá el sesgo medido va para el otro lado que el anticipado.':
    'Here the measured bias goes the opposite way from the one expected.',
  'La columna «P − ETP» del gráfico de arriba no es esto.':
    'The “P − PET” column in the chart above is not this.',
  'Es lluvia menos demanda, el primer paso del procedimiento. El déficit es ETP menos lo que el agua del suelo alcanzó a satisfacer, y el excedente es lo que pasó la capacidad del suelo. Un mes con P − ETP muy negativo sobre un suelo lleno puede no tener déficit.':
    'It is rainfall minus demand, the first step of the procedure. The deficit is PET minus what the soil water managed to meet, and the surplus is what went over the soil\'s capacity. A month with a very negative P − PET on a full soil may have no deficit.',
  'Fuentes': 'Sources',

  // ── 2d-2 · Lo que el motor del balance tiene para decir ─────────────────────
  'El almacenaje del suelo no se estabilizó en {ciclos} vueltas al año. El balance que se muestra es el de la última vuelta y puede arrastrar el arranque.':
    'Soil storage did not settle after {ciclos} passes through the year. The balance shown is that of the last pass and may still carry the starting value.',
  'Capacidad de agua útil cero o desconocida: el suelo no guarda nada, así que cada mes vive de su propia lluvia. Es el caso más seco posible, no el del predio.':
    'Available water capacity zero or unknown: the soil stores nothing, so each month lives on its own rain. It is the driest case possible, not the site\'s.',
  'Acá las dos reglas dan casi lo mismo, y eso tiene explicación: el suelo se vacía de todos modos, así que toda el agua útil termina saliendo y el total anual no puede diferir. La regla sólo cambia en qué mes sale.':
    'Here the two rules give almost the same, and there is a reason: the soil empties either way, so all the available water ends up leaving and the yearly total cannot differ. The rule only changes in which month it leaves.',
  'Acá las dos reglas se separan porque el suelo nunca se vacía: FAO-56 no descuenta nada mientras el agotamiento no pase {p} % del agua útil, y Thornthwaite descuenta desde el primer milímetro. Cuanto más profundo el suelo y más suave el déficit, más se abre la banda.':
    'Here the two rules part ways because the soil never empties: FAO-56 takes nothing off until depletion passes {p} % of the available water, and Thornthwaite takes off from the first millimetre. The deeper the soil and the milder the deficit, the wider the band opens.',
  'Las dos reglas son publicadas y ninguna es «la correcta»: Thornthwaite-Mather (1957) con la exponencial desde el arranque, y FAO-56 (ec. 84) con la meseta hasta p·TAW. acequia muestra las dos porque el déficit es lo que decide si hace falta riego, y elegir una sin decirlo es elegir un punto de la banda a escondidas.':
    'Both rules are published and neither is “the right one”: Thornthwaite-Mather (1957) with the exponential from the start, and FAO-56 (eq. 84) with the plateau up to p·TAW. acequia shows both because the deficit is what decides whether irrigation is needed, and picking one without saying so is picking a point in the band behind your back.',
  'El balance del año promedio no es el promedio de los balances. El excedente sólo existe cuando el suelo se llena y el déficit sólo cuando se vacía, así que promediar la lluvia antes de correr el balance recorta las dos colas a la vez: esconde el déficit de los años secos y el excedente de los húmedos. Por eso acá se corre año por año, como pide FAO ({fuente}).':
    'The balance of the average year is not the average of the balances. Surplus only exists when the soil fills and deficit only when it empties, so averaging the rainfall before running the balance trims both tails at once: it hides the deficit of the dry years and the surplus of the wet ones. That is why it is run year by year here, as FAO asks ({fuente}).',
  'El año se corta en {mes} y no en enero: es el mes siguiente al que el suelo está más lleno, así que la temporada seca entra entera en un año y no partida en dos.':
    'The year is cut in {mes} and not in January: it is the month after the one when the soil is fullest, so the dry season falls whole within one year and not split in two.',
  'Son {anios} años. Con menos de veinte, los extremos de la banda (el año de cada diez) descansan en uno o dos años y se mueven mucho si se agrega uno más.':
    'There are {anios} years. With fewer than twenty, the ends of the band (the one-in-ten year) rest on one or two years and move a lot if one more is added.',
  'Falta un año en el medio de la serie. La contabilidad del suelo se encadena de un año al siguiente, así que en ese empalme la reserva viene del año equivocado.':
    'A year is missing in the middle of the series. The soil accounting is chained from one year to the next, so at that join the storage comes from the wrong year.',
  'Faltan {cuantos} años en el medio de la serie. La contabilidad del suelo se encadena de un año al siguiente, así que en esos empalmes la reserva viene del año equivocado.':
    '{cuantos} years are missing in the middle of the series. The soil accounting is chained from one year to the next, so at those joins the storage comes from the wrong year.',
  'El largo sale con el criterio vigente de FAO ({gaez}): ETa ≥ 0,4 ETm con Kc = 1. El criterio de 1983 ({fao52}) pregunta otra cosa —P ≥ 0,5 ETP— y por eso puede dar otra fecha de arranque. Las dos salen de esta misma serie.':
    'The length comes from FAO\'s current criterion ({gaez}): ETa ≥ 0.4 ETm with Kc = 1. The 1983 criterion ({fao52}) asks something else —P ≥ 0.5 PET— and may therefore give another starting date. Both come from this same series.',
  'Hay {cuantos} períodos de crecimiento separados y no uno. GAEZ v4 lo contempla —«may occur as two or more discontinuous growing periods»— y el total de días es la suma: no significa que se pueda hacer un cultivo de ese largo.':
    'There are {cuantos} separate growing periods, not one. GAEZ v4 allows for it —“may occur as two or more discontinuous growing periods”— and the total of days is the sum: it does not mean a crop of that length can be grown.',
  'Sin capacidad de agua útil el período sale más corto de lo real: no hay reserva que estire la temporada.':
    'Without available water capacity the period comes out shorter than it really is: there is no storage to stretch the season.',
  'Con viento medio de {viento} m/s —arriba de los {umbral} m/s que marca FAO-56— la ecuación 52 tiende a quedarse corta.':
    'With a mean wind of {viento} m/s —above the {umbral} m/s FAO-56 sets— equation 52 tends to fall short.',
  'Con humedad relativa media de {rh} % FAO-56 anticipa que la ecuación 52 se pase para arriba.':
    'With a mean relative humidity of {rh} % FAO-56 expects equation 52 to overshoot.',
  'El panel de clima calcula la ETP con Hargreaves (FAO-56 ec. 52), que sólo necesita temperaturas, y la serie diaria trae Penman-Monteith, que usa además viento, humedad y radiación. FAO-56 presenta la 52 como alternativa cuando faltan esos datos, no como equivalente, y pide verificarla contra Penman-Monteith en cada región nueva. Esto es esa verificación, para este punto.':
    'The climate panel calculates PET with Hargreaves (FAO-56 eq. 52), which only needs temperatures, and the daily series comes with Penman-Monteith, which also uses wind, humidity and radiation. FAO-56 offers eq. 52 as an alternative when those data are missing, not as an equivalent, and asks for it to be checked against Penman-Monteith in each new region. This is that check, for this point.',
  'Las dos ETP difieren {pct} %. El balance de esta pantalla usa la de la serie diaria, que es la que tiene las cuatro variables; el déficit del panel de clima sale de la otra, y por eso los dos números no van a coincidir.':
    'The two PET figures differ by {pct} %. The balance on this screen uses the daily series one, which has all four variables; the deficit in the climate panel comes from the other, and that is why the two numbers will not match.',
  'El panel de clima trae la lluvia de una climatología mensual calibrada con pluviómetros, y este balance corre sobre la serie diaria del reanálisis. Son dos fuentes distintas para el mismo punto: que no coincidan es lo esperable; cuánto y para qué lado es el dato.':
    'The climate panel takes its rainfall from a monthly climatology calibrated with rain gauges, and this balance runs on the reanalysis daily series. They are two different sources for the same point: it is to be expected that they do not match; how much and which way is the information.',
  'El panel de clima trae la lluvia de una climatología mensual sin calibrar, y este balance corre sobre la serie diaria del reanálisis. Son dos fuentes distintas para el mismo punto: que no coincidan es lo esperable; cuánto y para qué lado es el dato.':
    'The climate panel takes its rainfall from an uncalibrated monthly climatology, and this balance runs on the reanalysis daily series. They are two different sources for the same point: it is to be expected that they do not match; how much and which way is the information.',
  'Las dos lluvias difieren {pct} % ({climatologia} mm contra {serie} mm). No es un redondeo: la aridez, la receptividad, el escurrimiento y la captación se calculan con la primera, y el período de crecimiento y las lluvias dependientes de esta pantalla, con la segunda.':
    'The two rainfall figures differ by {pct} % ({climatologia} mm against {serie} mm). It is not a rounding: aridity, carrying capacity, runoff and rainwater harvesting are calculated with the first, and the growing period and the dependable rainfall on this screen, with the second.',
  'Para el total anual pesa más la climatología: está anclada a pluviómetros, y el reanálisis no asimila observaciones de lluvia —su precipitación sale del pronóstico del modelo—. La serie diaria sigue siendo la que vale para lo que la climatología no tiene: la variabilidad entre años, las rachas secas y las tormentas de diseño.':
    'For the yearly total the climatology weighs more: it is anchored to rain gauges, and the reanalysis does not assimilate rainfall observations —its precipitation comes from the model\'s forecast—. The daily series is still the one that counts for what the climatology lacks: variability between years, dry spells and design storms.',
  'Ninguna de las dos está anclada a pluviómetros acá, así que la diferencia no tiene un lado preferido. Cargá el total de una estación cercana y la app recalibra la climatología con ese número.':
    'Neither of the two is anchored to rain gauges here, so the difference has no preferred side. Enter the total from a nearby station and the app recalibrates the climatology with that number.',
  'Mientras tanto, de qué lado conviene equivocarse depende de qué se esté dimensionando: para saber si el agua ALCANZA —reserva, receptividad, riego— la hipótesis prudente es la lluvia menor; para dimensionar lo que tiene que AGUANTAR el agua —vertedero, alcantarilla, desagües— es la mayor.':
    'Meanwhile, which side to err on depends on what is being sized: to find out whether there is ENOUGH water —storage, carrying capacity, irrigation— the prudent assumption is the lower rainfall; to size what has to WITHSTAND the water —spillway, culvert, drains— it is the higher one.',
  'El excedente es agua que el suelo ya no retiene, no agua que llegó a la napa ni al arroyo. El reparto entre escorrentía y percolación lo decide la infiltración y la pendiente, y lo calculan los motores de escorrentía de la app, con paso de tormenta y no mensual.':
    'The surplus is water the soil no longer holds, not water that reached the water table or the stream. The split between runoff and percolation is decided by infiltration and slope, and the app\'s runoff engines calculate it, storm by storm and not monthly.',
  'enero': 'January',
  'febrero': 'February',
  'marzo': 'March',
  'abril': 'April',
  'mayo': 'May',
  'junio': 'June',
  'julio': 'July',
  'agosto': 'August',
  'septiembre': 'September',
  'octubre': 'October',
  'noviembre': 'November',
  'diciembre': 'December',
  'Semiárido seco': 'Dry semi-arid',
  'Semiárido húmedo': 'Moist semi-arid',
  'Perhúmedo': 'Perhumid',

  // ── 2d-3 · El sol: el recurso y el control solar de las aberturas ───────────
  'Análisis solar': 'Solar analysis',
  'Agregá mojones al terreno para calcular el recurso solar.':
    'Add markers to the land to calculate the solar resource.',
  'Potencial solar: {nivel}': 'Solar potential: {nivel}',
  'Inclinación de panel estimada': 'Estimated panel tilt',
  'desde la horizontal, para el año': 'from the horizontal, for the whole year',
  'desde la horizontal, para el año · piso de 10° para que la lave la lluvia':
    'from the horizontal, for the whole year · minimum of 10° so the rain washes it',
  'Orientación óptima': 'Best orientation',
  'paneles, ventanas, invernáculos': 'panels, windows, greenhouses',
  'Horas de luz máx.': 'Max. daylight hours',
  'Horas de luz mín.': 'Min. daylight hours',
  '{mes} (solsticio de verano)': '{mes} (summer solstice)',
  '{mes} (solsticio de invierno)': '{mes} (winter solstice)',
  'Horas de luz diaria por mes': 'Daily daylight hours by month',
  '{mes}: {horas} h': '{mes}: {horas} h',
  'Datos solares mensuales': 'Monthly solar data',
  'Hs luz': 'Daylight h',
  'El. mediodia': 'Noon elev.',
  'Amanecer': 'Sunrise',
  'Usos óptimos del recurso solar': 'Best uses of the solar resource',
  'Arco solar en el mapa': 'Sun path on the map',
  'Trayectoria del sol para solsticios y equinoccios, proyectada sobre el terreno. Mostrá cuándo y dónde entra luz a cada punto del predio en distintas épocas del año.':
    'The sun\'s path at the solstices and equinoxes, projected over the land. It shows when and where light reaches each point of the site at different times of the year.',
  'Visible en el mapa ✓': 'Visible on the map ✓',
  'Ver en el mapa': 'Show on the map',
  'Cálculo astronómico puro basado en latitud ({lat}°). Radiación extraterrestre — no incluye nubosidad local.':
    'Purely astronomical calculation based on latitude ({lat}°). Extraterrestrial radiation — does not include local cloud cover.',
  'Muy alto': 'Very high',
  'Medio': 'Medium',
  'Zona de altísimo recurso solar. Condiciones excelentes para tecnologías solares.':
    'Area with a very high solar resource. Excellent conditions for solar technologies.',
  'Buen recurso solar todo el año. Viable para paneles FV y calentadores solares.':
    'Good solar resource all year. Viable for PV panels and solar water heaters.',
  'Recurso solar moderado. Inviernos con menor disponibilidad.':
    'Moderate solar resource. Less available in winter.',
  'Recurso solar limitado. Evaluar otras fuentes energéticas.':
    'Limited solar resource. Consider other energy sources.',
  'Secado solar de alimentos y semillas': 'Solar drying of food and seeds',
  'Calentador solar de agua (termotanque)': 'Solar water heater',
  'Paneles fotovoltaicos para autoconsumo': 'Photovoltaic panels for own use',
  'Invernadero solar pasivo con orientación N': 'Passive solar greenhouse facing N',
  'Diseño de espacios con ventanas al norte': 'Rooms designed with north-facing windows',
  'Paneles FV con seguidor o ángulo optimizado': 'PV panels with a tracker or optimised angle',
  'Cría de aves con aprovechamiento solar (pollos pastoriles)':
    'Poultry raised on sunlit range (pastured chickens)',

  // ── Las estaciones y los solsticios ─────────────────────────────────────────
  'Solsticio de invierno (21 dic)': 'Winter solstice (21 Dec)',
  'Solsticio de verano (21 jun)': 'Summer solstice (21 Jun)',
  'Solsticio de diciembre (21 dic)': 'December solstice (21 Dec)',
  'Solsticio de junio (21 jun)': 'June solstice (21 Jun)',
  'Verano': 'Summer',
  'Invierno': 'Winter',
  'Otoño': 'Autumn',
  'Primavera': 'Spring',
  'Equinoccio': 'Equinox',
  'Diciembre': 'December',
  'Junio': 'June',
  'Dic · Ene · Feb': 'Dec · Jan · Feb',
  'Mar · Abr · May': 'Mar · Apr · May',
  'Jun · Jul · Ago': 'Jun · Jul · Aug',
  'Sep · Oct · Nov': 'Sep · Oct · Nov',
  'Dic–Feb': 'Dec–Feb',
  'Mar–May': 'Mar–May',
  'Jun–Ago': 'Jun–Aug',
  'Sep–Nov': 'Sep–Nov',

  // ── La rosa de los vientos, nombre largo ────────────────────────────────────
  'Nornordeste': 'North-northeast',
  'Noreste': 'Northeast',
  'Estenordeste': 'East-northeast',
  'Este': 'East',
  'Estesudeste': 'East-southeast',
  'Sudeste': 'Southeast',
  'Sudsudeste': 'South-southeast',
  'Sudsudoeste': 'South-southwest',
  'Sudoeste': 'Southwest',
  'Oestesudoeste': 'West-southwest',
  'Oeste': 'West',
  'Oestenoroeste': 'West-northwest',
  'Noroeste': 'Northwest',
  'Nornoroeste': 'North-northwest',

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

  // ── 2d-5 · El embalse: cuánta agua guarda y cuánta tierra hay que mover ─────
  'El lado elegido no cae sobre datos de elevación.':
    'The chosen side does not fall on elevation data.',
  'La cuenca puede estar incompleta: la divisoria llega al límite del área analizada.':
    'The catchment may be incomplete: the drainage divide reaches the edge of the area analysed.',
  'No se pudo delinear la cuenca desde ese muro. Probá con otro lado.':
    'The catchment could not be delineated from that wall. Try another side.',
  'Error al calcular la cuenca. Reintentá.': 'Error calculating the catchment. Try again.',
  'Elegí un polígono cerrado.': 'Choose a closed polygon.',
  'Elegí de qué lado va el muro (paso 3).': 'Choose which side the wall goes on (step 3).',
  'No se pudo obtener la elevación del terreno.': 'The land\'s elevation could not be retrieved.',
  'El polígono no contiene suficientes datos de elevación.':
    'The polygon does not contain enough elevation data.',
  'Error al calcular el embalse.': 'Error calculating the storage.',
  'Calcular el embalse': 'Calculate the storage',
  'Cuánta agua guarda y cuánta tierra hay que mover: integra la elevación bajo el pelo de agua y dimensiona el muro.':
    'How much water it holds and how much earth has to be moved: it integrates the elevation below the water level and sizes the dam wall.',
  'Poné el espejo de agua en el mapa': 'Put the water surface on the map',
  'Dibujar espejo de agua': 'Draw the water body',
  'Los sitios sugeridos dejan un pin donde iría el muro: dibujá el espejo alrededor de ese pin, siguiendo las curvas de nivel.':
    'The suggested sites leave a pin where the wall would go: draw the water body around that pin, following the contour lines.',
  'Elegí cuál es': 'Choose which one it is',
  'Todavía no hay ningún polígono ni zona sobre el mapa. Cuando dibujes uno, aparece acá.':
    'There is no polygon or zone on the map yet. When you draw one, it shows up here.',
  'Elegí el polígono de la represa…': 'Choose the dam\'s polygon…',
  'Elegí de qué lado va el muro': 'Choose which side the wall goes on',
  'Primero elegí el polígono del espejo (paso 2).': 'First choose the water body polygon (step 2).',
  'Lado {n} · {largo} m · cota mínima {cota} m': 'Side {n} · {largo} m · lowest elevation {cota} m',
  'Lado {n} · {largo} m': 'Side {n} · {largo} m',
  'Lado {n}': 'Side {n}',
  'Lado {n}:': 'Side {n}:',
  'el que más agua deja': 'the one that stores most water',
  'el más bajo': 'the lowest',
  'Es el lado que vas a cerrar: el cuello de botella entre las laderas. Pasá el mouse por encima para verlo en el mapa.':
    'It is the side you are going to close: the bottleneck between the hillsides. Hover over it to see it on the map.',
  'Las cotas aparecen después de calcular, o si ya pasaste por Topografía.':
    'Elevations appear after calculating, or if you have already been through Topography.',
  '*m³/m³* es la relación de almacenamiento: agua embalsada sobre tierra movida, con el muro en los mínimos publicados y el vaso que encuentra el terreno. Es el mismo número que más abajo figura como «eficiencia del sitio», calculado antes de elegir. Por debajo de {umbral} el cierre se porta como una presa de ladera, que es la posición menos eficiente del paisaje.':
    '*m³/m³* is the storage ratio: water stored over earth moved, with the wall at the published minimums and the basin the terrain happens to give. It is the same number shown further down as “site efficiency”, calculated before choosing. Below {umbral} the closure behaves like a hillside dam, the least efficient position in the landscape.',
  'Por qué algunos lados no sirven': 'Why some sides do not work',
  'Primero elegí el polígono del espejo (paso 2)': 'First choose the water body polygon (step 2)',
  'Primero elegí el lado del muro (paso 3)': 'First choose the side for the wall (step 3)',
  'Calculando…': 'Calculating…',
  'Calcular embalse': 'Calculate storage',
  'Falta el espejo (paso 1).': 'The water body is missing (step 1).',
  'Falta elegir el polígono (paso 2).': 'You still have to choose the polygon (step 2).',
  'Falta elegir el lado del muro (paso 3).':
    'You still have to choose the side for the wall (step 3).',
  'Abrir': 'Open',
  'Borrar': 'Delete',
  'Ordenadas por agua embalsada sobre tierra movida: la primera es la que mejor paga el movimiento de suelo, que no siempre es la más grande. Abrir una repone sus parámetros y la vuelve a calcular.':
    'Sorted by water stored over earth moved: the first is the one that best repays the earthworks, which is not always the largest. Opening one restores its settings and calculates it again.',
  'Nivel de agua': 'Water level',
  'Mostrar el agua en': 'Show the water in',
  'Volumen agua': 'Water volume',
  'Área inundada': 'Flooded area',
  'Prof. máxima': 'Max. depth',
  'Prof. media': 'Mean depth',
  'Lado {lado}, vértice {vertice}': 'Side {lado}, vertex {vertice}',
  'Muro / terraplén': 'Wall / embankment',
  'Aguada / tajamar': 'Watering point / excavated dam',
  'Represa de ladera': 'Hillside dam',
  'Alto máx. / medio': 'Max. / mean height',
  'Base máx. / media': 'Max. / mean base',
  'Áng. interno': 'Inner angle',
  'Áng. externo': 'Outer angle',
  'Sección máx. / media': 'Max. / mean section',
  'Vol. terraplén': 'Fill vol.',
  'Movimiento de suelo, por partida': 'Earthworks, item by item',
  'Destape de la huella': 'Stripping of the footprint',
  'Suelo vegetal retirado bajo el muro. No va adentro del terraplén: se pudre y deja huecos. Se acopia.':
    'Topsoil removed from under the wall. It does not go into the embankment: it rots and leaves voids. It is stockpiled.',
  'Se excava bajo el eje hasta material firme, antes de empezar el muro.':
    'Dug under the centre line down to firm material, before starting the wall.',
  'Relleno arcilloso de la zanja': 'Clay backfill of the trench',
  'Arcilla compactada en capas, para que el agua no se vaya por debajo del muro.':
    'Clay compacted in layers, so that water does not escape under the wall.',
  'Núcleo impermeable': 'Impervious core',
  'La tierra más profunda y arcillosa del préstamo, al centro de la contención.':
    'The deepest, most clayey earth from the borrow area, at the centre of the wall.',
  'Espaldones': 'Shoulders',
  'La tierra de profundidad media hace el cuerpo de los dos taludes.':
    'Earth from medium depth makes up the body of both batters.',
  'Revestimiento del talud externo': 'Covering of the outer batter',
  'El suelo vegetal del destape, devuelto sobre la cara de aguas abajo para que agarre pasto.':
    'The topsoil from the stripping, put back on the downstream face so that grass takes hold.',
  'Ancho de corona': 'Crest width',
  'Largo del muro (m)': 'Wall length (m)',
  'Talud interno · lado del agua (H:1V)': 'Inner batter · water side (H:1V)',
  'Talud externo · lado seco (H:1V)': 'Outer batter · dry side (H:1V)',
  'Taludes sugeridos {interno}:1 aguas arriba y {externo}:1 aguas abajo.':
    'Suggested batters {interno}:1 upstream and {externo}:1 downstream.',
  'Material según el suelo del sitio:': 'Material according to the site\'s soil:',
  'Sin dato de suelo cargado: se asume una mezcla areno-arcillosa. Cargá el suelo (pestaña Suelo) para afinarlo.':
    'No soil data loaded: a sand-clay mix is assumed. Load the soil (Soil tab) to refine it.',
  'Volver a la geometría que sugiere el criterio': 'Go back to the geometry the criterion suggests',
  '{relacion} m³ de agua por m³ de tierra movida es la eficiencia de una presa de ladera, que es la posición menos eficiente del paisaje. Vale la pena probar otro emplazamiento antes que afinar este muro.':
    '{relacion} m³ of water per m³ of earth moved is the efficiency of a hillside dam, the least efficient position in the landscape. It is worth trying another location before fine-tuning this wall.',
  'Balance de tierra': 'Earth balance',
  'Compactado en obra': 'Compacted in place',
  'A excavar (banco)': 'To be excavated (bank)',
  'Agua que gana el vaso': 'Water gained by the basin',
  'Baja el fondo': 'Lowers the bed',
  'Replanteo del muro': 'Stake-out of the wall',
  'Esto no es el plano en forma de tabla: es el papel con el que se pasa el plano al suelo. Trae dónde va cada estaca del eje del coronamiento, qué mojón de referencia la gobierna y cuánto relleno hay que levantar en cada una, medido desde ese mojón. Las estacas de talud no están: salen de la sección y de la altura de cada estación, no de la progresiva.':
    'This is not the plan in table form: it is the sheet used to take the plan to the ground. It gives where each stake on the crest centre line goes, which reference marker governs it and how much fill has to be raised at each one, measured from that marker. The batter stakes are not here: they come from the section and the height at each station, not from the chainage.',
  'El perfil del terreno bajo el eje tenía {huecos} de {muestras} muestras sin dato en el modelo de elevación, y alguna en un extremo del eje. Se rellenaron por interpolación para que el perfil siga alineado con el eje, pero donde el hueco toca un estribo la cota de ese estribo es supuesta.':
    'The ground profile under the centre line had {huecos} of {muestras} samples with no data in the elevation model, some at one end of the line. They were filled by interpolation so that the profile stays aligned with the centre line, but where the gap touches an abutment the elevation of that abutment is assumed.',
  'El perfil del terreno bajo el eje tenía {huecos} de {muestras} muestras sin dato en el modelo de elevación. Se rellenaron por interpolación para que el perfil siga alineado con el eje.':
    'The ground profile under the centre line had {huecos} of {muestras} samples with no data in the elevation model. They were filled by interpolation so that the profile stays aligned with the centre line.',
  'Cuenca de aporte': 'Contributing catchment',
  'Muro: *lado {n}*': 'Wall: *side {n}*',
  '(el más bajo)': '(the lowest)',
  'Delineando cuenca…': 'Delineating catchment…',
  'Calcular cuenca desde el muro': 'Calculate the catchment from the wall',
  'Área de cuenca': 'Catchment area',
  'Recorrido flujo': 'Flow path',
  'Guardada como «{nombre}»': 'Saved as “{nombre}”',
  'Guardar esta represa': 'Save this dam',
  'Todavía no hay embalse calculado. Andá a *{pestana}*, dibujá el espejo de agua y calculalo: con eso se llena esta pestaña.':
    'No storage calculated yet. Go to *{pestana}*, draw the water body and calculate it: that fills in this tab.',
  'Cálculo de embalse': 'Storage calculation',
  'Cobertura de la cuenca': 'Catchment cover',
  'Como el predio (falta Cobertura)': 'Same as the site (Land cover missing)',
  'Como el predio (satélite)': 'Same as the site (satellite)',
  'Cuenca aporte (ha)': 'Contributing catchment (ha)',
  'Coef. escorrentía': 'Runoff coef.',
  'Infiltr. (mm/día)': 'Infiltr. (mm/day)',
  'Hacienda que bebe de acá': 'Livestock drinking from here',
  'Es el mismo rodeo que usa Producción: lo que cambies acá se ve allá, y al revés.':
    'It is the same herd used in Production: what you change here shows there, and the other way round.',
  'Aguanta todo el año': 'Lasts all year',
  'No cubre la demanda': 'Does not meet the demand',
  '{meses} mes(es) con déficit': '{meses} month(s) with a deficit',
  'déficit': 'deficit',
  'Aporte anual': 'Annual inflow',
  'Demanda anual': 'Annual demand',
  'Evaporación anual': 'Annual evaporation',
  'Infiltración anual': 'Annual infiltration',
  'Derrame anual': 'Annual spill',
  'Demanda mensual': 'Monthly demand',
  'coeficiente de escorrentía': 'runoff coefficient',
  'varía entre *0,65* mientras el agua se calienta y *1,25* cuando devuelve el calor, porque un embalse hondo en clima templado guarda la radiación de una estación para la otra.':
    'varies between *0.65* while the water warms up and *1.25* when it gives the heat back, because a deep storage in a temperate climate carries radiation over from one season to the next.',
  'acá es *{factor}* todo el año.': 'here it is *{factor}* all year.',
  '¿Qué es un talud «H:1V»?': 'What is an “H:1V” batter?',
  'Interno · {talud}:1': 'Inner · {talud}:1',
  'lado del agua': 'water side',
  'ocupa {ancho} m de ancho con {alto} m de alto':
    'takes up {ancho} m of width with {alto} m of height',
  'Externo · {talud}:1': 'Outer · {talud}:1',
  'lado seco': 'dry side',
  'El interno va siempre más tendido. Está saturado, le pega el oleaje y la condición que lo hace deslizar es el *vaciado rápido*: cuando la represa baja de golpe, el agua que quedó adentro del terraplén empuja hacia afuera y ya no está la del vaso sosteniéndola. Parar ese talud para ahorrar tierra es donde se rompen los muros.':
    'The inner one is always flatter. It is saturated, waves hit it, and what makes it slide is *rapid drawdown*: when the dam drops suddenly, the water left inside the embankment pushes outwards and the water in the basin is no longer there to hold it. Steepening that batter to save earth is where dam walls fail.',
  'El agua de esta hacienda': 'The water for this livestock',
  'Mes de más calor ({mes})': 'Hottest month ({mes})',
  'Mes de menos': 'Lowest month',
  'El consumo sale de la *temperatura media de cada mes* y no de un litraje fijo por cabeza: entre el mes más fresco y el más caluroso hay *{diferencia}* de diferencia. A {grados} °C este rodeo toma {litros} L por día.':
    'Consumption comes from the *mean temperature of each month* and not from a fixed number of litres per head: between the coolest and the hottest month there is a difference of *{diferencia}*. At {grados} °C this herd drinks {litros} L a day.',
  'Sin clima cargado el consumo queda en el valor declarado de cada categoría, igual todo el año. Calculá el clima del predio y pasa a salir de la temperatura de cada mes.':
    'With no climate loaded, consumption stays at the declared value for each category, the same all year. Calculate the site\'s climate and it will come from each month\'s temperature.',
  'Llegan al agua': 'They come to the water',
  'todo junto': 'all together',
  'de a poco': 'a few at a time',
  'Beben a la vez': 'Drinking at once',
  'Caudal de pico': 'Peak flow',
  'Es el caudal que elige el diámetro del caño y el tamaño del bebedero, y *no es el consumo diario dividido 24*: así daría {cuanto}. «De a poco» vale cuando hay agua en cada potrero y ningún animal camina más de {umbral} m hasta ella; si el bebedero es uno solo y lejos, llegan juntos y se pelean el acceso.':
    'It is the flow rate that decides the pipe diameter and the trough size, and *it is not the daily consumption divided by 24*: that would give {cuanto}. “A few at a time” holds when there is water in every paddock and no animal walks more than {umbral} m to it; if there is a single trough far away, they arrive together and fight for access.',
  '{veces} veces menos': '{veces} times less',
  'mucho menos': 'much less',
  'El mes más caluroso pasa los 32 °C, que es donde termina la tabla: arriba de ahí el valor queda acotado y puede quedar corto.':
    'The hottest month goes above 32 °C, which is where the table ends: beyond that the value is capped and may fall short.',
  'de dónde salen estos números': 'where these numbers come from',
  'Caudal y bebedero:': 'Flow rate and trough:',

  // ── 2d-7 · La reserva de agua del predio ────────────────────────────────────
  'Represa': 'Dam',
  'Espejo al aire: evapora e infiltra todos los días, llueva o no. El volumen y el espejo salen del vaso que calcula la pestaña Represas.':
    'Open water surface: it evaporates and infiltrates every day, rain or no rain. The volume and the water surface come from the basin calculated in the Dams tab.',
  'Tajamar': 'Excavated dam',
  'Igual que una represa pero más somero, así que la relación espejo/volumen es peor y pierde proporcionalmente más.':
    'Same as a dam but shallower, so the surface-to-volume ratio is worse and it loses proportionally more.',
  'Aguada / bebedero': 'Watering point / trough',
  'Volumen chico y al aire. Casi nunca es reserva: es el punto de entrega. Si se cuenta como reserva, la autonomía sale optimista.':
    'Small volume, open to the air. It is hardly ever a reserve: it is the delivery point. If it is counted as a reserve, the autonomy comes out optimistic.',
  'Cisterna tapada': 'Covered cistern',
  'Ecocisterna': 'Eco-cistern',
  'Tanque': 'Tank',
  'Tapada: no evapora. Por eso el mismo metro cúbico rinde más días acá que en una represa.':
    'Covered: it does not evaporate. That is why the same cubic metre lasts more days here than in a dam.',
  'Se cuenta como cerrada: la cubierta vegetal o el sustrato cortan la evaporación libre. Lo que acequia no sabe es cuánta agua retiene el propio sustrato y no devuelve.':
    'It is counted as closed: the plant cover or the substrate cuts off free evaporation. What acequia does not know is how much water the substrate itself holds and does not give back.',
  'Cerrado. El volumen útil es el que queda sobre la salida, no el del tanque.':
    'Closed. The usable volume is what lies above the outlet, not the tank\'s.',
  'Naciente': 'Spring',
  'Caudal, no volumen. Sólo cuenta en la crisis si se midió en la época seca.':
    'A flow rate, not a volume. It only counts in a crisis if it was measured in the dry season.',
  'Vertiente': 'Hillside spring',
  'Caudal, no volumen. Es la fuente que más se sobreestima: la medición de primavera no vale para febrero.':
    'A flow rate, not a volume. It is the most overestimated source: a measurement taken at the end of the rains does not hold at the peak of the dry season.',
  'Pozo': 'Well',
  'Caudal, no volumen. Acá se toma el caudal declarado; acequia no sabe si el acuífero lo sostiene bombeando todos los días.':
    'A flow rate, not a volume. The declared flow rate is used here; acequia does not know whether the aquifer sustains it with pumping every day.',
  'Almacenaje al aire': 'Open storage',
  'Almacenaje cerrado': 'Closed storage',
  'Caudal': 'Flow rate',
  '¿Alcanza el agua?': 'Is there enough water?',
  'racha de {dias} días': '{dias}-day dry spell',
  'La reserva aguanta los *{racha} días* de racha seca y bastante más.':
    'The reserve lasts the *{racha} days* of dry spell and a good deal more.',
  'La reserva aguanta los *{racha} días* de racha seca y da para *{dias} días*.':
    'The reserve lasts the *{racha} days* of dry spell and stretches to *{dias} days*.',
  'La reserva aguanta *1 día* y la racha seca de este predio es de *{racha}*.':
    'The reserve lasts *1 day* and this site\'s dry spell is *{racha}* days.',
  'La reserva aguanta *{dias} días* y la racha seca de este predio es de *{racha}*.':
    'The reserve lasts *{dias} days* and this site\'s dry spell is *{racha}* days.',
  'Faltan {dias} días de reserva. Eso se cubre con más volumen, con menos espejo por metro cúbico —un vaso más hondo pierde menos— o bajando la demanda del período seco.':
    'The reserve is {dias} days short. That is covered with more volume, with less water surface per cubic metre —a deeper basin loses less— or by lowering demand in the dry period.',
  'Al terminar la racha quedarían *{m3} m³* útiles.':
    'At the end of the dry spell *{m3} m³* of usable water would be left.',
  'Se consume': 'Used',
  'm³ el día pico': 'm³ on the peak day',
  'Se pierde': 'Lost',
  'm³ el primer día': 'm³ on the first day',
  'Entra firme': 'Firm inflow',
  'm³ por día': 'm³ per day',
  'El espejo pierde más de lo que consume todo el predio. Acá la autonomía no se arregla gastando menos: se arregla tapando la reserva o haciéndola más honda.':
    'The water surface loses more than the whole site uses. Here autonomy is not fixed by using less: it is fixed by covering the reserve or making it deeper.',
  'La autonomía no es el volumen dividido por el consumo.':
    'Autonomy is not the volume divided by the consumption.',
  'Dividir los *{util} m³* útiles por los *{demanda} m³* que se consumen por día daría *{ingenua} días*, y es optimista: deja afuera la evaporación del espejo y la infiltración del vaso, que son superficie por lámina y no dependen de cuánta agua haya debajo.':
    'Dividing the *{util} m³* of usable water by the *{demanda} m³* used per day would give *{ingenua} days*, and that is optimistic: it leaves out evaporation from the water surface and infiltration from the basin, which are area times depth and do not depend on how much water lies below.',
  'Con *{espejo} m²* de espejo al aire y la ETP de {mes}, el primer día se van *{perdida} m³* sin que nadie abra una canilla.':
    'With *{espejo} m²* of open water surface and the PET of {mes}, on the first day *{perdida} m³* are gone without anyone opening a tap.',
  'Con *{espejo} m²* de espejo al aire, el primer día se van *{perdida} m³* sin que nadie abra una canilla.':
    'With *{espejo} m²* of open water surface, on the first day *{perdida} m³* are gone without anyone opening a tap.',
  'La pérdida baja a medida que el espejo se encoge, y por eso la cuenta va día por día.':
    'The loss falls as the water surface shrinks, and that is why the sum is done day by day.',
  'Gastar primero la reserva al aire da 1 día más, con la misma agua.':
    'Using the open reserve first gives 1 more day, with the same water.',
  'Gastar primero la reserva al aire da {dias} días más, con la misma agua.':
    'Using the open reserve first gives {dias} more days, with the same water.',
  'El litro que queda en una represa abierta se evapora en parte; el que queda en una cisterna, no. Así que el orden de uso cambia el resultado sin cambiar el agua: gastando primero el espejo aguanta *{abierto}* días y guardándolo para el final, *{cerrado}*. La cuenta de arriba usa el orden que rinde más, así que supone que el manejo se hace así.':
    'A litre left in an open dam partly evaporates; one left in a cistern does not. So the order of use changes the result without changing the water: using the open water first it lasts *{abierto}* days, and keeping it for last, *{cerrado}*. The sum above uses the order that yields most, so it assumes the water is managed that way.',
  'Ocultar el vaciado día por día': 'Hide the day-by-day drawdown',
  'Ver el vaciado día por día': 'See the day-by-day drawdown',
  'Día': 'Day',
  'Queda': 'Left',
  'Evap.': 'Evap.',
  'Infiltr.': 'Infiltr.',
  'Consumo': 'Consumption',
  'Cargá abajo las fuentes de agua del predio —las represas que ya diseñaste, las cisternas, y las nacientes o pozos con su caudal— y acá aparece cuántos días aguantan la racha seca de este lugar.':
    'Enter the site\'s water sources below —the dams you have already designed, the cisterns, and the springs or wells with their flow rate— and this shows how many days they last through this place\'s dry spell.',
  'No hay demanda declarada ni pérdidas, así que la autonomía no es un número grande: es una pregunta sin plantear. Cargá los consumos en Captación.':
    'There is no declared demand and there are no losses, so the autonomy is not a large number: it is a question not yet asked. Enter the consumption in Harvesting.',
  'Falta la racha seca medida. Traé los extremos climáticos desde Clima.':
    'The measured dry spell is missing. Bring in the climate extremes from Climate.',
  '¿Contra qué racha seca se compara?': 'Which dry spell is it compared against?',
  'Lo que el predio consume': 'What the site uses',
  '{total} L/día · pico {pico}': '{total} L/day · peak {pico}',
  'Todavía no hay ningún consumo declarado. Sale solo de tres lados: los consumos de *{captacion}*, el rodeo de *{produccion}* y la lámina de *{riego}*. Lo que cargues allá aparece acá sin volver a escribirlo.':
    'No consumption has been declared yet. It comes on its own from three places: the consumption in *{captacion}*, the herd in *{produccion}* and the irrigation depth in *{riego}*. Whatever you enter there shows up here without typing it again.',
  '{litros} L/día': '{litros} L/day',
  'pico {litros} L/día en {mes}': 'peak {litros} L/day in {mes}',
  'pico {litros} L/día': 'peak {litros} L/day',
  'La red de servicios.': 'The utility network.',
  'El caudal de una traza es un caudal de diseño del caño y no un consumo: no se suma a lo de arriba.':
    'The flow rate of a route is a design flow for the pipe and not a consumption: it is not added to the figure above.',
  'Hay 1 represa dimensionada que todavía no está en el inventario de abajo.':
    'There is 1 sized dam that is not yet in the inventory below.',
  'Hay {cuantas} represas dimensionadas que todavía no están en el inventario de abajo.':
    'There are {cuantas} sized dams that are not yet in the inventory below.',
  'Traer {cuales}': 'Bring in {cuales}',
  'Entra el volumen y el espejo que calculó Represas. El *volumen muerto* hay que ponerlo a mano: es la lámina que no se puede usar y sale de la misma pestaña.':
    'The volume and water surface calculated in Dams are brought in. The *dead storage* has to be entered by hand: it is the depth that cannot be used, and it comes from the same tab.',
  'Las fuentes del predio': 'The site\'s sources',
  'Al aire': 'Open',
  'm³ útiles · {espejo} m² de espejo': 'usable m³ · {espejo} m² of water surface',
  'Tapado': 'Covered',
  'm³ útiles · no evapora': 'usable m³ · does not evaporate',
  'sin medir en la seca': 'not measured in the dry season',
  '{caudal} L/min': '{caudal} L/min',
  '{m3} m³ útiles · {espejo} m² de espejo': '{m3} m³ usable · {espejo} m² of water surface',
  '{m3} m³ útiles': '{m3} m³ usable',
  'Volumen muerto': 'Dead storage',
  'Este caudal se midió *en la época seca*. Sin esto no entra en la cuenta de autonomía: lo que da en primavera no dice nada de febrero.':
    'This flow rate was measured *in the dry season*. Without that it does not enter the autonomy sum: what it gives in the wet months says nothing about the driest one.',
  'Agregar': 'Add',
  'Ingresos y egresos, por trimestre': 'Inflows and outflows, by quarter',
  'Trimestre': 'Quarter',
  'Lluvia': 'Rainfall',
  'Caudal firme': 'Firm flow',
  'Egreso': 'Outflow',
  'Todo en m³. Un trimestre negativo no es un problema por sí mismo: es lo que la reserva tiene que cubrir, y es exactamente para eso que existe. El problema aparece cuando la suma del año no cierra, o cuando el déficit de un trimestre supera lo guardado.':
    'All in m³. A negative quarter is not a problem in itself: it is what the reserve has to cover, and it is exactly what it is there for. The problem appears when the year does not add up, or when one quarter\'s deficit exceeds what is stored.',
  'Hay trimestres cuyo saldo positivo supera todo lo que el predio puede guardar ({util} m³). Un caudal que pasa no es agua almacenada: lo que no entra en la reserva sigue de largo, así que ese sobrante no se acumula para el trimestre siguiente. Para aprovecharlo hay que agrandar el almacenaje o usarlo cuando pasa.':
    'There are quarters whose positive balance exceeds everything the site can store ({util} m³). A flow that passes through is not stored water: whatever does not fit in the reserve carries on, so that surplus does not build up for the next quarter. To make use of it, enlarge the storage or use the water as it passes.',
  'La columna de caudal cuenta sólo lo medido en la seca. Declarado hay {declarado} m³/día y firme {firme}.':
    'The flow column counts only what was measured in the dry season. Declared: {declarado} m³/day; firm: {firme}.',
  'Lo que hay que saber antes de creerle': 'What to know before trusting it',
  'Traer el clima': 'Bring in the climate',
  'Este panel no calcula nada nuevo.': 'This panel calculates nothing new.',
  'La autonomía no es volumen sobre consumo.': 'Autonomy is not volume over consumption.',
  'La evaporación y la infiltración son superficie por lámina: no les importa cuánta agua haya abajo. En una represa somera de verano pueden superar la demanda de todo el predio, y una cuenta que las ignora da un número grande y equivocado del lado peligroso.':
    'Evaporation and infiltration are area times depth: they do not care how much water lies below. In a shallow dam in summer they can exceed the demand of the whole site, and a sum that ignores them gives a large number that is wrong on the dangerous side.',
  'El volumen útil no es el volumen.': 'The usable volume is not the volume.',
  'Esa lámina permanente no es reserva: es lo que tiene que seguir habiendo para que la represa no se arruine. La pestaña Represas calcula cuánta pide este clima.':
    'That permanent depth is not a reserve: it is what must always be there so the dam does not fail. The Dams tab calculates how much this climate calls for.',
  'Una naciente no es firme hasta que se mide en la seca.':
    'A spring is not firm until it is measured in the dry season.',
  'Es la fuente que más se sobreestima, y el error va del lado caro: se dimensiona la reserva contando con un caudal que en febrero no está. Medirla es barato —un balde de volumen conocido y un reloj— y hay que hacerlo dos veces en la parte seca del año.':
    'It is the most overestimated source, and the error falls on the expensive side: the reserve is sized counting on a flow that is not there in the driest month. Measuring it is cheap —a bucket of known volume and a watch— and it has to be done twice in the dry part of the year.',
  'El período de diseño sale del dato.': 'The design period comes from the data.',
  'La ETP que se usa.': 'The PET that is used.',
  'Lo que este panel no sabe.': 'What this panel does not know.',
  'No modela la napa que puede alimentar un vaso ni la que puede vaciarlo, no sabe la calidad del agua —dos represas con el mismo volumen pueden no servir para lo mismo—, no considera la pérdida en la conducción entre la fuente y el punto de uso, y toma el espejo proporcional al llenado, que es la misma aproximación de la simulación anual de la represa.':
    'It does not model the groundwater that may feed a basin or drain it, it does not know the water quality —two dams with the same volume may not serve the same purpose—, it does not count conveyance losses between the source and the point of use, and it takes the water surface as proportional to how full it is, the same approximation as in the dam\'s yearly simulation.',
  'Los consumos por categoría y la captación por superficie salen de la pestaña Captación, con sus propias fuentes publicadas.':
    'Consumption by category and harvesting by surface come from the Harvesting tab, with their own published sources.',
  'Las fuentes cargadas acá se guardan con el proyecto. La autonomía se recalcula al abrirlo, porque depende del clima y de la captación: guardar el número sería guardar una conclusión vieja.':
    'The sources entered here are saved with the project. The autonomy is recalculated when it is opened, because it depends on the climate and on the harvesting: saving the number would mean saving an old conclusion.',

  // ── 2d-10 · Los criterios publicados de la represa ──────────────────────────
  'Criterios publicados del muro y del vaso': 'Published criteria for the wall and the basin',
  'A qué cota se construye la corona': 'What elevation the crest is built to',
  'Entre el pelo de agua normal y la corona hay *tres* cosas apiladas, no una. AH-590 define la revancha como la distancia entre el pelo de agua *con el vertedero descargando a su carga de diseño* y la corona *después de todo el asentamiento*. acequia sumaba sólo la revancha.':
    'Between the normal water level and the crest there are *three* things stacked up, not one. AH-590 defines freeboard as the distance between the water level *with the spillway discharging at its design head* and the crest *after all settlement*. acequia used to add only the freeboard.',
  'Cresta del vertedero': 'Spillway sill',
  'nivel normal': 'normal level',
  '+ carga de la crecida sobre el vertedero': '+ flood head over the spillway',
  '= pelo de agua con la crecida pasando': '= water level with the flood passing',
  '+ revancha': '+ freeboard',
  'mínimo {m} m por el largo del vaso': 'minimum {m} m for the length of the basin',
  '= corona, ya asentada': '= crest, already settled',
  '+ sobrealto por asentamiento ({pct} %)': '+ settlement allowance ({pct} %)',
  '= corona como se construye': '= crest as built',
  'Carga sobre el vertedero (m)': 'Head over the spillway (m)',
  'Es cuánto deja subir el agua el vertedero cuando pasa la crecida de diseño: una decisión de obra, no un dato del predio. La pestaña *{cuenca}* calcula el ancho de vertedero que hace falta para esa carga y para el caudal de pico de la cuenca de aporte, así que los dos números van juntos: más carga, vertedero más angosto y muro más alto.':
    'It is how far the spillway lets the water rise when the design flood passes: a construction decision, not something the site imposes. The *{cuenca}* tab calculates the spillway width needed for that head and for the peak flow of the contributing catchment, so the two numbers go together: more head, a narrower spillway and a higher wall.',
  'Terraplén compactado en capas con rodillo': 'Embankment compacted in layers with a roller',
  'Con rodillo y control de humedad el sobrealto baja al {pct} %.':
    'With a roller and moisture control the settlement allowance falls to {pct} %.',
  'Sin rodillo el sobrealto es del {pct} %, que es lo que el manual asume para casi toda represa de predio: «Most pond dams less than 20 feet high, however, are not rolled fill».':
    'Without a roller the settlement allowance is {pct} %, which is what the manual assumes for almost every small dam: “Most pond dams less than 20 feet high, however, are not rolled fill”.',
  'Cuánta agua permanente pide este clima': 'How much permanent water this climate calls for',
  'Pide': 'Needs',
  'Tiene': 'Has',
  'profundidad máxima': 'maximum depth',
  'El vaso llega a los {pide} m que la tabla pide para un clima {clima}. No es la profundidad media: es que haya un sector hondo que no se seque.':
    'The basin reaches the {pide} m the table asks for in a {clima} climate. It is not the mean depth: it means there is a deep area that does not dry out.',
  'El vaso se queda en {tiene} m y la tabla pide {pide} m de agua permanente para este clima. Un vaso más chato no es sólo menos agua: la lámina que queda se calienta, se evapora más rápido y se termina antes de la punta seca. Subir la cota o profundizar el sector del muro es lo que lo arregla.':
    'The basin stops at {tiene} m and the table asks for {pide} m of permanent water for this climate. A shallower basin is not just less water: the depth that remains warms up, evaporates faster and runs out before the driest point. Raising the water level or deepening the area by the wall is what fixes it.',
  'La evaporación del espejo no es la ETP': 'Evaporation from the water surface is not PET',
  'Profundidad media': 'Mean depth',
  'Factor sobre la ETP': 'Factor on PET',
  'Lámina evaporada al año': 'Depth evaporated per year',
  'Sobre el espejo lleno': 'Over the full water surface',
  'Es el *{pct} %* de lo embalsado, en un año, si el espejo se mantuviera lleno.':
    'It is *{pct} %* of what is stored, in a year, if the water surface stayed full.',
  'Con una fracción así la evaporación deja de ser una corrección y pasa a ser el problema de diseño: el mismo volumen en un vaso más angosto y más hondo pierde bastante menos.':
    'At a fraction like that, evaporation stops being a correction and becomes the design problem: the same volume in a narrower, deeper basin loses a good deal less.',
  'La simulación anual lo reparte mes a mes y lo descuenta sobre el espejo que haya en cada momento, no sobre el lleno.':
    'The yearly simulation spreads it month by month and takes it off the water surface there is at each moment, not off the full one.',
  'Sin clima cargado no hay ETP mensual: el factor se informa igual, pero la lámina evaporada sale de la pestaña Clima.':
    'With no climate loaded there is no monthly PET: the factor is reported anyway, but the depth evaporated comes from the Climate tab.',
  'El terraplén que se construye': 'The embankment that gets built',
  'De proyecto': 'As designed',
  'Total compactado en obra': 'Total compacted in place',
  'El sobrealto no es lo mismo que el factor de contracción, que ya estaba: ése dice cuánta tierra en banco hay que mover para dejar un metro cúbico compactado. Éste dice que el muro terminado es más grande que el dibujado, porque la fundación cede. El ejemplo de cómputo del manual cierra así: 7.029 yd³ + 10 % = 7.732 yd³.':
    'The settlement allowance is not the same as the shrinkage factor, which was already there: that one says how much bank earth has to be moved to leave one compacted cubic metre. This one says the finished wall is larger than the one drawn, because the foundation yields. The manual\'s worked example closes like this: 7,029 yd³ + 10 % = 7,732 yd³.',
  'Zanja de anclaje': 'Cut-off trench',
  'fondo {fondo} m · boca {boca} m · {talud}:1': 'bottom {fondo} m · top {boca} m · {talud}:1',
  '{capas} capas': '{capas} layers',
  'El fondo no baja de {m} m —8 pies, ancho de hoja de topadora— porque más angosto no se puede compactar, y una zanja sin compactar es un camino para el agua: exactamente lo que vino a cortar. El relleno va en capas de 23 cm, que es lo que una pasada de compactador densifica de verdad.':
    'The bottom is never less than {m} m —8 feet, the width of a bulldozer blade— because anything narrower cannot be compacted, and an uncompacted trench is a path for water: exactly what it was meant to cut off. The backfill goes in 23 cm layers, which is what one compactor pass really densifies.',
  'Muro, revancha, asentamiento, zanja y profundidad útil:':
    'Wall, freeboard, settlement, trench and usable depth:',
  'Los mínimos de corona salen de «Top width and alignment», los taludes del cuadro 16, la revancha y el asentamiento de «Freeboard» y «Settlement allowance», la zanja de «Cutoffs» y la profundidad de agua de la figura 12.':
    'The minimum crest widths come from “Top width and alignment”, the batters from table 16, the freeboard and settlement from “Freeboard” and “Settlement allowance”, the trench from “Cutoffs” and the water depth from figure 12.',
  'Evaporación del espejo:': 'Evaporation from the water surface:',
  'La correspondencia entre las bandas de humedad de la figura 12 y las clases de aridez que calcula acequia es nuestra: los nombres coinciden pero las dos clasificaciones no se definen igual, así que donde hay duda se toma el extremo profundo.':
    'The match between the moisture bands of figure 12 and the aridity classes acequia calculates is ours: the names agree but the two classifications are not defined alike, so where there is doubt the deeper end is taken.',
  'Comparar candidatos por cota': 'Compare candidates by elevation',
  'El archivo los ordena por agua sobre tierra movida. Acá se agrega la otra mitad: cuánta de esa agua se evapora en el año, que depende del *espejo* y no del volumen. Para el mismo volumen conviene el vaso concentrado, porque la evaporación se cobra por metro cuadrado y el almacenamiento se paga por metro cúbico.':
    'The archive sorts them by water over earth moved. Here the other half is added: how much of that water evaporates in the year, which depends on the *water surface* and not on the volume. For the same volume a compact basin is better, because evaporation is charged per square metre and storage is paid for per cubic metre.',
  'Movimiento de suelo (por m³)': 'Earthworks (per m³)',
  'El precio lo pone el usuario: cuánto cuesta mover un metro cúbico depende de la máquina, la distancia y el país, y eso no hay fuente que lo publique. Lo que sí es transferible es el número de al lado, *metros cúbicos de tierra por metro cúbico de agua*, que compara dos emplazamientos sin pasar por la moneda.':
    'You set the price: what it costs to move a cubic metre depends on the machine, the distance and the country, and no source publishes that. What does carry over is the number beside it, *cubic metres of earth per cubic metre of water*, which compares two locations without going through the currency.',

  // ── 2d-14 · Las zanjas de infiltración ──────────────────────────────────────
  'Primero calculá la topografía del predio para trazar los swales sobre las curvas de nivel.':
    'First calculate the site\'s topography to lay out the swales along the contour lines.',
  'Ir a Topografía': 'Go to Topography',
  'Cargar Clima': 'Load Climate',
  'Cargar Suelo': 'Load Soil',
  'Tormenta de diseño': 'Design storm',
  'Recurrencia {T} años (T{T})': 'Return period {T} years (T{T})',
  'Cada cuánto se espera una lluvia así. T10 es el estándar para obras rurales de conservación.':
    'How often a rainfall like this is expected. T10 is the standard for rural conservation works.',
  'Calculado del predio (referencia)': 'Calculated for the site (reference)',
  'Calculado de tu predio': 'Calculated from your site',
  'CN compuesto': 'Composite CN',
  'grupo {grupo} (asumido)': 'group {grupo} (assumed)',
  'grupo {grupo}': 'group {grupo}',
  'mm de lluvia': 'mm of rainfall',
  'T{T} en 24 h': 'T{T} in 24 h',
  'coef. escorrentía': 'runoff coef.',
  'escurren {mm} mm': '{mm} mm run off',
  'CN ponderado por cobertura: {lista}': 'CN weighted by land cover: {lista}',
  'Ajustar a mano': 'Adjust by hand',
  'Volver a los valores calculados': 'Go back to the calculated values',
  'Dónde trazar': 'Where to lay them out',
  'Cada ladera pide su propia separación: cuanto más empinada, más rápido y más agua escurre, así que las zanjas van más juntas. Podés marcar varias parcelas y se trazan todas de una vez, cada una con su criterio.':
    'Each hillside calls for its own spacing: the steeper it is, the faster and the more water runs off, so the ditches go closer together. You can mark several parcels and they are all laid out at once, each with its own criterion.',
  'Profundidad máxima de zanja': 'Maximum ditch depth',
  'Tope constructivo, igual para todas las parcelas. Más de 1 m pide entibado y se vuelve peligroso de mantener.':
    'Construction limit, the same for all parcels. More than 1 m calls for shoring and becomes dangerous to maintain.',
  'Lluvia de diseño (evento)': 'Design rainfall (event)',
  'Automático sería {mm} mm (T{T} de tu clima).':
    'Automatic would be {mm} mm (T{T} of your climate).',
  'Coeficiente de escorrentía': 'Runoff coefficient',
  'Automático sería {coef} (SCS-CN {cn} sobre {mm} mm).':
    'Automatic would be {coef} (SCS-CN {cn} on {mm} mm).',
  'Generar y dimensionar ({cuantas} parcelas)': 'Generate and size ({cuantas} parcels)',
  'Generar y dimensionar swales': 'Generate and size swales',
  'Ninguna de las áreas tiene una pendiente que admita zanjas de infiltración. Mirá el motivo en cada una.':
    'None of the areas has a slope that allows infiltration trenches. See the reason in each one.',
  'Marcá al menos un área para trazar.': 'Mark at least one area to lay out.',
  '{nombre} — no corresponden swales acá': '{nombre} — swales are not suitable here',
  'Pendiente media medida: {pct}% · desnivel {m} m.':
    'Measured mean slope: {pct}% · elevation difference {m} m.',
  'pendiente media {pct}% · desnivel {m} m': 'mean slope {pct}% · elevation difference {m} m',
  'Separación entre zanjas': 'Spacing between ditches',
  '{v} m de desnivel ≈ {d} m en el terreno': '{v} m of elevation difference ≈ {d} m on the ground',
  'valor recomendado': 'recommended value',
  'recomendado {m} m': 'recommended {m} m',
  'Volver a los {m} m que pide la tabla': 'Go back to the {m} m the table asks for',
  'Ocultar el criterio': 'Hide the criterion',
  'Por qué esta separación': 'Why this spacing',
  'El deslizador se mueve entre {min} y {max} m: es el margen que admite el criterio.':
    'The slider moves between {min} and {max} m: that is the margin the criterion allows.',
  'No se trazaron swales': 'No swales were laid out',
  'swales': 'swales',
  'm lineales': 'linear m',
  'm³ interceptados': 'm³ intercepted',
  'm³ a excavar': 'm³ to excavate',
  '{ha} ha de captación en un área.': '{ha} ha of catchment in one area.',
  '{ha} ha de captación en {cuantas} áreas.': '{ha} ha of catchment in {cuantas} areas.',
  'Lo que se excava es exactamente lo que la zanja almacena.':
    'What is dug out is exactly what the ditch stores.',
  'Colocar en el plano': 'Place on the plan',
  '· pendiente {pct}%': '· slope {pct}%',
  '{n} swales · {largo} m lineales · separación {sep} m de desnivel ({franja} m de franja) · {vol} m³ interceptados':
    '{n} swales · {largo} linear m · spacing {sep} m of elevation difference ({franja} m strip) · {vol} m³ intercepted',
  'Swale en la cota {cota} m · {largo} m': 'Swale at elevation {cota} m · {largo} m',
  'Replanteo de la zanja': 'Stake-out of the ditch',
  'Cota {cota} m · {largo} m': 'Elevation {cota} m · {largo} m',
  'La zanja va a nivel, así que toda la planilla se lee contra el mojón de referencia y no hace falta ninguna cota absoluta: la altura sobre el mojón es la profundidad, igual en todas las estaciones.':
    'The ditch runs level, so the whole sheet is read against the reference marker and no absolute elevation is needed: the height above the marker is the depth, the same at every station.',
  'Hay {n} zanjas en {nombre} y cada una lleva su planilla.':
    'There are {n} ditches in {nombre} and each has its own sheet.',
  '{nombre}: sin trazado': '{nombre}: no layout',
  'Tiene {m} m de desnivel. Con {sep} m de separación saldrían {niveles} swales, más de los {tope} que se pueden trazar de una vez. Dibujá parcelas más chicas y trazá por partes.':
    'It has {m} m of elevation difference. With a {sep} m spacing it would take {niveles} swales, more than the {tope} that can be laid out at once. Draw smaller parcels and lay it out in parts.',
  'Tiene apenas {m} m de desnivel, menos que la separación de {sep} m.':
    'It has only {m} m of elevation difference, less than the {sep} m spacing.',
  'Las curvas a {sep} m no dejan ningún tramo largo adentro del área. Probá con un área más grande.':
    'The contour lines at {sep} m leave no long stretch inside the area. Try a larger area.',
  'Sección de la zanja': 'Ditch section',
  '*{base} m* de fondo × *{prof} m* de profundidad, taludes 1:{talud} → boca de {boca} m.':
    '*{base} m* bottom × *{prof} m* depth, batters 1:{talud} → {boca} m top width.',
  'Sección {area} m² · {vol} m³ de movimiento de suelo.':
    'Section {area} m² · {vol} m³ of earthworks.',
  'Con el tope de profundidad elegido la zanja entra *{pct} %* del agua interceptada (haría falta una sección de {req} m²). El excedente rebalsa hacia el swale de abajo.':
    'With the depth limit you chose, the ditch holds *{pct} %* of the water intercepted (it would need a section of {req} m²). The excess overflows towards the swale below.',
  'Bajá la separación de esta parcela a {m} m: entra en el rango del criterio y cada zanja recibe menos agua.':
    'Lower this parcel\'s spacing to {m} m: it is within the criterion\'s range and each ditch receives less water.',
  'Achicar la separación no alcanza sin salirse del criterio (mínimo {min} m). Subí la profundidad máxima o aceptá el rebalse controlado hacia el swale de abajo.':
    'Tightening the spacing is not enough without leaving the criterion (minimum {min} m). Raise the maximum depth or accept controlled overflow towards the swale below.',
  'Tiempo de vaciado': 'Emptying time',
  '{h} h para infiltrar la zanja llena': '{h} h to infiltrate the full ditch',
  'Ksat del perfil {perfil} mm/h, de diseño {diseno} mm/h (factor de seguridad 2: en campo siempre infiltra menos que en la estimación).':
    'Profile Ksat {perfil} mm/h, design {diseno} mm/h (safety factor 2: in the field it always infiltrates less than in the estimate).',
  'El agua se va por el fondo y por los taludes —éstos contados al 50 %—, así que el tiempo baja a medida que el pelo de agua desciende y la zanja se angosta.':
    'Water leaves through the bottom and the batters —these counted at 50 %—, so the time gets shorter as the water level drops and the ditch narrows.',
  'Zanjas de infiltración (swales)': 'Infiltration trenches (swales)',
  'Zanjas a nivel que interceptan la escorrentía y la hacen infiltrar. La separación sale de la pendiente de cada ladera, la sección se dimensiona para el agua que capta y se verifica que el suelo alcance a vaciarla.':
    'Level ditches that intercept runoff and make it soak in. The spacing comes from each hillside\'s slope, the section is sized for the water it catches, and it is checked that the soil manages to empty it.',
  'Se vacía muy rápido: el suelo infiltra tanto que la zanja casi no llega a llenarse. Funciona más como esparcidor que como almacenamiento.':
    'It empties very fast: the soil infiltrates so much that the ditch hardly fills. It works more as a spreader than as storage.',
  'Se vacía dentro de las 24 h. Es el rango de diseño buscado.':
    'It empties within 24 h. This is the design range to aim for.',
  'Entre 24 y 48 h. Aceptable, pero dos lluvias seguidas la encuentran llena. Considerá menos profundidad o más swales.':
    'Between 24 and 48 h. Acceptable, but two rains in a row find it full. Consider less depth or more swales.',
  'Más de 48 h de agua estancada: mosquitos, anaerobiosis y muerte de la vegetación de la zanja. Este suelo no es apto para infiltrar así — replanteá con más swales chicos, o llevá el agua a una represa.':
    'More than 48 h of standing water: mosquitoes, anaerobic conditions and death of the vegetation in the ditch. This soil is not suited to infiltrating this way — rethink it with more, smaller swales, or take the water to a dam.',

  // ── 2d-15 · Lo que dicen los criterios de obra ──────────────────────────────
  '{valor} {unidad} queda por debajo del mínimo de {min} {unidad} que admite el criterio.':
    '{valor} {unidad} is below the {min} {unidad} minimum the criterion allows.',
  '{valor} {unidad} pasa el máximo de {max} {unidad} que admite el criterio.':
    '{valor} {unidad} is above the {max} {unidad} maximum the criterion allows.',
  'Dentro del rango de trabajo ({min}–{max} {unidad}). El valor sugerido es {valor}.':
    'Within the working range ({min}–{max} {unidad}). The suggested value is {valor}.',
  'No hay pendiente calculada todavía: hace falta la topografía del predio.':
    'No slope calculated yet: the site\'s topography is needed.',
  'La pendiente es de {pct}%, menor al 2% que cubre la tabla. En terreno casi plano el agua no escurre en lámina y la zanja a nivel deja de funcionar como intercepción: conviene pensar en drenaje o en captación de techos, no en swales.':
    'The slope is {pct}%, below the 2% the table covers. On almost flat ground water does not run off as a sheet and a level ditch stops working as interception: think of drainage or roof harvesting, not swales.',
  'La pendiente es de {pct}%, mayor al 45% que cubre la tabla. En laderas así una zanja concentra agua sobre un talud inestable y puede provocar el deslizamiento que se quiere evitar: la tabla no lo cubre y nosotros tampoco lo recomendamos.':
    'The slope is {pct}%, above the 45% the table covers. On hillsides like this a ditch concentrates water on an unstable slope and can cause the very landslide it is meant to avoid: the table does not cover it and we do not recommend it either.',
  'Suelo de infiltración rápida: +15% sobre los {base} m de tabla, porque la zanja se vacía sola y puede tomar una franja más ancha.':
    'Fast-infiltrating soil: +15% on the table\'s {base} m, because the ditch empties by itself and can take a wider strip.',
  'Suelo de infiltración lenta: −15% sobre los {base} m de tabla, porque escurre casi todo y hay que interceptarlo antes.':
    'Slow-infiltrating soil: −15% on the table\'s {base} m, because almost everything runs off and has to be intercepted sooner.',
  'Ladera con buena cobertura: +15%, porque el pasto y la hojarasca ya frenan e infiltran parte del agua.':
    'Hillside with good cover: +15%, because grass and leaf litter already slow down and infiltrate part of the water.',
  'Ladera desnuda: −15%, porque sin cobertura escurre más agua y más rápido.':
    'Bare hillside: −15%, because without cover more water runs off, and faster.',
  'Con {pct}% de pendiente la tabla pide {base} m entre zanjas: a mayor pendiente el agua escurre más rápido y en mayor cantidad, así que las zanjas van más juntas para alcanzar a guardarla.':
    'With a {pct}% slope the table asks for {base} m between ditches: the steeper the slope, the faster and the more water runs off, so the ditches go closer together to manage to hold it.',
  'Con esa pendiente, {h} m horizontales equivalen a {v} m de desnivel entre una zanja y la siguiente.':
    'With that slope, {h} m horizontally equal {v} m of elevation difference between one ditch and the next.',
  'Falta la precipitación anual del sitio.': 'The site\'s annual precipitation is missing.',
  'Con {mm} mm al año el sitio queda por debajo de los 250 mm que cubre la tabla. En esa franja el escurrimiento de ladera es prácticamente nulo y la captación se resuelve por otras vías (techos, superficies impermeabilizadas, atrapanieblas).':
    'With {mm} mm a year the site falls below the 250 mm the table covers. In that range hillside runoff is practically nil and water has to be harvested in other ways (roofs, sealed surfaces, fog nets).',
  'La tabla no cubre esta combinación.': 'The table does not cover this combination.',
  'Con {mm} mm de lluvia anual la tabla necesita también la evaporación anual para elegir la fila, y todavía no está calculada.':
    'With {mm} mm of annual rainfall the table also needs the annual evaporation to choose the row, and it has not been calculated yet.',
  'Con {mm} mm de lluvia y {evap} mm de evaporación anual no hay fila en la tabla. Las combinaciones cubiertas son acotadas: revisá si los dos valores corresponden al mismo sitio.':
    'With {mm} mm of rainfall and {evap} mm of annual evaporation there is no row in the table. The combinations covered are few: check that both values belong to the same site.',
  'La tabla da escurrimiento nulo para esta combinación: en este clima y con este suelo no hay agua de ladera que juntar. Buscá la captación en techos o superficies duras.':
    'The table gives zero runoff for this combination: in this climate and with this soil there is no hillside water to collect. Look to roofs or hard surfaces instead.',
  'El rango de la tabla es ancho ({lo}% a {hi}%): la diferencia depende del estado de la superficie y de cómo se distribuyan las lluvias en el año. Dimensioná con el mínimo si de esta agua depende un consumo.':
    'The table\'s range is wide ({lo}% to {hi}%): the difference depends on the state of the surface and on how the rain is spread over the year. Size with the minimum if consumption depends on this water.',
  'Confiabilidad 9 de cada 10 años: criterio conservador, el que corresponde cuando de esa agua depende el consumo.':
    'Reliability 9 years out of 10: conservative criterion, the right one when consumption depends on that water.',
  'Confiabilidad 8 de cada 10 años: criterio corriente. Dos años de cada diez se juntará menos que esto.':
    'Reliability 8 years out of 10: the usual criterion. Two years in ten will collect less than this.',
  'Textura arenosa ({arena}% de arena, {arcilla}% de arcilla).':
    'Sandy texture ({arena}% sand, {arcilla}% clay).',
  'Textura intermedia ({arena}% de arena, {arcilla}% de arcilla).':
    'Intermediate texture ({arena}% sand, {arcilla}% clay).',
  'Suelo arcilloso ({arcilla}% de arcilla). La tabla distingue arcillas expansivas de las que no lo son, y eso no se deduce de la textura: quedó en la clase que más escurre, que es la conservadora. Si el suelo se agrieta al secarse, cambialo a «arcilloso elástico».':
    'Clay soil ({arcilla}% clay). The table separates expansive clays from those that are not, and that cannot be deduced from the texture: it was left in the class with most runoff, which is the conservative one. If the soil cracks when it dries, change it to “elastic clay”.',
  'Falta la altura del muro: se calcula desde la profundidad del vaso más la revancha.':
    'The wall height is missing: it is calculated from the depth of the basin plus the freeboard.',
  'Coronamiento de {largo} m de largo: +{extra} m sobre el mínimo del manual, porque un muro largo tiene más frente expuesto al oleaje y más asentamiento diferencial. El ajuste es de acequia.':
    'Crest {largo} m long: +{extra} m over the manual\'s minimum, because a long wall has more front exposed to waves and more differential settlement. The adjustment is acequia\'s.',
  'Coronamiento transitable por vehículo: AH-590 pide al menos 16 pies ({m} m), que es la huella más las dos banquinas que evitan que el borde se desmorone.':
    'Crest open to vehicles: AH-590 asks for at least 16 feet ({m} m), which is the wheel track plus the two shoulders that keep the edge from crumbling.',
  'De ahí para arriba se puede ensanchar hasta unos {max} m; más que eso sólo agrega movimiento de suelo sin aportar seguridad.':
    'From there it can be widened to some {max} m; beyond that it only adds earthworks without adding safety.',
  'Muro de {alto} m con material flojo: acequia tiende medio punto más que el mínimo del manual.':
    'Wall {alto} m high in loose material: acequia sets it half a point flatter than the manual\'s minimum.',

  // ── 2d-15 · La segunda lectura del agua de ladera ───────────────────────────
  'Segundo método · tabla 8.3': 'Second method · table 8.3',
  'Otra manera de estimar lo mismo: en vez de un coeficiente de escorrentía, la tabla entra por la lluvia, la evaporación y la clase de suelo, y devuelve un rango.':
    'Another way to estimate the same thing: instead of a runoff coefficient, the table is entered with the rainfall, the evaporation and the soil class, and returns a range.',
  'Confiabilidad': 'Reliability',
  '{c} de 10 años': '{c} years out of 10',
  'Escurrimiento anual de {queCapta}': 'Annual runoff from {queCapta}',
  'm³/año': 'm³/year',
  '{lo}–{hi}% de la lluvia · {mm} mm de lámina en el punto medio · {ha} ha':
    '{lo}–{hi}% of the rainfall · {mm} mm depth at the midpoint · {ha} ha',
  'El {metodo} da {m3} m³ y cae dentro de este rango: los dos métodos se dan la razón.':
    'The {metodo} gives {m3} m³ and falls within this range: the two methods agree.',
  'El {metodo} da {m3} m³, por encima de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.':
    'The {metodo} gives {m3} m³, above what the table gives. It does not mean one of them is wrong: it means the number is not firm yet and the ground should be looked at before sizing the works.',
  'El {metodo} da {m3} m³, por debajo de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.':
    'The {metodo} gives {m3} m³, below what the table gives. It does not mean one of them is wrong: it means the number is not firm yet and the ground should be looked at before sizing the works.',
  'Arenoso superficial o limo-arcilloso': 'Sandy surface or silty clay',
  'Infiltra bien: es el que menos escurre.': 'Infiltrates well: it is the one with least runoff.',
  'Areno-arcilloso': 'Sandy clay',
  'Intermedio.': 'Intermediate.',
  'Arcilloso elástico (expansivo)': 'Elastic clay (expansive)',
  'Arcilla que se agrieta al secarse y se hincha al mojarse.':
    'Clay that cracks when it dries and swells when it gets wet.',
  'Arcilloso inelástico (polvoroso)': 'Inelastic clay (powdery)',
  'Arcilla que no se agrieta: sella la superficie y es la que más escurre.':
    'Clay that does not crack: it seals the surface and has the most runoff.',

  // ── 2d-17 · La red de servicios ─────────────────────────────────────────────
  'Servicio': 'Service',
  'La red sigue una traza dibujada sobre el mapa. Dibujá el recorrido en la pestaña Caminos.':
    'The network follows a route drawn on the map. Draw it in the Roads tab.',
  'Ir a Caminos': 'Go to Roads',
  'Traza de la red': 'Network route',
  '— Elegí una traza —': '— Choose a route —',
  'Red de {servicio}': '{servicio} network',
  'Otras trazas del predio': 'Other routes on the site',
  'Cargando cotas del terreno…': 'Loading ground elevations…',
  'Marcar esta traza como red de {servicio} (se dibuja en su color)':
    'Mark this route as a {servicio} network (it is drawn in its colour)',
  'Cargar cotas del DEM': 'Load elevations from the DEM',
  'Origen: fin → inicio (invertir)': 'Origin: end → start (reverse)',
  'Origen: inicio → fin (invertir)': 'Origin: start → end (reverse)',
  'Sólo trazado': 'Route only',
  '*{largo} m* de recorrido · desnivel {desnivel} m.':
    '*{largo} m* long · elevation difference {desnivel} m.',
  '*{largo} m* de recorrido.': '*{largo} m* long.',
  '¿Cuánta agua pide la red?': 'How much water does the network need?',
  'Por artefactos': 'By fixtures',
  'A mano': 'By hand',
  'Este número es el que *circula por el caño*: el caudal de diseño, no lo que entrega la fuente. Si no sabés cuánto poner, armalo con los artefactos.':
    'This number is what *flows through the pipe*: the design flow, not what the source delivers. If you do not know what to enter, build it up from the fixtures.',
  'Sumar el sector de riego ya calculado: *{nombre}*, {ls} L/s continuos.':
    'Add the irrigation sector already calculated: *{nombre}*, {ls} L/s continuous.',
  '¿A cuántas viviendas *iguales* sirve esta red?':
    'How many *identical* dwellings does this network serve?',
  'La lista de arriba es la de *una* vivienda. Si la red alimenta un loteo, cabañas o las casas del personal, acá va cuántas hay: diez casas no piden diez veces una, porque no tienen el pico a la misma hora. Es el mismo argumento que adentro de cada casa, un nivel más arriba.':
    'The list above is for *one* dwelling. If the network feeds a housing plot, cabins or staff houses, enter how many there are: ten houses do not need ten times one, because they do not peak at the same hour. It is the same argument as inside each house, one level up.',
  'Sumá lo que va a colgar de esta red y la app calcula el caudal.':
    'Add up what will hang from this network and the app calculates the flow rate.',
  'Los sectores de riego se cargan en la pestaña Riego.':
    'Irrigation sectors are entered in the Irrigation tab.',
  'Material': 'Material',
  '{material} (C={c})': '{material} (C={c})',
  'Diámetro nominal': 'Nominal diameter',
  '{etiqueta} · int {mm} mm': '{etiqueta} · inner {mm} mm',
  'Carga en origen (m)': 'Head at origin (m)',
  'Pérdidas locales (%)': 'Local losses (%)',
  'Presión mínima en el extremo (m.c.a.)': 'Minimum pressure at the far end (m head)',
  '{mca} m.c.a.': '{mca} m head',
  '— la pide {artefacto}, que es lo más exigente de la lista.':
    '— required by {artefacto}, the most demanding item on the list.',
  'Elegí una traza y cargá sus cotas para calcular.':
    'Choose a route and load its elevations to calculate.',
  'Agregá al menos un artefacto.': 'Add at least one fixture.',
  'Ingresá un caudal mayor a cero.': 'Enter a flow rate above zero.',
  'Presión en extremo': 'Pressure at far end',
  'Presión mínima': 'Minimum pressure',
  'Velocidad': 'Velocity',
  'Pérdida de carga': 'Head loss',
  'Estática máx.': 'Max. static',
  'para clase de caño': 'for the pipe class',
  'Caño recomendado': 'Recommended pipe',
  '¿Qué diámetro comprar?': 'Which diameter to buy?',
  'Para {presion} m.c.a. en el extremo con {caudal} L/s, el mínimo comercial es *DN {dn}* ({velocidad} m/s, presión final {final} m).':
    'For {presion} m head at the far end with {caudal} L/s, the smallest commercial size is *DN {dn}* ({velocidad} m/s, final pressure {final} m).',
  'Ningún diámetro comercial alcanza {presion} m.c.a. sin superar 2 m/s. Necesitás más carga (tanque más alto o bombeo) o dividir el caudal.':
    'No commercial diameter reaches {presion} m head without exceeding 2 m/s. You need more head (a higher tank or pumping) or to split the flow.',
  'Bombeo (si hiciera falta subir el agua)': 'Pumping (if the water had to be lifted)',
  'Altura dinámica (TDH)': 'Dynamic head (TDH)',
  'subida + fricción + presión': 'lift + friction + pressure',
  'Potencia eléctrica': 'Electrical power',
  '≈ {hp} HP': '≈ {hp} HP',
  'Energía diaria': 'Daily energy',
  'a 6 h/día': 'at 6 h/day',
  'Solar FV': 'Solar PV',
  '~5 h sol pico': '~5 h peak sun',
  'η bomba 60% × motor 90%. Referencia para bomba centrífuga / solar; para ariete o sifón el criterio cambia.':
    'η pump 60% × motor 90%. Reference for a centrifugal / solar pump; for a ram pump or siphon the criterion changes.',
  'Hazen-Williams (C={c}) · cotas del DEM · valores orientativos de diseño preliminar.':
    'Hazen-Williams (C={c}) · DEM elevations · indicative preliminary design values.',
  'Perfil insuficiente para calcular.': 'Not enough profile to calculate.',
  '{cuantos} conectados': '{cuantos} connected',
  'ninguno': 'none',
  '{lh} L/h': '{lh} L/h',
  '{ls} L/s': '{ls} L/s',
  ' · continuo': ' · continuous',
  ' · {ug} UG': ' · {ug} FU',
  ' · {mca} m.c.a.': ' · {mca} m head',
  'Coeficiente entre viviendas': 'Coefficient between dwellings',
  '→ {cuantas} viviendas equivalentes': '→ {cuantas} equivalent dwellings',
  'Caudal de la red del conjunto': 'Network flow for the whole group',
  '(sin descontar: {ls})': '(without the reduction: {ls})',
  'La fórmula sola da {crudo} y el piso publicado es {piso}: se usa el piso. La fórmula tiende a 0,10 cuando el conjunto crece, así que por abajo se escapa del rango en el que la publicaron, y el error va para el lado del caño chico.':
    'The formula alone gives {crudo} and the published floor is {piso}: the floor is used. The formula tends to 0.10 as the group grows, so at the low end it leaves the range it was published for, and the error falls on the side of too small a pipe.',
  'Kv = (19 + N) / (10·(N + 1)), acotado a {piso}. Se aplica *encima* de la simultaneidad de los artefactos de cada vivienda, no en su lugar. Las viviendas tienen que ser del mismo tipo: ocho cabañas más la casa principal son dos conjuntos y no uno de nueve. Fuente: {fuente}.':
    'Kv = (19 + N) / (10·(N + 1)), limited to {piso}. It is applied *on top of* the simultaneity of the fixtures in each dwelling, not instead of it. The dwellings have to be of the same type: eight cabins plus the main house are two groups, not one of nine. Source: {fuente}.',
  'Todas las llaves abiertas': 'All taps open',
  '{lmin} L/min': '{lmin} L/min',
  'Caudal de diseño del caño': 'Design flow for the pipe',
  'ocultar': 'hide',
  'por qué no se suma todo': 'why not everything is added up',
  'El caño no se dimensiona por la suma de todas las canillas: la probabilidad de que se abran todas en el mismo segundo es ínfima, y ese caño sería caro, pesado y tan lento por dentro que sedimenta. Se dimensiona por el caudal que sí tiene chance de darse.':
    'The pipe is not sized by adding up every tap: the chance of all of them opening in the same second is tiny, and that pipe would be expensive, heavy and so slow inside that it silts up. It is sized for the flow that does have a chance of happening.',
  '*Hunter* (unidades de gasto): {ug} UG de {cuantos} artefactos intermitentes → {ls} L/s.':
    '*Hunter* (fixture units): {ug} FU from {cuantos} intermittent fixtures → {ls} L/s.',
  '*K = 1/√(n−1)* sobre los caudales instantáneos → {raiz} L/s, y {mayorada} L/s con la mayoración de hora punta. Se muestran para contrastar; el diseño toma el de Hunter. Los dos números están porque las dos fuentes que publican esta fórmula no coinciden: una pide aumentar el resultado un {pct} % como factor de seguridad para las horas punta y la otra publica la misma expresión sin mayoración ninguna.':
    '*K = 1/√(n−1)* on the instantaneous flow rates → {raiz} L/s, and {mayorada} L/s with the peak-hour increase. They are shown for comparison; the design takes Hunter\'s. Both numbers are here because the two sources that publish this formula do not agree: one asks for the result to be raised by {pct} % as a safety factor for peak hours, and the other publishes the same expression with no increase at all.',
  '*Kv entre viviendas*: {cuantas} viviendas iguales valen {equivalentes} a la hora de dimensionar. Es una segunda simultaneidad, arriba de la de los artefactos: la de abajo dice que no se abren todas las canillas de una casa, ésta dice que no todas las casas tienen el pico a la misma hora.':
    '*Kv between dwellings*: {cuantas} identical dwellings count as {equivalentes} when sizing. It is a second simultaneity, above that of the fixtures: the lower one says that not all the taps in a house open at once, this one says that not all the houses peak at the same hour.',
  '*Consumo continuo* (riego, llenado de tanque): {ls} L/s, se suma entero — mientras corre, corre.':
    '*Continuous use* (irrigation, tank filling): {ls} L/s, added in full — while it runs, it runs.',
  'Fuente: Hunter, «Methods for Estimating Loads in Plumbing Systems», NBS BMS65 (1940), base de los códigos de instalaciones sanitarias. El coeficiente de simultaneidad de artefactos es NF P 41-201; el de entre viviendas, {fuente}.':
    'Source: Hunter, “Methods for Estimating Loads in Plumbing Systems”, NBS BMS65 (1940), the basis of plumbing codes. The fixture simultaneity coefficient is NF P 41-201; the one between dwellings, {fuente}.',
  'Línea piezométrica (azul) sobre el terreno (marrón)':
    'Hydraulic grade line (blue) over the ground (brown)',
  'Agua': 'Water',
  'Se dimensiona: caudal de diseño, diámetro, presión y bombeo.':
    'Sized: design flow, diameter, pressure and pumping.',
  'Igual que el agua, pero el consumo es continuo mientras dura el turno.':
    'Same as water, but consumption is continuous while irrigation is running.',
  'Gas': 'Gas',
  'Se traza y se mide el recorrido. El dimensionado de gas se rige por otra norma y no lo calculamos.':
    'The route is laid out and measured. Gas sizing follows another standard and we do not calculate it.',
  'Electricidad': 'Electricity',
  'Se traza y se mide el recorrido, útil para presupuestar zanja y cable.':
    'The route is laid out and measured, useful for budgeting trench and cable.',
  'Cloacas / efluentes': 'Sewer / wastewater',
  'Se traza y se mide. Escurre por gravedad: lo que manda es la pendiente del terreno, no la presión.':
    'Laid out and measured. It flows by gravity: what matters is the slope of the land, not the pressure.',
  'Datos / teléfono': 'Data / telephone',
  'Se traza y se mide el recorrido.': 'The route is laid out and measured.',
  'Uso doméstico': 'Domestic use',

  // ── 2d-18 · El análisis de suelo ────────────────────────────────────────────
  'Análisis de suelo': 'Soil analysis',
  'Agregá mojones al terreno para analizar su suelo.':
    'Add markers to the land to analyse its soil.',
  'Centroide del predio': 'Centre of the site',
  'Piso global: ISRIC SoilGrids v2.0, grilla de {paso}; donde hay relevamiento nacional de campo se usa ése. Valores orientativos — no reemplazan análisis de laboratorio.':
    'Global baseline: ISRIC SoilGrids v2.0, {paso} grid; where there is a national field survey, that one is used. Indicative values — they do not replace laboratory analysis.',
  'Consultando SoilGrids…': 'Querying SoilGrids…',
  'Actualizar datos': 'Refresh data',
  'Analizar suelo': 'Analyse soil',
  'pH': 'pH',
  'Carbono org.': 'Organic C',
  'Fertilidad': 'Fertility',
  'Densidad ap.': 'Bulk dens.',
  'Textura del suelo': 'Soil texture',
  'Arcilla': 'Clay',
  'Limo': 'Silt',
  'Arena': 'Sand',
  'Nitrógeno total': 'Total nitrogen',
  'Nivel adecuado': 'Adequate level',
  'Nivel medio — incorporar leguminosas': 'Medium level — bring in legumes',
  'Nivel bajo — enriquecer con N orgánico': 'Low level — enrich with organic N',
  'Turba: no drenar': 'Peat: do not drain',
  'Suelo orgánico': 'Organic soil',
  'Suelo expansivo': 'Expansive soil',
  'Puede ser suelo expansivo': 'May be expansive soil',
  'Con el clima del predio esta pantalla puede explicar *por qué* el suelo es así: por qué tiene ese pH, esa textura y esa materia orgánica.':
    'With the site\'s climate this screen can explain *why* the soil is like this: why it has that pH, that texture and that organic matter.',
  'Agua útil disponible': 'Available water',
  '0–100 cm · zona radicular': '0–100 cm · root zone',
  '0–200 cm · perfil total': '0–200 cm · whole profile',
  'Grupo hidrológico (SCS)': 'Hydrologic group (SCS)',
  'Infiltración {clase}': 'Infiltration: {clase}',
  'Ksat mín {ksat} mm/h · capa {capa}': 'Min. Ksat {ksat} mm/h · layer {capa}',
  'CN referencia (pastura en buen estado): *{cn}* — base para cálculo de escorrentía y diseño hidrológico.':
    'Reference CN (pasture in good condition): *{cn}* — basis for the runoff calculation and water design.',
  'Recomendaciones': 'Recommendations',
  'Lo que haría este clima': 'What this climate would make',
  'Lo que mide el predio': 'What the site measures',
  'Coinciden: acá el clima alcanza para explicar el número.':
    'They match: here the climate is enough to explain the number.',
  'En este régimen el clima no permite predecir esta propiedad, así que no se predice.':
    'In this regime the climate does not allow this characteristic to be predicted, so it is not predicted.',
  'No coinciden, y ahí está lo interesante.':
    'They do not match, and that is the interesting part.',
  'La roca de abajo': 'The rock below',
  'entre {desde} y {hasta} millones de años': 'between {desde} and {hasta} million years',
  'edad no declarada por el mapa': 'age not stated by the map',
  'El mapa nombra la unidad pero no alcanza a decir de qué familia de roca es, así que no se anuncia ninguna herencia. Queda el nombre, que sirve para buscarlo.':
    'The map names the unit but does not manage to say which rock family it belongs to, so no inheritance is announced. The name is left, which is useful for looking it up.',
  'En este mapa el polígono promedio cubre *{km2} km²*, unos {lado} km de lado.':
    'On this map the average polygon covers *{km2} km²*, some {lado} km across.',
  'Esto es la roca de base, no necesariamente el material del suelo.':
    'This is the bedrock, not necessarily the material of the soil.',
  'Ver la descripción del mapa original': 'See the original map\'s description',
  'Cerrar la descripción': 'Close the description',
  '{mapa} · {cita} — vía {fuente}, {licencia}.': '{mapa} · {cita} — via {fuente}, {licencia}.',
  'Por qué este suelo es así': 'Why this soil is like this',
  'Un suelo es el resultado de cinco factores: clima, organismos, relieve, material parental y tiempo (Jenny, 1941). De los cinco, acequia conoce bien uno —el clima—, así que *no explica: predice y compara*. Dice qué suelo haría este clima, muestra el que hay, y cuando no coinciden nombra a los sospechosos.':
    'A soil is the result of five factors: climate, organisms, relief, parent material and time (Jenny, 1941). Of the five, acequia knows one well —climate—, so *it does not explain: it predicts and compares*. It says what soil this climate would make, shows the one there is, and when they do not match it names the suspects.',
  'Agua · P/ETP': 'Water · P/PET',
  'Calor · media anual': 'Heat · annual mean',
  '{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · Köppen {koppen} · {intensidad}.':
    '{lluvia} mm of rainfall against {etp} mm that sun and air can evaporate · Köppen {koppen} · {intensidad}.',
  '{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · {intensidad}.':
    '{lluvia} mm of rainfall against {etp} mm that sun and air can evaporate · {intensidad}.',
  '*La arcilla bajó.* La capa {capa} tiene {razon} veces la arcilla de la superficie. Eso es el agua arrastrando arcilla hacia abajo durante mucho tiempo, y donde se deposita arma una capa más pesada que frena el agua y las raíces.':
    '*The clay moved down.* The {capa} layer has {razon} times the clay of the surface. That is water carrying clay downwards over a long time, and where it settles it builds a heavier layer that holds back water and roots.',
  'Es una sospecha, no un diagnóstico.': 'It is a suspicion, not a diagnosis.',
  'El criterio del horizonte argílico de la taxonomía del USDA pide un aumento de al menos 1,2× y que ocurra dentro de 30 cm verticales, sobre horizontes descriptos a campo. Acá se compara entre las seis profundidades fijas de la fuente, que ya vienen suavizadas. Confirmarlo requiere abrir una calicata.':
    'The argillic horizon criterion in the USDA taxonomy asks for an increase of at least 1.2× and for it to occur within 30 cm vertically, on horizons described in the field. Here the comparison is between the source\'s six fixed depths, which are already smoothed. Confirming it means opening a test pit.',
  'La vida del suelo: {regimen}': 'The life of the soil: {regimen}',
  'A esta temperatura la materia orgánica se descompone *{min}× a {max}×* respecto de un sitio de 10 °C.':
    'At this temperature organic matter breaks down *{min}× to {max}×* as fast as at a 10 °C site.',
  'La banda es ancha a propósito.': 'The band is wide on purpose.',
  'La descomposición aproximadamente se duplica cada 10 °C, pero el factor exacto (Q10) está entre 1,5 y 2,5 según el sustrato y el sitio, y además baja a temperaturas altas. Un solo número acá sería precisión falsa: se informan los dos extremos.':
    'Decomposition roughly doubles every 10 °C, but the exact factor (Q10) lies between 1.5 and 2.5 depending on the substrate and the site, and it also falls at high temperatures. A single number here would be false precision: both ends are reported.',
  'Este suelo lo construyó el monte': 'Woodland built this soil',
  'Este suelo lo construyó el pasto': 'Grass built this soil',
  'Este suelo lo construyó un matorral de raíz profunda': 'A deep-rooted shrubland built this soil',
  'Este suelo lo construyó algo que no es la vegetación de arriba':
    'Something other than the vegetation above built this soil',
  'Carbono en los primeros 20 cm': 'Carbon in the top 20 cm',
  'del primer metro': 'of the first metre',
  'Stock 0–100 cm': 'Stock 0–100 cm',
  'de carbono orgánico': 'of organic carbon',
  'La referencia son 2.700 perfiles, no este predio.':
    'The reference is 2,700 profiles, not this site.',
  'Jobbágy y Jackson (2000) midieron que del carbono del primer metro está en los primeros 20 cm cerca del 50 % en bosques, el 42 % en pastizales y el 33 % en matorrales. Acá se compara contra esos valores. La distribución dice quién puso el carbono, no qué especie había: un suelo arado durante décadas puede haber perdido la firma original.':
    'Jobbágy and Jackson (2000) measured that, of the carbon in the first metre, the top 20 cm hold about 50 % in forests, 42 % in grasslands and 33 % in shrublands. Here it is compared against those values. The distribution says who put the carbon there, not which species there was: a soil ploughed for decades may have lost its original signature.',
  'Ver las fuentes de esta sección': 'See the sources for this section',
  'Cerrar las fuentes': 'Close the sources',
  'Perfil del suelo · 0–200 cm': 'Soil profile · 0–200 cm',
  'Franja izquierda a escala de profundidad (cm). Color por textura; mm = agua útil de cada capa.':
    'Left strip to depth scale (cm). Colour by texture; mm = available water in each layer.',
  'Baja': 'Low',
  'Poca reserva de agua en el suelo. Riego frecuente y en dosis chicas; priorizar materia orgánica y mulching para aumentar retención.':
    'Little water stored in the soil. Irrigate often and in small doses; prioritise organic matter and mulching to raise retention.',
  'Moderada': 'Moderate',
  'Reserva de agua media. Permite intervalos de riego razonables; cobertura para reducir evaporación.':
    'Medium water storage. It allows reasonable irrigation intervals; keep the soil covered to reduce evaporation.',
  'Alta': 'High',
  'Buena reserva de agua útil. Tolera períodos secos más largos entre riegos o lluvias.':
    'Good store of available water. It tolerates longer dry periods between irrigations or rains.',
  'Muy alta': 'Very high',
  'Suelos arenosos, drenaje libre. Escasa escorrentía, mucha infiltración.':
    'Sandy soils, free drainage. Little runoff, much infiltration.',
  'Suelos franco-arenosos. Infiltración moderada, escorrentía baja-media.':
    'Sandy loam soils. Moderate infiltration, low to medium runoff.',
  'Lenta': 'Slow',
  'Suelos franco-arcillosos. Infiltración lenta, escorrentía apreciable.':
    'Clay loam soils. Slow infiltration, considerable runoff.',
  'Muy lenta': 'Very slow',
  'Suelos arcillosos/expansivos. Poca infiltración, alta escorrentía y anegamiento.':
    'Clay/expansive soils. Little infiltration, high runoff and waterlogging.',
  'Extremadamente ácido': 'Extremely acid',
  'Toxicidad severa por Al y Mn. Requiere encalado urgente.':
    'Severe Al and Mn toxicity. Urgent liming needed.',
  'Muy ácido': 'Very acid',
  'Posible toxicidad por Al. Encalar para subir a 6,0–6,5.':
    'Possible Al toxicity. Lime to raise it to 6.0–6.5.',
  'Ácido': 'Acid',
  'Aceptable para muchos cultivos. Monitorear micronutrientes.':
    'Acceptable for many crops. Monitor micronutrients.',
  'Neutro': 'Neutral',
  'Óptimo para la gran mayoría de cultivos.': 'Optimal for the great majority of crops.',
  'Levemente alcalino': 'Slightly alkaline',
  'Buen rango. Atención a disponibilidad de Zn, Fe y Mn.':
    'Good range. Watch the availability of Zn, Fe and Mn.',
  'Alcalino': 'Alkaline',
  'Puede limitar micronutrientes. Enmiendas con azufre o materia org.':
    'May limit micronutrients. Amend with sulphur or organic matter.',
  'Muy alcalino': 'Very alkaline',
  'Riesgo de sodicidad. Consultar especialista.': 'Risk of sodicity. Consult a specialist.',
  'Muy bajo': 'Very low',
  'Suelo muy degradado. Prioridad: abonos verdes, compost, mulching.':
    'Very degraded soil. Priority: green manures, compost, mulching.',
  'Bajo MO. Incorporar compost, coberturas y evitar labranza excesiva.':
    'Low OM. Add compost and cover crops, and avoid excessive tillage.',
  'Nivel aceptable. Mantener con coberturas y aporte orgánico anual.':
    'Acceptable level. Maintain it with cover crops and a yearly organic input.',
  'Buen nivel de MO. Indica suelo con actividad biológica activa.':
    'Good OM level. It points to a biologically active soil.',
  'Excelente. Suelo posiblemente con historial de siembra directa o monte.':
    'Excellent. Possibly a soil with a history of no-till or woodland.',
  'Alta permeabilidad, baja retención de agua y nutrientes. Riego frecuente necesario.':
    'High permeability, low retention of water and nutrients. Frequent irrigation needed.',
  'Alta retención de agua. Riesgo de compactación y anegamiento. Drenar y esponjar.':
    'High water retention. Risk of compaction and waterlogging. Drain and loosen.',
  'Buena estructura. Equilibrio entre retención de agua, drenaje y aireación.':
    'Good structure. Balance between water retention, drainage and aeration.',
  'Condiciones favorables. Mantener prácticas actuales.':
    'Favourable conditions. Keep up current practices.',
  'Media': 'Medium',
  'Potencial productivo con manejo orgánico y correcciones puntuales.':
    'Productive potential with organic management and specific corrections.',
  'Suelo degradado o con limitaciones. Trabajo de restauración ecosistémica necesario.':
    'Degraded or limited soil. Ecosystem restoration work needed.',
  'Encalar con calcita o dolomita para subir pH a 6,0–6,5.':
    'Lime with calcite or dolomite to raise the pH to 6.0–6.5.',
  'Aplicar azufre elemental o materia orgánica ácida para bajar pH.':
    'Apply elemental sulphur or acid organic matter to lower the pH.',
  'Incorporar compost maduro, abonos verdes y coberturas permanentes.':
    'Add mature compost, green manures and permanent cover crops.',
  'Aumentar materia orgánica para mejorar retención de agua.':
    'Increase organic matter to improve water retention.',
  'Subsolado o biofumigación para romper piso de arado. Evitar labranza en húmedo.':
    'Subsoiling or biofumigation to break the plough pan. Avoid tilling when wet.',
  'Incorporar leguminosas fijadoras de N₂ (abono verde o consociación).':
    'Bring in N₂-fixing legumes (green manure or intercropping).',
  'Suelo en buen estado. Mantener coberturas y aporte orgánico anual.':
    'Soil in good condition. Maintain cover crops and a yearly organic input.',
  'Arenoso': 'Sand',
  'Arenoso-franco': 'Loamy sand',
  'Franco-arenoso': 'Sandy loam',
  'Franco': 'Loam',
  'Franco-limoso': 'Silt loam',
  'Limoso': 'Silt',
  'Franco-arcillo-arenoso': 'Sandy clay loam',
  'Franco-arcilloso': 'Clay loam',
  'Franco-arcillo-limoso': 'Silty clay loam',
  'Arcillo-arenoso': 'Sandy clay',
  'Arcillo-limoso': 'Silty clay',
  'Arcilloso': 'Clay',
  'Sin dato': 'No data',
  'Sobra agua: el perfil se lava': 'Water to spare: the profile is leached',
  'Lluvia y evaporación empatadas': 'Rainfall and evaporation tied',
  'Falta agua: el perfil acumula': 'Water is short: the profile accumulates',
  'Frío (media < 8 °C)': 'Cold (mean < 8 °C)',
  'Templado (8–15 °C)': 'Temperate (8–15 °C)',
  'Cálido (15–22 °C)': 'Warm (15–22 °C)',
  'Muy cálido (> 22 °C)': 'Very warm (> 22 °C)',
  'Meteorización débil': 'Weak weathering',
  'Meteorización moderada': 'Moderate weathering',
  'Meteorización intensa': 'Intense weathering',
  'Lenta y acumuladora': 'Slow and accumulating',
  'Rápida y voraz': 'Fast and voracious',
  'Estacional y equilibrada': 'Seasonal and balanced',
  'Activa la mayor parte del año': 'Active most of the year',
  'El marco de los cinco factores': 'The five-factor framework',
  'Lavado, carbonato y lluvia': 'Leaching, carbonate and rainfall',
  'Clases de aridez P/ETP': 'P/PET aridity classes',
  'Cortes de régimen térmico': 'Thermal regime limits',
  'Velocidad de descomposición con la temperatura': 'Rate of decomposition with temperature',
  'Óptimo de humedad para la actividad microbiana': 'Optimum moisture for microbial activity',
  'La descarga de nutrientes al rehumedecer un suelo seco':
    'The nutrient pulse when a dry soil is rewetted',
  'Distribución vertical del carbono según la vegetación':
    'Vertical distribution of carbon by vegetation',
  'Esto es la roca de base, y la roca de base no siempre es el material sobre el que se formó el suelo. En la mayor parte de la tierra agrícola del mundo el suelo se hizo sobre un depósito superficial —loess, aluvión, coluvio, till glaciario, ceniza volcánica— que los mapas de roca de base no muestran. La pampa es el ejemplo de manual: abajo hay sedimentos cenozoicos, y el suelo se formó sobre loess soplado por el viento, que es otra cosa. Leelo como una pista fuerte sobre lo que el suelo puede haber heredado, no como el material parental confirmado.':
    'This is the bedrock, and the bedrock is not always the material the soil formed on. Over most of the world\'s farmland the soil was made on a surface deposit —loess, alluvium, colluvium, glacial till, volcanic ash— that bedrock maps do not show. The Pampas are the textbook example: below there are Cenozoic sediments, and the soil formed on wind-blown loess, which is something else. Read it as a strong clue about what the soil may have inherited, not as the confirmed parent material.',
  'El detalle del mapa alcanza para hablar del predio.':
    'The map\'s detail is enough to speak of the site.',
  'El mapa describe la comarca, no el predio: adentro de este polígono puede haber más de una roca.':
    'The map describes the district, not the site: inside this polygon there may be more than one rock.',
  'El mapa describe una región entera. Tomalo como el encuadre geológico de la zona, no como la roca de este campo.':
    'The map describes a whole region. Take it as the geological setting of the area, not as the rock under this land.',
  'Macrostrat — compilación de mapas geológicos': 'Macrostrat — compilation of geological maps',
  'Geología: Macrostrat (macrostrat.org), CC BY 4.0, y el mapa fuente citado en cada unidad':
    'Geology: Macrostrat (macrostrat.org), CC BY 4.0, and the source map cited in each unit',
  'CC BY 4.0, declarada por la propia API en el campo `license` de cada respuesta':
    'CC BY 4.0, declared by the API itself in the `license` field of each response',

  // ── 2d-19 · La cuenca de aporte ─────────────────────────────────────────────
  'Necesitás el relieve cargado. Andá a Topografía y generá la grilla de elevación.':
    'The terrain has to be loaded. Go to Topography and generate the elevation grid.',
  'Calculando cuenca…': 'Calculating catchment…',
  'Hacé clic en el punto de salida…': 'Click on the outlet point…',
  'Marcar otra salida': 'Mark another outlet',
  'Marcar punto de salida': 'Mark outlet point',
  'Marcá dónde cierra la cuenca (donde iría la represa o el cruce de camino). El clic se ajusta al cauce más cercano y sube hasta la divisoria, aunque pase los límites del terreno.':
    'Mark where the catchment closes (where the dam or the road crossing would go). The click snaps to the nearest channel and works up to the drainage divide, even beyond the boundary of the land.',
  'Borrar cuenca': 'Delete catchment',
  'Dibujá un polígono con la herramienta de dibujo (o editá la calculada) y elegilo acá para usarlo como cuenca.':
    'Draw a polygon with the drawing tool (or edit the calculated one) and choose it here to use it as the catchment.',
  'Elegí un polígono dibujado…': 'Choose a drawn polygon…',
  'Usar como cuenca de aporte': 'Use as contributing catchment',
  'Editar la cuenca calculada (pasa a polígono editable)':
    'Edit the calculated catchment (becomes an editable polygon)',
  'Cuencas archivadas ({n})': 'Archived catchments ({n})',
  '{area} ha · pico {pico} m³/s · vertedero {vertedero} m':
    '{area} ha · peak {pico} m³/s · spillway {vertedero} m',
  '{mm} mm · CN según {cobertura} (grupo {grupo})': '{mm} mm · CN for {cobertura} (group {grupo})',
  ' · acotada al terreno': ' · limited to the land',
  'Se dibujan todas juntas en el mapa. El ojo, el nombre y la carpeta se manejan desde *Capas*.':
    'They are all drawn together on the map. The eye, the name and the folder are handled from *Layers*.',
  'Recorrido de flujo': 'Flow path',
  'Desnivel': 'Elevation difference',
  'Pendiente media': 'Mean slope',
  'Extender hasta la divisoria real': 'Extend to the real drainage divide',
  'Cuenca completa hasta la divisoria. Puede exceder el terreno.':
    'Whole catchment up to the divide. It may go beyond the land.',
  'Acotada al terreno. Extendé si querés el aporte de toda la cuenca aguas-arriba.':
    'Limited to the land. Extend it if you want the inflow from the whole upstream catchment.',
  'El vertedero se dimensiona con el evento raro: T50 o T100 si abajo hay gente o camino.':
    'The spillway is sized with the rare event: T50, or T100 if there are people or a road downstream.',
  'Cobertura del suelo': 'Land cover',
  'Grupo hidrológico': 'Hydrologic soil group',
  ' (suelo)': ' (soil)',
  'Tormenta diseño (mm)': 'Design storm (mm)',
  'Carga s/ vertedero (m)': 'Head over spillway (m)',
  'Tormenta autocompletada con el T10 de Clima → Extremos ({mm} mm). Podés poner el T100 para el evento extremo.':
    'Storm filled in with the T10 from Climate → Extremes ({mm} mm). You can enter the T100 for the extreme event.',
  'Pastura / pastizal (buena)': 'Pasture / grassland (good)',
  'Pastura (regular)': 'Pasture (fair)',
  'Pastura sobrepastoreada': 'Overgrazed pasture',
  'Monte / bosque (bueno)': 'Woodland / forest (good)',
  'Monte / bosque (regular)': 'Woodland / forest (fair)',
  'Matorral / arbustal': 'Scrub / shrubland',
  'Cultivo en línea (bueno)': 'Row crop (good)',
  'Cultivo (pobre)': 'Crop (poor)',
  'Barbecho / suelo desnudo': 'Fallow / bare soil',
  'Superficie dura / camino': 'Hard surface / road',
  'Bosque / arbolado': 'Forest / tree cover',
  'Arbustal': 'Shrubland',
  'Pastizal': 'Grassland',
  'Cultivo': 'Crop',
  'Suelo desnudo': 'Bare soil',
  'Nieve / hielo': 'Snow / ice',
  'Manglar': 'Mangrove',
  'Musgo / liquen': 'Moss / lichen',
  'Dos escalas de tiempo distintas: el *volumen* es todo lo que escurre en el evento de 24 h; el *caudal pico* es el instante de máximo, dentro de la ráfaga corta.':
    'Two different time scales: the *volume* is everything that runs off in the 24 h event; the *peak flow* is the instant of maximum, within the short burst.',
  'Curva número (CN)': 'Curve number (CN)',
  'Escurre': 'Runs off',
  'de {mm} mm de lluvia · {pct} %': 'of {mm} mm of rainfall · {pct} %',
  'Volumen que escurre': 'Runoff volume',
  '{litros} · todo el evento de 24 h': '{litros} · the whole 24 h event',
  'Tiempo de concentración': 'Time of concentration',
  'del punto más lejano hasta la salida': 'from the farthest point to the outlet',
  'Kirpich {min} min ×{factor}: {razon}': 'Kirpich {min} min ×{factor}: {razon}',
  'el agua corre sobre superficie dura, más rápido que en el ensayo de Kirpich':
    'water runs over a hard surface, faster than in Kirpich\'s trials',
  'el agua corre desparramada sobre el suelo y no por un cauce formado':
    'water runs spread over the ground and not along a formed channel',
  'Ráfaga de diseño': 'Design burst',
  '{int} mm/h · {lamina} mm — es la que hace el pico':
    '{int} mm/h · {lamina} mm — the one that makes the peak',
  'Caudal pico': 'Peak flow',
  '{ls} L/s por hectárea': '{ls} L/s per hectare',
  'Ancho de vertedero': 'Spillway width',
  'para pasar el pico con {m} m de carga': 'to pass the peak with {m} m of head',
  '¿Qué significa CN {cn}?': 'What does CN {cn} mean?',
  'La *curva número* es un índice de 30 a 98 que resume, en un solo valor, cuánta lluvia se va por arriba y cuánta entra en el suelo. Lo armó el Servicio de Conservación de Suelos de Estados Unidos cruzando el tipo de suelo con lo que hay plantado encima. *30* es monte sobre arena: se chupa casi todo. *98* es hormigón: no entra nada. No es un porcentaje y no se lee como tal.':
    'The *curve number* is an index from 30 to 98 that sums up, in a single value, how much rain runs off the top and how much goes into the soil. The United States Soil Conservation Service built it by crossing the soil type with what is planted on it. *30* is woodland on sand: almost everything soaks in. *98* is concrete: nothing goes in. It is not a percentage and is not read as one.',
  'Del CN sale *S*, que sí está en milímetros y es la parte que se entiende: cuánta agua puede guardar este suelo antes de que empiece a correr. S = 25.400 / {cn} − 254 = *{s} mm*.':
    'From the CN comes *S*, which is in millimetres and is the part that makes sense: how much water this soil can hold before it starts to run. S = 25,400 / {cn} − 254 = *{s} mm*.',
  'De esos, los primeros *{ia} mm* —el 20 % de S— se van en mojar el pasto, llenar los charcos y humedecer la superficie *antes* de que escurra una gota. Por eso una llovizna no hace nada y esta tormenta de {precip} mm escurre {escurre} mm: no es que se pierda el {resto} % en el aire, es que el suelo se lo queda.':
    'Of those, the first *{ia} mm* —20 % of S— go into wetting the grass, filling the puddles and dampening the surface *before* a single drop runs off. That is why a drizzle does nothing and this {precip} mm storm runs off {escurre} mm: the other {resto} % is not lost into the air, the soil keeps it.',
  'Un CN más alto no es «peor»: es un suelo más duro o una cobertura más rala. La manera de bajarlo es cobertura viva, materia orgánica y menos compactación — y eso baja el pico y el volumen a la vez.':
    'A higher CN is not “worse”: it is a harder soil or a sparser cover. The way to lower it is living cover, organic matter and less compaction — and that lowers the peak and the volume at once.',
  'Archivada como «{nombre}»': 'Archived as “{nombre}”',
  'Guardar esta cuenca como capa': 'Save this catchment as a layer',
  'Queda en la carpeta *3 · Agua* con el contorno y toda la ficha: cobertura, grupo, tormenta y resultados.':
    'It stays in the *3 · Water* folder with the outline and the full record: land cover, group, storm and results.',
  '~{area} ha c/u · {dias} días ocup.': '~{area} ha each · {dias} days occup.',
  'Volumen por SCS-CN (AMC II) · tc de Kirpich (1940) con el factor de ajuste por tipo de recorrido de FHWA HEC-22 · caudal pico por método racional sobre la ráfaga de duración tc, desagregada de la lámina de 24 h · vertedero de cresta ancha (C=1,7). Diseño preliminar — verificá con estudio hidrológico local.':
    'Volume by SCS-CN (AMC II) · Kirpich tc (1940) with the FHWA HEC-22 adjustment factor by type of flow path · peak flow by the rational method on the burst of duration tc, disaggregated from the 24 h depth · broad-crested spillway (C=1.7). Preliminary design — check with a local hydrological study.',

  // ── 2d-20 · La alcantarilla del cruce ───────────────────────────────────────
  'Si acá cruza un camino: ¿qué caño va?': 'If a road crosses here: which pipe goes in?',
  'Con el caudal pico de esta cuenca, el método estándar de alcantarillas devuelve el diámetro. Calcula las *dos* formas de ahogarse que tiene un caño —que la boca no deje entrar el agua, o que el caño no la pueda sacar— y manda la peor, porque es la razón por la que un caño que «da bien» por una cuenta rebalsa el camino.':
    'From this catchment\'s peak flow, the standard culvert method returns the diameter. It calculates the *two* ways a pipe can choke —the inlet not letting water in, or the pipe not getting it out— and the worse one governs, because that is why a pipe that “works out” by one sum floods the road.',
  'Largo del caño (m)': 'Pipe length (m)',
  'Pendiente (%)': 'Slope (%)',
  'Agua admisible (m)': 'Allowable water (m)',
  '«Agua admisible» es cuánto se puede dejar embalsar arriba del cruce antes de que moje la calzada: la altura del terraplén menos una revancha. El manual usa 0,61 m de revancha bajo el hombro del camino.':
    '“Allowable water” is how much can be left standing above the crossing before it wets the carriageway: the embankment height minus a freeboard. The manual uses 0.61 m of freeboard below the road shoulder.',
  'Boca del caño': 'Pipe inlet',
  'Hormigón, canto a escuadra con cabecero': 'Concrete, square edge with headwall',
  'El caño cortado al ras contra un cabecero de hormigón o mampostería. Es la boca más común y la menos eficiente de las tres de hormigón.':
    'The pipe cut flush against a concrete or masonry headwall. It is the most common inlet and the least efficient of the three concrete ones.',
  'Hormigón, campana con cabecero': 'Concrete, socket end with headwall',
  'El caño entra con su campana hacia aguas arriba. Es la boca más eficiente que se consigue sin obra especial: admite más carga que la de canto a escuadra sin cambiar el diámetro.':
    'The pipe goes in with its socket facing upstream. It is the most efficient inlet you can get without special works: it takes more head than the square edge one without changing the diameter.',
  'Hormigón, campana saliente sin cabecero': 'Concrete, socket end projecting, no headwall',
  'El caño asoma del terraplén sin cabecero. Se usa porque es lo más barato; paga con carga.':
    'The pipe sticks out of the embankment with no headwall. It is used because it is the cheapest; it pays in head.',
  'Metal corrugado, con cabecero': 'Corrugated metal, with headwall',
  'Chapa corrugada contra un cabecero de hormigón o mampostería. Es la boca razonable de un caño de chapa: el mismo caño saliente pierde casi el doble.':
    'Corrugated sheet against a concrete or masonry headwall. It is the sensible inlet for a metal pipe: the same pipe projecting loses almost twice as much.',
  'Metal corrugado, cortado al talud': 'Corrugated metal, mitred to the batter',
  'La boca cortada en diagonal siguiendo el talud del terraplén. Es la única donde la pendiente SUMA carga en vez de restarla.':
    'The inlet cut on a diagonal following the embankment batter. It is the only one where the slope ADDS head instead of taking it away.',
  'Metal corrugado, saliente sin cabecero': 'Corrugated metal, projecting, no headwall',
  'El caño de chapa asomando del terraplén. Es la peor boca de la tabla: ke = 0,9 contra 0,2 de una campana.':
    'The metal pipe sticking out of the embankment. It is the worst inlet in the table: ke = 0.9 against 0.2 for a socket end.',
  'Anillo biselado a 45°': 'Bevelled ring at 45°',
  'Un anillo de hormigón biselado en la boca. Es obra extra, y a cambio tiene el mismo ke que una campana sobre un caño de chapa.':
    'A bevelled concrete ring at the inlet. It is extra work, and in exchange it has the same ke as a socket end on a metal pipe.',
  'Anillo biselado a 33,7°': 'Bevelled ring at 33.7°',
  'El bisel más tendido. Es la boca más eficiente de la tabla A.1 para sección circular.':
    'The flattest bevel. It is the most efficient inlet in table A.1 for a circular section.',
  'Diámetro': 'Diameter',
  '{pulgadas}″ · el menor de la serie que cumple':
    '{pulgadas}″ · the smallest in the series that complies',
  'Agua arriba del cruce': 'Water above the crossing',
  '{veces} veces el diámetro — alto': '{veces} times the diameter — high',
  '{veces} veces el diámetro': '{veces} times the diameter',
  'Manda': 'Governs',
  'La boca': 'The inlet',
  'El caño': 'The pipe',
  'entrada {entrada} m · salida {salida} m': 'inlet {entrada} m · outlet {salida} m',
  'Sale a': 'Leaves at',
  'al tirante normal, no a sección llena ({llena} m/s)':
    'at normal depth, not flowing full ({llena} m/s)',
  'A {vel} m/s el agua sale con fuerza suficiente para cavar la salida. Ahí va enrocado, un cuenco disipador o un caño más rugoso — y el número que importa es éste, no el de sección llena, que da un tercio menos.':
    'At {vel} m/s the water leaves with enough force to scour the outlet. It needs riprap, a stilling basin or a rougher pipe — and the number that matters is this one, not the full-section one, which comes out a third lower.',
  'Ningún diámetro de la serie entra con esa agua admisible.':
    'No diameter in the series fits with that allowable water.',
  'Sin caudal de diseño no hay diámetro que calcular.':
    'Without a design flow there is no diameter to calculate.',
  'Con pendiente cero el caño no desagota solo: el método supone una pendiente de escurrimiento y abajo de ~0,5 % conviene revisar el nivel de salida a mano.':
    'With zero slope the pipe does not drain by itself: the method assumes a flow slope, and below ~0.5 % the outlet level should be checked by hand.',
  'Queda en la zona de transición de las ecuaciones: acequia toma la rama más desfavorable.':
    'It falls in the transition zone of the equations: acequia takes the more unfavourable branch.',
  'Embalsa {veces} veces el diámetro arriba del cruce; las reparticiones de caminos suelen no admitir más de {tope}.':
    'It holds water {veces} times the diameter above the crossing; road authorities usually allow no more than {tope}.',
  'El control de salida se calculó con la aproximación de HDS-5, que vale hasta 0,75 del diámetro; abajo de eso haría falta cálculo de remanso.':
    'Outlet control was calculated with the HDS-5 approximation, which holds down to 0.75 of the diameter; below that a backwater calculation would be needed.',
  'Ningún diámetro de la serie entra en la carga admisible: el cruce pide batería de dos caños, un puente o levantar la calzada.':
    'No diameter in the series fits the allowable head: the crossing calls for a pair of pipes, a bridge or raising the carriageway.',
  'Manda la boca, no el caño: mejorar la entrada —una campana en vez de un canto a escuadra— rinde más que agrandar el diámetro.':
    'The inlet governs, not the pipe: improving the entrance —a socket end instead of a square edge— pays more than enlarging the diameter.',
  'Manda el caño: acá sí pagan el largo y la rugosidad, y agrandar el diámetro es lo que baja la carga.':
    'The pipe governs: here length and roughness do count, and enlarging the diameter is what lowers the head.',
  '{fuente}. Control de entrada por las ecuaciones del apéndice A con los coeficientes de la tabla A.1; control de salida por la ecuación 3.5 con los ke de la tabla C.2; n de Manning de la tabla B.1, en el extremo rugoso del rango. El manual avisa que el tope de agua embalsada —entre 1 y 1,5 diámetros— lo fija cada repartición de caminos; en un camino interno lo decide el dueño. Diseño preliminar.':
    '{fuente}. Inlet control by the equations in appendix A with the coefficients of table A.1; outlet control by equation 3.5 with the ke values of table C.2; Manning\'s n from table B.1, at the rough end of the range. The manual warns that the limit for ponded water —between 1 and 1.5 diameters— is set by each road authority; on an internal road the owner decides. Preliminary design.',

  // ── 2d-27 · El calendario agroclimático: la pantalla y sus cuatro motores ───
  'Hortalizas de hoja': 'Leafy vegetables',
  'lechuga, espinaca, acelga, rúcula': 'lettuce, spinach, chard, rocket',
  'Crucíferas': 'Brassicas',
  'brócoli, repollo, coliflor, kale': 'broccoli, cabbage, cauliflower, kale',
  'Solanáceas': 'Nightshades',
  'tomate, pimiento, berenjena': 'tomato, pepper, aubergine',
  'Cucurbitáceas': 'Cucurbits',
  'zapallo, pepino, sandía, melón': 'squash, cucumber, watermelon, melon',
  'Leguminosas': 'Legumes',
  'poroto, arveja, haba, soja': 'bean, pea, broad bean, soybean',
  'Raíces y tubérculos': 'Roots and tubers',
  'zanahoria, remolacha, ajo, papa': 'carrot, beetroot, garlic, potato',
  'Aromáticas y medicinales': 'Aromatic and medicinal',
  'albahaca, perejil, cilantro, orégano': 'basil, parsley, coriander, oregano',
  'Cereales / gramíneas': 'Cereals / grasses',
  'maíz, trigo, avena, sorgo': 'maize, wheat, oats, sorghum',
  'Frutales menores': 'Small fruit',
  'frutilla, frambuesa, arándano, higo': 'strawberry, raspberry, blueberry, fig',
  'Raíces tropicales': 'Tropical roots',
  'mandioca, batata, taro, ñame': 'cassava, sweet potato, taro, yam',
  'Musáceas': 'Musaceae',
  'banano, plátano': 'banana, plantain',
  'Frutales tropicales': 'Tropical fruit',
  'papaya, piña, mango, maracuyá': 'papaya, pineapple, mango, passion fruit',
  'Granos de clima cálido': 'Warm-climate grains',
  'arroz, sorgo, mijo, caupí': 'rice, sorghum, millet, cowpea',
  'Huerta mixta': 'Mixed vegetable garden',
  'Tomate': 'Tomato',
  'Maíz': 'Maize',
  'Alfalfa': 'Lucerne',
  'Papa': 'Potato',
  'Zapallo/Cucurb.': 'Squash/Cucurb.',
  'Soja': 'Soybean',
  'Pasturas': 'Pastures',
  'Olivo': 'Olive',
  'Girasol': 'Sunflower',
  'Sin frío invernal útil': 'No useful winter chill',
  'Frío bajo': 'Low chill',
  'Frío medio': 'Medium chill',
  'Frío alto': 'High chill',
  'Acá el frutal de hoja caduca no cuaja. La fruta viene de perennes de clima cálido, no de manzano ni de cerezo.':
    'Deciduous fruit trees do not set fruit here. Fruit comes from warm-climate perennials, not from apple or cherry.',
  'Alcanza para higuera, granado y vid, y para las variedades de bajo requerimiento de durazno y almendro. Manzano y cerezo de variedad común no van a cuajar parejo.':
    'Enough for fig, pomegranate and grapevine, and for low-chill varieties of peach and almond. Apple and cherry of common varieties will not set evenly.',
  'Entra casi todo el carozo y el pecán. Manzano, cerezo y avellano piden variedades elegidas por requerimiento, no cualquiera.':
    'Almost all stone fruit and pecan fit. Apple, cherry and hazelnut need varieties chosen by chill requirement, not just any.',
  'Frío de sobra para todo el caduco, incluido manzano, cerezo, avellano y pistacho. Acá el límite lo pone la helada tardía sobre la flor, no el frío del invierno.':
    'Chill to spare for all deciduous trees, including apple, cherry, hazelnut and pistachio. Here the limit is late frost on the blossom, not winter chill.',
  'El día nunca baja de {min} h: acá la luz no manda, mandan la temperatura y el agua.':
    'Day length never falls below {min} h: here light does not govern, temperature and water do.',
  'Cinco meses o más por debajo de las 10 h de luz ({meses}). Es medio año en que lo sembrado se conserva pero no engorda: la huerta de invierno se planta en otoño, con la planta ya hecha.':
    'Five months or more below 10 h of daylight ({meses}). That is half a year in which what is sown keeps but does not fill out: the winter vegetable garden is planted in autumn, with the plant already grown.',
  'Luz corta en {meses}: menos de 10 h de día. La temperatura de esos meses puede engañar —da para sembrar y la planta no crece—, así que la ventana real arranca cuando vuelve la luz.':
    'Short days in {meses}: less than 10 h of daylight. The temperature of those months can mislead —you can sow and the plant does not grow—, so the real window starts when the light returns.',
  'Faltan datos de clima para evaluarla.': 'Climate data are missing to assess it.',
  'El invierno es demasiado duro: {min} °C de mínima media contra {letal} °C que tolera.':
    'The winter is too harsh: mean minimum of {min} °C against the {letal} °C it tolerates.',
  'Sobrevive el invierno pero no junta calor para producir: {gdd} grados-día al año contra {pide} que pide.':
    'It survives the winter but does not gather enough heat to produce: {gdd} degree days a year against the {pide} it needs.',
  'El invierno es demasiado tibio para que despierte: {horas} horas de frío contra {pide} que pide la variedad común. Vive, pero no cuaja.':
    'The winter is too mild for it to wake up: {horas} chill hours against the {pide} the common variety needs. It lives, but does not set fruit.',
  'Justo en el límite de frío: {horas} horas contra {pide} de la variedad común. Va, pero eligiendo variedad de bajo requerimiento.':
    'Right on the chill limit: {horas} hours against {pide} for the common variety. It works, but with a low-chill variety.',
  'Pasa el invierno y junta el calor. Faltan unos {mm} mm al año que hay que reponer con riego o cosecha de agua.':
    'It gets through the winter and gathers the heat. It is short of some {mm} mm a year, to be made up with irrigation or water harvesting.',
  'Pasa el invierno, junta el calor y la lluvia alcanza sin riego.':
    'It gets through the winter, gathers the heat, and rainfall is enough without irrigation.',
  'No hay ningún mes en que la planta sobreviva a la mínima.':
    'There is no month in which the plant survives the minimum.',
  'La ventana sin frío no le alcanza: junta {gdd} grados-día y su ciclo pide {pide}.':
    'The window without cold is not enough: it gathers {gdd} degree days and its cycle needs {pide}.',
  'Se puede sembrar en cualquier mes del año.': 'It can be sown in any month of the year.',
  'Se siembra de {mes} en adelante (1 mes de ventana).':
    'Sown from {mes} onwards (1-month window).',
  'Se siembra de {mes} en adelante ({n} meses de ventana).':
    'Sown from {mes} onwards ({n}-month window).',
  'Cierra el ciclo en unos {meses} meses y pide unos {mm} mm de riego.':
    'It completes its cycle in some {meses} months and needs some {mm} mm of irrigation.',
  'Cierra el ciclo en unos {meses} meses con la lluvia sola.':
    'It completes its cycle in some {meses} months on rainfall alone.',
  'La ecorregión todavía no tiene su lista de cultivos curada: estas especies salen del catálogo por clase climática, que es más grueso. Verificá con quien cultive en tu zona.':
    'The ecoregion does not have a curated crop list yet: these species come from the catalogue by climate class, which is coarser. Check with people who grow crops in your area.',
  'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos.':
    'In this ecoregion the documented production system is {uso}, not crop farming.',
  'En esta ecorregión el uso agrícola no es la pregunta, y por eso la ficha no lleva lista de cultivos.':
    'In this ecoregion crop farming is not the question, and that is why the record has no crop list.',
  '{detalle} Lo que sigue sale del catálogo por clase climática —el clima solo— y se muestra porque el borde de un polígono no es el borde de un sistema productivo: si tu predio está en el sector que sí se trabaja, acá tenés de dónde arrancar.':
    '{detalle} What follows comes from the catalogue by climate class —climate alone— and is shown because the edge of a polygon is not the edge of a production system: if your site is in the part that is worked, here is somewhere to start.',
  'Estos diez cultivos no son los de tu ecorregión: son la lista genérica de acequia —soja, girasol, olivo, alfalfa y otros del Cono Sur— y el Kc con que se calcula el balance es el de esa lista.':
    'These ten crops are not those of your ecoregion: they are acequia\'s generic list —soybean, sunflower, olive, lucerne and others from the Southern Cone— and the Kc used for the balance is the one in that list.',
  'La ecorregión todavía no tiene su lista de cultivos curada.':
    'The ecoregion does not have a curated crop list yet.',
  'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos. {detalle}':
    'In this ecoregion the documented production system is {uso}, not crop farming. {detalle}',
  'En esta ecorregión el uso agrícola no es la pregunta. {detalle}':
    'In this ecoregion crop farming is not the question. {detalle}',
  'otro': 'other',
  'Cultivo principal': 'Main crop',
  'Sombra': 'Shade',
  'Asociado': 'Companion',
  'Cobertura de suelo': 'Ground cover',
  'Cerco vivo / cortina': 'Hedge / windbreak',
  'Abono verde': 'Green manure',
  'Óptimo': 'Optimal',
  'Posible': 'Possible',
  'No apto': 'Not suitable',
  'Helada': 'Frost',
  'Lluv.': 'Rain',
  'Seco': 'Dry',
  'Día corto': 'Short day',
  'Identificando la ecorregión: de ahí sale la lista de cultivos del lugar.':
    'Identifying the ecoregion: the local crop list comes from there.',
  'Necesitás cargar los datos climáticos para ver el calendario.':
    'You need to load the climate data to see the calendar.',
  'Calendario agroclimático': 'Agroclimatic calendar',
  'Sin heladas': 'Frost-free',
  '{n} meses': '{n} months',
  'heladas todo el año': 'frost all year round',
  'Meses secos': 'Dry months',
  '1 mes con superávit': '1 month with a surplus',
  '{n} meses con superávit': '{n} months with a surplus',
  'Mes más cálido': 'Warmest month',
  '{temp}°C media': '{temp}°C mean',
  'Mes más frío': 'Coldest month',
  'Frío invernal': 'Winter chill',
  'Horas entre 0 y 7,2 °C acumuladas de {desde} a {hasta}, estimadas desde las medias mensuales. Es el modelo en el que están publicados los requerimientos del frutal caduco, y sirve para comparar y descartar — no reemplaza una medición con registro horario en el predio.':
    'Hours between 0 and 7.2 °C accumulated from {desde} to {hasta}, estimated from monthly means. It is the model in which deciduous fruit requirements are published, and it serves to compare and rule out — it does not replace an hourly record taken on the site.',
  'Condiciones mensuales': 'Monthly conditions',
  'T: {min}–{max}°C (media {media}°C)': 'T: {min}–{max}°C (mean {media}°C)',
  'Precip: {mm}mm | Balance: {bal}mm': 'Precip: {mm}mm | Balance: {bal}mm',
  'Luz: {h} h de día': 'Light: {h} h of daylight',
  'Ventanas de siembra': 'Sowing windows',
  'Familia': 'Family',
  '{familia} en {mes}: {veredicto}': '{familia} in {mes}: {veredicto}',
  'No se lista 1 familia más: en este clima no tiene ningún mes posible.':
    '1 more family is not listed: in this climate it has no possible month.',
  'No se listan {n} familias más: en este clima no tienen ningún mes posible.':
    '{n} more families are not listed: in this climate they have no possible month.',
  'Los meses de día corto ya están descontados de la tabla: la temperatura sola los daba por buenos.':
    'Short-day months are already taken out of the table: temperature alone passed them as good.',
  'En esta ecorregión': 'In this ecoregion',
  '{viables} de {total} cierran acá': '{viables} of {total} complete their cycle here',
  'Cada especie se cruza con los doce meses del predio en el orden en que decide cualquiera que planifica: primero si sobrevive a la mínima, después si junta el calor que su ciclo pide, y recién al final cuánta agua falta. Un cultivo que no sobrevive no se salva con riego, así que el agua no decide.':
    'Each species is run against the site\'s twelve months in the order any planner decides: first whether it survives the minimum, then whether it gathers the heat its cycle needs, and only at the end how much water is missing. A crop that does not survive is not saved by irrigation, so water does not decide.',
  'El clima también permite': 'The climate also allows',
  'Estas no figuran en la ficha de la ecorregión y el clima del predio las banca. Son una pista, no una recomendación: preguntá en la zona antes de plantar cualquiera de éstas.':
    'These are not in the ecoregion\'s record and the site\'s climate supports them. They are a clue, not a recommendation: ask locally before planting any of them.',
  'Grados-día de crecimiento': 'Growing degree days',
  'Base:': 'Base:',
  'GDD anual: *{gdd}* °C·día': 'Annual GDD: *{gdd}* °C·day',
  'Balance hídrico por cultivo': 'Water balance by crop',
  'De dónde salen estos cultivos.': 'Where these crops come from.',
  'ETc = ETP × Kc {kc} — *Sin déficit hídrico*': 'ETc = PET × Kc {kc} — *No water deficit*',
  'ETc = ETP × Kc {kc} — *1 mes con déficit*': 'ETc = PET × Kc {kc} — *1 month with a deficit*',
  'ETc = ETP × Kc {kc} — *{n} meses con déficit*':
    'ETc = PET × Kc {kc} — *{n} months with a deficit*',
  'Kc promedio FAO-56 simplificado. No reemplaza diseño agronómico específico.':
    'Simplified FAO-56 average Kc. It does not replace a specific agronomic design.',
  'Detalle mensual': 'Monthly detail',
  'Fuente: {fuente}. Temperaturas promedio históricas — orientativas.':
    'Source: {fuente}. Historical average temperatures — indicative.',

  // ── 2d-29 · La manguera móvil y las trampas de aire ─────────────────────────
  'Si el tramo final es manguera móvil': 'If the last stretch is a portable hose',
  'Una manguera no es un caño nuevo de catálogo. El único ensayo publicado que la midió da un coeficiente de rugosidad más desfavorable que el del caño, y la diferencia no es menor: la fórmula va a la potencia 1,852, así que pasar de {catalogo} a {medido} es un *21 % más de pérdida* sobre la misma manguera. Y el error está del lado peligroso: el número de catálogo hace parecer suficiente una manguera que no alcanza.':
    'A hose is not a brand-new catalogue pipe. The only published trial that measured it gives a roughness coefficient less favourable than the pipe\'s, and the difference is not small: the formula is raised to the power 1.852, so going from {catalogo} to {medido} means *21 % more loss* over the same hose. And the error is on the dangerous side: the catalogue number makes a hose that falls short look sufficient.',
  'Largo de la manguera (m)': 'Hose length (m)',
  '{mm} mm interior': '{mm} mm inner',
  'Pierde': 'Loses',
  'con el caño de catálogo daría {m} m': 'with catalogue pipe it would give {m} m',
  'Queda en la punta': 'Left at the end',
  'a {v} m/s · techo {tope}': 'at {v} m/s · limit {tope}',
  'Con esa carga y ese largo no llega ningún diámetro de la serie.':
    'With that head and that length no diameter in the series gets there.',
  '{tajrishy}. El ensayo midió 76 y 102 mm: para una manguera más fina acequia usa el más desfavorable de los dos en vez de extrapolar un valor que nadie midió. Los límites de velocidad y de presión de trabajo son de {nrcs}.':
    '{tajrishy}. The trial measured 76 and 102 mm: for a thinner hose acequia uses the less favourable of the two instead of extrapolating a value nobody measured. The limits on velocity and working pressure come from {nrcs}.',
  'Trampas de aire: 1 ventosa sobre esta traza': 'Air traps: 1 air valve on this route',
  'Trampas de aire: {n} ventosas sobre esta traza': 'Air traps: {n} air valves on this route',
  'Una cañería que sube y baja junta aire en los puntos altos, y una burbuja atrapada estrangula la sección: la línea pierde caudal sin que se rompa nada y sin que haya nada que ver. Es la falla más difícil de encontrar de una red rural, porque el síntoma es «llega menos que antes» y la causa está enterrada en una loma. La norma da tres criterios geométricos y acequia los aplica sobre este perfil.':
    'A pipeline that goes up and down gathers air at the high points, and a trapped bubble chokes the section: the line loses flow without anything breaking and without anything to see. It is the hardest fault to find in a rural network, because the symptom is “less arrives than before” and the cause is buried in a rise. The standard gives three geometric criteria and acequia applies them to this profile.',
  'Prominencia mínima para contar como punto alto (m)':
    'Minimum prominence to count as a high point (m)',
  'Este umbral es de acequia, no de la norma: la norma dice «todos los puntos altos» porque quien la escribió tenía un plano, no un modelo de elevación con ruido. Con un DEM de 30 m, bajarlo mucho marca ventosas que no existen; con un DEM de dron se puede bajar.':
    'This threshold is acequia\'s, not the standard\'s: the standard says “all high points” because whoever wrote it had a plan, not a noisy elevation model. With a 30 m DEM, lowering it a lot marks air valves that do not exist; with a drone DEM it can be lowered.',
  '*{motivo}* — {detalle}': '*{motivo}* — {detalle}',
  '{nrcs}: ventosa en todos los puntos altos; una cada {espaciado} m (2.500 pies) en tramos parejos; y de doble efecto en los quiebres hacia abajo de más de {grados}°. El orificio de purga continua va de {orificioMin} a {orificioMax} mm. *CAV* purga aire con la línea en presión, *AVR* lo saca al llenar y lo deja entrar al vaciar. Si en un punto alto ya hay un bebedero o un hidrante, la salida ventea y la norma no pide ventosa. El perfil es el del terreno: la cañería se supone enterrada a tapada constante.':
    '{nrcs}: an air valve at every high point; one every {espaciado} m (2,500 feet) on even stretches; and a double-acting one at downward breaks of more than {grados}°. The continuous release orifice ranges from {orificioMin} to {orificioMax} mm. *CAV* releases air with the line under pressure, *AVR* lets it out on filling and in on emptying. If there is already a trough or a hydrant at a high point, the outlet vents and the standard asks for no air valve. The profile is the ground\'s: the pipeline is assumed buried at constant cover.',
  'Punto alto': 'High point',
  'Quiebre hacia abajo': 'Downward break',
  'Tramo largo': 'Long stretch',
  'Entrada': 'Input',
  'Extremo': 'End',
  'Interpolado entre los dos diámetros medidos en el ensayo.':
    'Interpolated between the two diameters measured in the trial.',
  'El ensayo midió 76 y 102 mm; {d} mm queda por debajo. Se usa C = {c}, el más desfavorable de los dos medidos, en lugar de extrapolar.':
    'The trial measured 76 and 102 mm; {d} mm is below that. C = {c} is used, the less favourable of the two measured, instead of extrapolating.',
  'El ensayo midió 76 y 102 mm; {d} mm queda por encima. Se usa C = {c} para no acreditarle a la manguera una lisura que no se midió.':
    'The trial measured 76 and 102 mm; {d} mm is above that. C = {c} is used so as not to credit the hose with a smoothness that was not measured.',
  'La velocidad es de {v} m/s y la norma de cañerías de riego pone el techo en {tope} m/s (5 pies/s) cuando la línea termina en una canilla, que es el caso de toda manguera. No es por fricción: es por el golpe al cerrar.':
    'The velocity is {v} m/s and the irrigation pipeline standard sets the limit at {tope} m/s (5 feet/s) when the line ends in a tap, which is the case with every hose. It is not because of friction: it is because of the shock on closing.',
  'Sin largo equivalente por acoples: la cuenta es sólo fricción del tubo. La norma pide incluir las pérdidas locales de acoples, codos y canillas.':
    'No equivalent length for couplings: the sum is pipe friction only. The standard asks for local losses at couplings, elbows and taps to be included.',
  'Si la manguera no trae presión nominal impresa —el caso habitual—, la norma la limita a {carga} m.c.a. de carga de trabajo; y cuando sí la trae, sólo se puede usar el {pct} % de esa nominal como margen contra el golpe de ariete.':
    'If the hose has no nominal pressure printed on it —the usual case—, the standard limits it to {carga} m head of working pressure; and when it does, only {pct} % of that nominal value can be used, as a margin against water hammer.',
  'Ningún diámetro de la serie llega con esa carga y esa longitud: hay que acortar la tirada, subir la toma o poner una bomba.':
    'No diameter in the series gets there with that head and that length: shorten the run, raise the intake or fit a pump.',
  'Con el coeficiente de catálogo (C = {c}) habría alcanzado la de {pulgadas}. Con el medido en manguera no alcanza: es el error que hace comprar una manguera chica.':
    'With the catalogue coefficient (C = {c}) the {pulgadas} one would have been enough. With the one measured on hose it is not: that is the mistake that leads to buying too small a hose.',
  'El perfil no tiene suficientes puntos para analizar.':
    'The profile does not have enough points to analyse.',
  'Punto alto de {prominencia} m de prominencia. Acá se junta el aire mientras la línea trabaja: va una purga continua.':
    'High point with {prominencia} m of prominence. Air gathers here while the line is working: it needs a continuous release valve.',
  'La traza quiebra {grados}° hacia abajo. No es una loma, pero la norma pide ventosa de doble efecto igual: en el llenado el aire se queda acá.':
    'The route breaks {grados}° downwards. It is not a rise, but the standard asks for a double-acting air valve anyway: on filling, the air stays here.',
  'Entrada de la línea: ventosa de doble efecto para el llenado y para que no se aplaste al vaciarse.':
    'Line inlet: double-acting air valve for filling and so that the pipe does not collapse on emptying.',
  'Extremo de la línea. Si termina en una salida abierta —un bebedero sin válvula— ya ventea y no hace falta.':
    'End of the line. If it finishes in an open outlet —a trough without a valve— it already vents and none is needed.',
  'Tramo largo sin punto alto: la norma pide una ventosa cada {tope} m (2.500 pies) aunque el terreno sea parejo.':
    'Long stretch with no high point: the standard asks for an air valve every {tope} m (2,500 feet) even on even ground.',
  'En el punto alto de {d} m ya hay una salida: la norma no pide ventosa ahí, porque la salida ventea.':
    'There is already an outlet at the high point at {d} m: the standard asks for no air valve there, because the outlet vents.',
  'La línea mide {largo} m. La norma avisa que en cañerías de más de {tope} m puede hacer falta ventear de más para poder llenarla.':
    'The line is {largo} m long. The standard warns that pipelines over {tope} m may need extra venting to be filled.',
  'No hay ningún punto alto de más de {prom} m de prominencia en esta traza. Con un DEM de 30 m eso puede ser el terreno o puede ser el dato: si la traza se va a enterrar, conviene bajar el umbral o relevar el perfil con GPS.':
    'There is no high point with more than {prom} m of prominence on this route. With a 30 m DEM that may be the ground or it may be the data: if the route is going to be buried, lower the threshold or survey the profile with GPS.',

  // ── 2d-30 · la cobertura del suelo ──────────────────────────────────────────
  'Cobertura del suelo (satelital)': 'Land cover (satellite)',
  'Marcá los mojones del predio para analizar su cobertura vegetal.':
    'Set the site\'s markers to analyse its plant cover.',
  'Marcá al menos 3 mojones para delimitar el predio.':
    'Set at least 3 markers to outline the site.',
  'No se pudo obtener la cobertura.': 'The land cover could not be retrieved.',
  'Analizando cobertura…': 'Analysing land cover…',
  'Volver a analizar': 'Analyse again',
  'Analizar cobertura del predio': 'Analyse the site\'s land cover',
  'Arbolado': 'Tree cover',
  'Construido / urbano': 'Built-up / urban',
  'Suelo desnudo / ralo': 'Bare / sparse soil',
  'Humedal herbáceo': 'Herbaceous wetland',
  'Forraje medido en clases de cobertura como las de este predio: *{min} a {max} kg MS/ha·año*.':
    'Forage measured in land cover classes like this site\'s: *{min} to {max} kg DM/ha·year*.',
  'Es una banda y no un número: sale de {sitios} sitios medidos en el mundo, y se calculó sobre el {pct} % del predio.':
    'It is a band and not a number: it comes from {sitios} sites measured around the world, and was calculated over {pct} % of the site.',
  'Pastoreo muestra otro número y no mide lo mismo que este.':
    'Grazing shows another number and does not measure the same thing as this one.',
  'Esta banda sale de mediciones de campo en sitios cuya cobertura satelital es como la de acá: doce sitios, cuatro continentes. El de Pastoreo sale de la lluvia anual y no mira qué crece encima. Cuando difieren mucho es porque el predio tiene monte o suelo desnudo, y el de la lluvia no lo sabe.':
    'This band comes from field measurements at sites whose satellite land cover is like the one here: twelve sites, four continents. The Grazing one comes from annual rainfall and does not look at what grows on top. When they differ a lot it is because the site has woodland or bare soil, and the rainfall one does not know.',
  'Lo que la banda no puede estrechar es justo lo que más mueve el número: cuánta luz llega al piso. Medido contra su propio rodal, la capa herbácea de un bosque va del 0,4 % bajo conífera cerrada al 92 % en una pradera con leñosas dispersas —un factor 236— y la clase de cobertura no distingue entre esos dos. Por eso hay una banda ancha en vez de un número cómodo.':
    'What the band cannot narrow is exactly what moves the number most: how much light reaches the ground. Measured against its own stand, the herb layer of a forest ranges from 0.4 % under closed conifers to 92 % in a meadow with scattered woody plants —a factor of 236— and the land cover class does not tell those two apart. That is why there is a wide band instead of a comfortable number.',
  'Hay una medición que lo muestra adentro de un solo bosque: en Colorado, las parcelas bajo dosel de pino y las aberturas del mismo rodal, cosechadas el mismo día, dan 39 y 658 kg MS/ha·año. El clima de las dos es idéntico.':
    'One measurement shows it inside a single forest: in Colorado, plots under pine canopy and openings in the same stand, harvested on the same day, give 39 and 658 kg DM/ha·year. The climate of both is identical.',
  'Alta proporción de suelo desnudo/impermeable: esperá más escorrentía (CN alto).':
    'High share of bare/impervious ground: expect more runoff (high CN).',
  'Buena cobertura arbórea: menor escorrentía y más infiltración (CN bajo).':
    'Good tree cover: less runoff and more infiltration (low CN).',
  'Cobertura mixta: escorrentía moderada.': 'Mixed cover: moderate runoff.',
  'Cobertura dominante: {clase} ({pct} %).': 'Dominant cover: {clase} ({pct} %).',
  '{pct} % de bosque/arbolado — valor para biodiversidad, sombra y captura de carbono.':
    '{pct} % forest/tree cover — value for biodiversity, shade and carbon capture.',
  '{pct} % de suelo desnudo/ralo: prioridad de restauración con cobertura vegetal.':
    '{pct} % bare/sparse soil: a restoration priority, with plant cover.',
  '{pct} % construido/urbano dentro del polígono — revisá que el límite del predio sea correcto.':
    '{pct} % built-up/urban inside the polygon — check that the site boundary is right.',
  '{pct} % de cultivo: base para planificar rotaciones y riego por sector.':
    '{pct} % crops: a basis for planning rotations and irrigation by sector.',
  'Predio mayormente natural. Usá el % de pastizal/arbusto para calibrar la carga de pastoreo.':
    'Mostly natural site. Use the % of grassland/shrubs to calibrate the stocking rate.',
  '{pct} % del predio tiene clases sin ninguna medición de campo ({clases}): queda afuera de la banda.':
    '{pct} % of the site has classes with no field measurement at all ({clases}): it is left out of the band.',
  'La banda se calculó sobre el {pct} % del predio, así que dice poco del resto.':
    'The band was calculated over {pct} % of the site, so it says little about the rest.',
  'La clase de cobertura sola no define el forraje: entre los sitios medidos de estas clases hay un factor {factor}. Lo que estrecha la banda es la lluvia, y el dosel cuando hay monte.':
    'The land cover class alone does not define the forage: among the sites measured in these classes there is a factor of {factor}. What narrows the band is rainfall, and the canopy where there is woodland.',

  // ── 2d-31 · lo que se escapaba por el agujero del paréntesis ────────────────
  'Volumen embalsado integrando la elevación de {relieve} bajo el nivel de agua (orientativo). El movimiento de tierra y la eficiencia del sitio están más abajo, según el tipo de obra.':
    'Stored volume from integrating the elevation of {relieve} below the water level (indicative). The earthworks and the site efficiency are further down, depending on the type of works.',
  '{agua} m³ de agua ÷ {tierra} m³ de tierra movida (en banco, con factor de contracción {factor}).':
    '{agua} m³ of water ÷ {tierra} m³ of earth moved (bank volume, with shrinkage factor {factor}).',
  'm³ de agua embalsada ÷ m³ del muro (terraplén). Cuanto más agua se embalsa con menos muro —un buen cuello de botella entre laderas— mayor la eficiencia y mejor el sitio elegido.':
    'm³ of water stored ÷ m³ of wall (embankment). The more water is stored with less wall —a good bottleneck between hillsides— the higher the efficiency and the better the chosen site.',
  'Elegí el lado del muro (paso 3) para delinear su cuenca de aporte.':
    'Choose the side for the wall (step 3) to delineate its contributing catchment.',
  'Cargá el clima (pestaña Clima) para simular el balance mensual de agua.':
    'Load the climate (Climate tab) to simulate the monthly water balance.',
  'Ponderado por lo que ve el satélite: {clases}{mas}. Es el mismo criterio con el que se dimensionan swales y cuenca.':
    'Weighted by what the satellite sees: {clases}{mas}. It is the same criterion used to size swales and the catchment.',
  'Vos tenés: {ejemplos}. Descanso de {fresco} días con tiempo fresco y {caluroso} con calor.':
    'You have: {ejemplos}. Rest period of {fresco} days in cool weather and {caluroso} in the heat.',
  'Del plano salen {pct} % que no es tierra de pastoreo ({cuales}), así que la superficie arranca en {ha} ha y no en {total}.':
    'From the plan, {pct} % is not grazing land ({cuales}), so the area starts at {ha} ha and not at {total}.',
  '{m3} m³ útiles · {muertos} muertos': '{m3} m³ usable · {muertos} dead',
  'Los trimestres salen de las superficies y los consumos de *Captación*, que es la pestaña que los tiene. Sin eso acá sólo está la reserva, y falta la mitad de la pregunta.':
    'The quarters come from the surfaces and the consumption in *Harvesting*, which is the tab that has them. Without that, only the reserve is here, and half the question is missing.',
  '{m3} m³/año · {pct} %': '{m3} m³/year · {pct} %',
  ' · {v} m³ tierra/m³ agua': ' · {v} m³ earth/m³ water',
  'El techo del sitio (Yp), según el agua que tuviera el perfil':
    'The site\'s upper limit (Yp), according to the water the profile held',

  // ── 2d-38c · el master plan por etapas ──────────────────────────────────────
  'Geografía': 'Geography',
  'Accesos': 'Access',
  'Sistemas': 'Systems',
  'Estructuras': 'Structures',
  'Subdivisiones': 'Subdivisions',

  // ── La bitácora de campo sobre el mapa ──────────────────────────────────────
  'No se pudo leer lo que anotaste en este predio.':
    'What you noted on this site could not be read.',
  'Leyendo…': 'Reading…',
  'Probar de nuevo': 'Try again',
  'Es para mirar: no sale en el plano que se exporta.':
    'It is for viewing: it does not appear on the exported plan.',
  'Anotar o borrar': 'Note or delete',
  'Medido en el campo: {valor} {unidad}': 'Measured in the field: {valor} {unidad}',
  'Foto de campo': 'Field photo',
  'No se pudieron traer todas las fotos.': 'Not all the photos could be retrieved.',
  'Obra de agua': 'Water works',
  'Cómo respondió una zanja, un camellón, un canal o el vertedero de una represa.':
    'How a ditch, a berm, a channel or a dam\'s spillway responded.',
  'Nivel de la represa, una vertiente que apareció, un bajo anegado, un pozo.':
    'The dam\'s level, a hillside spring that appeared, a waterlogged low area, a well.',
  'Erosión': 'Erosion',
  'Una cárcava nueva, un socavón, una barranca que se corrió.':
    'A new gully, a washout, a bank that has moved.',
  'Una calicata, una capa dura, un piso de arado, dónde se encharca y no infiltra.':
    'A test pit, a hard layer, a plough pan, where water stands and does not infiltrate.',
  'Una plantación, el rebrote después del pastoreo, cobertura muerta, una especie que apareció.':
    'A planting, the regrowth after grazing, dead cover, a species that appeared.',
  'Ganado': 'Livestock',
  'Dónde pastorearon, un abrevadero, un alambrado, el estado de un potrero.':
    'Where they grazed, a watering place, a fence, the state of a paddock.',
  'Lo que pasó': 'What happened',
  'La tormenta del sábado, una helada, granizo, una seca que se estira.':
    'Saturday\'s storm, a frost, hail, a drought that drags on.',
  'Otro': 'Other',
  'Lo que no entra en ninguna de las anteriores.': 'Whatever does not fit any of the above.',
  'ene': 'Jan',
  'feb': 'Feb',
  'mar': 'Mar',
  'abr': 'Apr',
  'may': 'May',
  'jun': 'Jun',
  'jul': 'Jul',
  'ago': 'Aug',
  'sep': 'Sep',
  'oct': 'Oct',
  'nov': 'Nov',
  'dic': 'Dec',

  // ── La bitácora de campo ────────────────────────────────────────────────────
  'La memoria del predio': 'The site\'s memory',
  'Lo que viste parado en el lugar: cómo trabajó una zanja en la tormenta, hasta dónde llegó el agua en la represa, la cárcava que antes no estaba. Todo lo demás que acequia sabe de este predio lo calculó a partir de datos de satélite; esto lo sabe porque fuiste.':
    'What you saw standing there: how a ditch worked in the storm, how far the water reached in the dam, the gully that was not there before. Everything else acequia knows about this site it calculated from satellite data; this it knows because you went.',
  '*No es la bitácora de diseño.* Esa es la Escala de permanencia del mapa, donde se anota lo que se decidió. Acá va lo que pasó, y no se deshace: una decisión se revisa, una tormenta no.':
    '*This is not the design log.* That one is the map\'s Scale of Permanence, where decisions are noted. Here goes what happened, and it cannot be undone: a decision can be revised, a storm cannot.',
  'Este navegador no sabe dónde está. Escribí las coordenadas.':
    'This browser does not know where it is. Type the coordinates.',
  'No se pudo tomar la ubicación. Escribí las coordenadas o usá el centro del predio.':
    'Your location could not be obtained. Type the coordinates or use the centre of the site.',
  'Anotado.': 'Noted.',
  'No se pudo guardar la entrada.': 'The entry could not be saved.',
  '¿Borrar esta entrada y su foto? No se puede deshacer.':
    'Delete this entry and its photo? This cannot be undone.',
  'No se pudo borrar la entrada.': 'The entry could not be deleted.',
  'La bitácora se anota sobre un proyecto guardado, porque lo que se registra es lo que pasó en *ese* predio. Dibujá el terreno en el mapa y guardalo; después volvé acá.':
    'The log is kept on a saved project, because what is recorded is what happened on *that* site. Draw the land on the map and save it; then come back here.',
  '*La bitácora todavía no está instalada en la base.* La pantalla está publicada, pero la tabla que guarda las entradas no se creó. Nada de lo que cargues acá se guardaría, así que el formulario no se muestra.':
    '*The log is not installed in the database yet.* The screen is published, but the table that keeps the entries has not been created. Nothing you entered here would be saved, so the form is not shown.',
  'Ir a anotar lo que viste': 'Go and note what you saw',
  'Anotar lo que viste': 'Note what you saw',
  '¿Cuándo pasó?': 'When did it happen?',
  '¿De qué se trata?': 'What is it about?',
  '¿Qué viste?': 'What did you see?',
  'La zanja de la loma trabajó toda la tormenta y desbordó por el extremo norte, donde el camellón quedó bajo.':
    'The ditch on the rise worked right through the storm and overflowed at the north end, where the berm was left low.',
  '¿Dónde?': 'Where?',
  'Buscando…': 'Searching…',
  'Estoy acá (GPS)': 'I am here (GPS)',
  'El centro del predio': 'The centre of the site',
  '¿Mediste algo? (opcional)': 'Did you measure anything? (optional)',
  'Unidad…': 'Unit…',
  'Lo que midas queda guardado como medición tuya, con la fecha, y no se mezcla nunca con lo que calcularon los análisis: son dos cosas distintas y la app las muestra separadas.':
    'Whatever you measure is kept as your own measurement, with the date, and is never mixed with what the analyses calculated: they are two different things and the app shows them apart.',
  'Cómo medir el suelo cubierto': 'How to measure covered soil',
  'Fotos (hasta {maximo})': 'Photos (up to {maximo})',
  'sacar': 'remove',
  'Anotar': 'Note it',
  'Lo anotado': 'What has been noted',
  'No se pudo leer lo anotado.': 'The notes could not be read.',
  'Todavía no hay ninguna entrada en este predio. La primera suele ser la foto de una obra después de la primera lluvia fuerte: es la única forma de saber si funcionó.':
    'There are no entries on this site yet. The first is usually a photo of the works after the first heavy rain: it is the only way to know whether they worked.',
  'borrar': 'delete',
  'La entrada tiene que pertenecer a un proyecto guardado.':
    'The entry has to belong to a saved project.',
  'Poné la fecha en que pasó.': 'Enter the date it happened.',
  'Esa fecha no existe.': 'That date does not exist.',
  'No se puede anotar algo que todavía no pasó.':
    'You cannot note something that has not happened yet.',
  'Falta el punto donde pasó: tocá «Estoy acá», usá el centro del predio o escribí las coordenadas.':
    'The point where it happened is missing: tap “I am here”, use the centre of the site or type the coordinates.',
  'Elegí de qué se trata.': 'Choose what it is about.',
  'Escribí qué viste. Una foto sola no dice qué se estaba mirando.':
    'Write what you saw. A photo on its own does not say what was being looked at.',
  'La nota no puede pasar de {maximo} caracteres.':
    'The note cannot be longer than {maximo} characters.',
  'La medición tiene que ser un número.': 'The measurement has to be a number.',
  'Una medición sin unidad es un número sin significado: elegí la unidad.':
    'A measurement without a unit is a number without meaning: choose the unit.',
  'Pusiste la unidad pero no el valor medido.': 'You entered the unit but not the measured value.',
  'Hasta {maximo} fotos por entrada.': 'Up to {maximo} photos per entry.',
  'milímetros (lluvia del pluviómetro, espesor)': 'millimetres (rain gauge reading, thickness)',
  'centímetros': 'centimetres',
  'metros (profundidad, altura, largo)': 'metres (depth, height, length)',
  'metros cúbicos': 'cubic metres',
  'litros por segundo (caudal de una vertiente o una salida)':
    'litres per second (flow rate of a hillside spring or an outlet)',
  'hectáreas': 'hectares',
  'por ciento (cobertura, humedad declarada por un aparato)':
    'per cent (cover, moisture given by an instrument)',

  // ── Cómo medir el suelo cubierto ────────────────────────────────────────────
  'Elegí un lugar que represente al campo, parate donde vas a empezar y tocá «Estoy acá».':
    'Choose a place that represents the land, stand where you are going to start and tap “I am here”.',
  'Hacé una marca en la punta de la bota y caminá derecho. Cada dos pasos, mirá qué hay debajo de la marca.':
    'Make a mark on the toe of your boot and walk straight ahead. Every two steps, look at what is under the mark.',
  'Si hay pasto u hojarasca, o lo tapa un arbusto, está cubierto. Si es tierra o piedra a la vista, no.':
    'If there is grass or leaf litter, or a shrub covers it, it is covered. If you can see earth or stone, it is not.',
  'Contá {puntos} puntos. Los que estaban cubiertos son el porcentaje: anotalo donde dice «¿Mediste algo?».':
    'Count {puntos} points. The ones that were covered are the percentage: enter it where it says “Did you measure anything?”.',
  'Agregá en la nota para qué lado caminaste. El año que viene repetilo igual, en la misma época y desde el mismo punto.':
    'Add in the note which way you walked. Next year repeat it the same way, at the same time of year and from the same point.',
  'Es el método del punto al paso (Evans y Love, 1957).':
    'It is the step-point method (Evans and Love, 1957).',
  'Suelo cubierto, {puntos} puntos al paso.': 'Covered soil, {puntos} step points.',

  // ── Los días y las fechas de una medición ───────────────────────────────────
  'domingo': 'Sunday',
  'lunes': 'Monday',
  'martes': 'Tuesday',
  'miércoles': 'Wednesday',
  'jueves': 'Thursday',
  'viernes': 'Friday',
  'sábado': 'Saturday',
  'hace menos de una hora': 'less than an hour ago',
  'hace una hora': 'an hour ago',
  'hace {horas} horas': '{horas} hours ago',

  // ── El pronóstico del predio ────────────────────────────────────────────────
  'No se pudo traer el pronóstico.': 'The forecast could not be retrieved.',
  'Lo que viene': 'What is coming',
  'Trayendo el pronóstico del predio…': 'Fetching the site\'s forecast…',
  'Pronóstico del predio': 'Site forecast',
  'Nada que amerite ir a ver: no se pronostican lluvias grandes para este punto ni mínimas bajo cero en los próximos días.':
    'Nothing worth going out to see: no heavy rain is forecast for this point, nor minimums below zero, in the coming days.',
  'Mínima': 'Minimum',
  'Máxima': 'Maximum',
  'Sin la serie climática de este punto no se puede decir si una lluvia es grande acá: los milímetros están, los avisos de lluvia no. Los de helada no la necesitan.':
    'Without this point\'s climate series it cannot be said whether a rainfall is heavy here: the millimetres are there, the rain warnings are not. The frost ones do not need it.',
  'Buscando la serie climática del punto para saber si esta lluvia es grande acá…':
    'Looking up the point\'s climate series to know whether this rainfall is heavy here…',
  'modelo corrido {cuando}': 'model run {cuando}',
  'MET Norway, Locationforecast 2.0 (modelo global, 9 días)':
    'MET Norway, Locationforecast 2.0 (global model, 9 days)',
  'Basado en datos del Instituto Meteorológico de Noruega (MET Norway)':
    'Based on data from the Norwegian Meteorological Institute (MET Norway)',
  'Los totales por día y los avisos los calcula acequia: MET Norway no responde por ellos.':
    'The daily totals and the warnings are calculated by acequia: MET Norway is not responsible for them.',
  'Se pronostican {mm} mm de lluvia en el día. Una lluvia diaria así vuelve acá cada {retorno} años.':
    '{mm} mm of rain are forecast for the day. A daily rainfall like that returns here every {retorno} years.',
  'Se pronostican {mm} mm de lluvia en el día: una lluvia que en este punto vuelve cada {retorno} años.':
    '{mm} mm of rain are forecast for the day: a rainfall that returns every {retorno} years at this point.',
  'Se pronostican {mm} mm de lluvia en el día, más que la lluvia diaria que en este punto vuelve cada 100 años.':
    '{mm} mm of rain are forecast for the day, more than the daily rainfall that returns every 100 years at this point.',
  'La mínima baja a {tmin} °C.': 'The minimum drops to {tmin} °C.',
  'Es el día de ir a ver la obra trabajando: por dónde entra el agua, si el vertedero descarga, hasta dónde sube la represa. Miralo desde un lugar alto: no cruces agua que corre ni te pares aguas abajo de un muro. Si hay movimiento de tierra abierto, conviene taparlo antes.':
    'This is the day to go and see the works in action: where the water comes in, whether the spillway discharges, how high the dam rises. Watch from high ground: do not cross running water or stand downstream of a dam wall. If there are open earthworks, cover them beforehand.',
  'Mirá la plantación nueva y dónde se queda el aire frío. Lo que veas, anotalo.':
    'Look at the new planting and at where the cold air settles. Whatever you see, note it.',

  // ── Los avisos de lluvia por correo ─────────────────────────────────────────
  'No se pudo leer si los tenés prendidos. Recargá la página para probar de nuevo.':
    'It could not be read whether you have them on. Reload the page to try again.',
  'No se pudieron actualizar los avisos con el lugar nuevo del predio.':
    'The alerts could not be updated with the site\'s new location.',
  'No se pudieron apagar. Siguen prendidos: probá de nuevo.':
    'They could not be turned off. They are still on: try again.',
  'No se pudieron prender. Probá de nuevo.': 'They could not be turned on. Try again.',
  'Avisame por correo antes de una lluvia grande': 'Email me before heavy rain',
  'Para prenderlos hace falta la serie climática de este punto, que dice qué lluvia es grande acá.':
    'To turn them on you need this point\'s climate series, which says what counts as heavy rain here.',
  'A {correo}, hasta {dias} días antes, si se pronostican {mm} mm o más en un día: la lluvia que acá vuelve cada {anios} años. Es un pronóstico, no una alerta oficial.':
    'To {correo}, up to {dias} days ahead, if {mm} mm or more are forecast in one day: the rainfall that returns here every {anios} years. It is a forecast, not an official warning.',
  'Última revisión: {cuando}. Se revisa una vez por día.':
    'Last check: {cuando}. It is checked once a day.',
  'Todavía no se revisó: se revisa una vez por día.': 'Not checked yet: it is checked once a day.',
  'Hace más de dos días que no se puede revisar este predio. Por ahora no cuentes con el correo: seguí el pronóstico por tu cuenta.':
    'This site has not been checked for more than two days. For now do not count on the email: follow the forecast yourself.',

  // ── El espejo de agua, desde el satélite ────────────────────────────────────
  'Cómo viene el agua': 'How the water is doing',
  'Midiendo el espejo de agua del predio desde satélite…':
    'Measuring the site\'s water surface from satellite…',
  'El espejo de agua del predio': 'The site\'s water surface',
  'Despejado': 'Clear',
  'tapado': 'clouded over',
  'muy chico': 'very small',
  'Se mide con el índice NDWI sobre imágenes de 10 m por píxel, descartando las fechas con menos del {minimo} % del predio despejado. Un techo metálico o un manto de nieve pueden contarse como agua, y un espejo chico queda dentro del error de borde: esto dice cómo viene, no reemplaza ir a medir.':
    'It is measured with the NDWI index on images at 10 m per pixel, discarding dates with less than {minimo} % of the site clear. A metal roof or a blanket of snow may be counted as water, and a small water surface falls within the edge error: this says how it is doing, it does not replace going out to measure.',
  'Copernicus Sentinel-2 L2A, índice NDWI (McFeeters, 1996)':
    'Copernicus Sentinel-2 L2A, NDWI index (McFeeters, 1996)',
  'En ese período no hubo ninguna imagen utilizable del predio.':
    'In that period there was no usable image of the site.',
  'Las {fechas} fechas con imagen quedaron tapadas por nubes. No hay medición, pero tampoco quiere decir que no haya agua.':
    'The {fechas} dates with an image were covered by cloud. There is no measurement, but that does not mean there is no water.',
  'El {fecha} había {ha} ha de espejo de agua adentro del predio.':
    'On {fecha} there were {ha} ha of water surface inside the site.',
  'El espejo creció de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'The water surface grew from {antes} to {ahora} ha between {fecha_antes} and {fecha_ahora}.',
  'El espejo bajó de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'The water surface fell from {antes} to {ahora} ha between {fecha_antes} and {fecha_ahora}.',
  'El espejo se mantuvo cerca de {ha} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'The water surface stayed close to {ha} ha between {fecha_antes} and {fecha_ahora}.',
  'Hay agua adentro del predio, pero el espejo es más chico que {minimo} ha y a 10 m por píxel eso es todo borde: se ve que está, no cuánto mide.':
    'There is water inside the site, but the water surface is smaller than {minimo} ha, and at 10 m per pixel that is all edge: it can be seen that it is there, not how large it is.',
  'No se detectó agua abierta adentro del predio en ninguna de las {fechas} fechas despejadas.':
    'No open water was detected inside the site on any of the {fechas} clear dates.',
  'Si el agua subió, es el momento de ver hasta dónde llegó y si el vertedero trabajó. Sacá la foto desde el mismo lugar de la vez anterior.':
    'If the water rose, now is the time to see how far it reached and whether the spillway worked. Take the photo from the same place as last time.',
  'Una bajada fuerte puede ser consumo, evaporación o una pérdida. Mirá el pie del muro y el vaso.':
    'A sharp fall may be use, evaporation or a leak. Look at the toe of the dam wall and the basin.',
  'No se pudo medir el espejo de agua.': 'The water surface could not be measured.',

  // ── El vigor de la vegetación, desde el satélite ────────────────────────────
  '{min} a {max}': '{min} to {max}',
  'Cómo viene la vegetación': 'How the vegetation is doing',
  'Midiendo el vigor de la vegetación. La primera vez puede tardar casi un minuto: son unos diez años de imágenes de este predio.':
    'Measuring the vigour of the vegetation. The first time can take almost a minute: it is some ten years of images of this site.',
  'El vigor del campo, contra sus propios años': 'The land\'s vigour, against its own years',
  'El servicio no alcanzó a entregar {anios}, así que la comparación está hecha con menos años. Volvé a abrir esta pantalla en un rato: lo que ya llegó queda guardado y se piden sólo los que faltan.':
    'The service did not manage to deliver {anios}, so the comparison is made with fewer years. Open this screen again in a while: what has already arrived is saved and only the missing ones are requested.',
  'Vigor, mes por mes': 'Vigour, month by month',
  'Agua en la vegetación, mes por mes': 'Water in the vegetation, month by month',
  'Los mismos datos, en una tabla': 'The same data, in a table',
  'Vigor': 'Vigour',
  'Otros años': 'Other years',
  'Fecha por fecha': 'Date by date',
  'Cada fila es una pasada del satélite. Las que dicen «tapado» tenían menos del {minimo} % del predio a la vista y no entran en ninguna cuenta.':
    'Each row is one satellite pass. The ones marked “clouded over” had less than {minimo} % of the site in view and do not enter any calculation.',
  '*El vigor no tiene un valor bueno.* Es el índice NDVI: qué tan verde y tupida está la vegetación, de 0 en el suelo pelado a cerca de 1 en un monte en plena hoja. Un pastizal sano de una zona seca da un número que en una húmeda sería malo, y por eso se compara con este mismo campo en los mismos meses. Un cambio se nombra recién cuando pasa de {cambio}, que es lo que la medición distingue.':
    '*Vigour has no good value.* It is the NDVI index: how green and dense the vegetation is, from 0 on bare soil to nearly 1 in woodland in full leaf. A healthy grassland in a dry area gives a number that would be poor in a wet one, and that is why it is compared with this same land in the same months. A change is only named once it passes {cambio}, which is what the measurement can tell apart.',
  'Es el promedio de todo el predio, sin el agua, en píxeles de {lado} m. Una cosecha, un lote arado o un cambio de cultivo lo mueven igual que una seca. El agua es el índice NDMI: la que hay en las hojas y en el suelo a la vista, no la que hay en profundidad. La lluvia sale de una grilla de unos 50 km: sirve para saber si llovió más o menos que otros años, no cuánto llovió en tu predio.':
    'It is the average of the whole site, without the water, in {lado} m pixels. A harvest, a ploughed field or a change of crop moves it just as a drought does. The water is the NDMI index: what is in the leaves and in the soil in view, not what lies at depth. The rainfall comes from a grid of some 50 km: it serves to tell whether it rained more or less than in other years, not how much it rained on your site.',
  'Los últimos doce meses': 'The last twelve months',
  'Entre qué valores anduvo en los años anteriores': 'The range it moved in during previous years',
  'El del medio': 'The middle one',
  '{titulo}. Con las flechas se recorre mes por mes; los mismos datos están en la tabla de abajo.':
    '{titulo}. Use the arrows to go month by month; the same data are in the table below.',
  'sin una pasada despejada': 'no clear pass',
  'Otros años: {min} a {max}': 'Other years: {min} to {max}',
  'Lluvia: {mm} mm': 'Rainfall: {mm} mm',
  'Copernicus Sentinel-2 L2A, índices NDVI (Rouse et al., 1974) y NDMI (Gao, 1996; Wilson y Sader, 2002)':
    'Copernicus Sentinel-2 L2A, NDVI (Rouse et al., 1974) and NDMI (Gao, 1996; Wilson and Sader, 2002) indices',
  'NASA POWER, precipitación diaria corregida (PRECTOTCORR)':
    'NASA POWER, corrected daily precipitation (PRECTOTCORR)',
  'Píxeles de {lado} m que entran en el predio: {pixeles}. Hacen falta {minimo}: con menos, casi todo lo que se mide es el borde, mezclado con lo del vecino.':
    '{lado} m pixels that fit inside the site: {pixeles}. {minimo} are needed: with fewer, almost everything measured is the edge, mixed with the neighbour\'s land.',
  'No hubo ninguna pasada con el predio despejado, así que no hay vigor para mostrar.':
    'There was no pass with the site clear, so there is no vigour to show.',
  'En {mes} de {anio} no hubo ninguna pasada con el predio despejado. Ese mes no tiene medición y no se completa con los de al lado.':
    'In {mes} {anio} there was no pass with the site clear. That month has no measurement and is not filled in with its neighbours.',
  'En {mes} de {anio} el vigor fue {valor}. Para saber si es mucho o poco en este campo hacen falta {minimo} años anteriores con {mes} medido, y por ahora hay {n}.':
    'In {mes} {anio} the vigour was {valor}. To know whether that is high or low for this land, {minimo} earlier years with {mes} measured are needed, and so far there are {n}.',
  'En {mes} de {anio} el vigor fue {valor}, más bajo que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'In {mes} {anio} the vigour was {valor}, lower than usual: in {n} earlier years {mes} gave between {min} and {max}, with {mediana} in the middle.',
  'En {mes} de {anio} el vigor fue {valor}, dentro de lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'In {mes} {anio} the vigour was {valor}, within the usual range: in {n} earlier years {mes} gave between {min} and {max}, with {mediana} in the middle.',
  'En {mes} de {anio} el vigor fue {valor}, más alto que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'In {mes} {anio} the vigour was {valor}, higher than usual: in {n} earlier years {mes} gave between {min} and {max}, with {mediana} in the middle.',
  'La vegetación tiene menos agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'The vegetation holds less water than usual for {mes}: {valor}, against {mediana} in the middle of the other years.',
  'La vegetación tiene el agua habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'The vegetation holds the usual water for {mes}: {valor}, against {mediana} in the middle of the other years.',
  'La vegetación tiene más agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'The vegetation holds more water than usual for {mes}: {valor}, against {mediana} in the middle of the other years.',
  'No hay lluvia medida para esos meses, así que no se puede decir cuánto de eso lo hizo el cielo.':
    'There is no rainfall measured for those months, so it cannot be said how much of this was the sky\'s doing.',
  'Llovió menos: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. La seca alcanza para explicarlo y esto no dice nada malo del manejo.':
    'It rained less: {mm} mm between {desde} and {hasta}, against {mediana} in the middle of those same years. The drought is enough to explain it and this says nothing bad about the management.',
  'No es por falta de lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'It is not for lack of rain: {mm} mm fell between {desde} and {hasta}, against {mediana} in the middle of those same years.',
  'Y con menos lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El campo sostuvo el verde con menos agua.':
    'And with less rain: {mm} mm between {desde} and {hasta}, against {mediana} in the middle of those same years. The land kept its green with less water.',
  'La lluvia también fue la habitual: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'The rainfall was the usual too: {mm} mm between {desde} and {hasta}, against {mediana} in the middle of those same years.',
  'Y con más lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El agua de más no se convirtió en más pasto.':
    'And with more rain: {mm} mm between {desde} and {hasta}, against {mediana} in the middle of those same years. The extra water did not turn into more grass.',
  'Llovió más: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. Con más agua el campo se pone más verde, así que esto todavía no es una mejora.':
    'It rained more: {mm} mm between {desde} and {hasta}, against {mediana} in the middle of those same years. With more water the land turns greener, so this is not an improvement yet.',
  'No es por la lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'It is not because of the rain: {mm} mm fell between {desde} and {hasta}, against {mediana} in the middle of those same years.',
  'Andá a ver qué cambió. Un pastoreo más cargado, un corte, una cosecha, una helada, una plaga o el fuego dan exactamente este número, y desde arriba no se distinguen.':
    'Go and see what changed. Heavier grazing, a cut, a harvest, a frost, a pest or fire give exactly this number, and from above they cannot be told apart.',
  'Andá a ver dónde está más verde. Si es donde hiciste la obra, el descanso o la plantación, sacá la foto y anotalo.':
    'Go and see where it is greener. If it is where you did the works, the rest or the planting, take the photo and note it.',
  'Andá a ver por dónde se fue el agua después de la última lluvia fuerte: si corrió, si se encharcó o si el suelo está pelado.':
    'Go and see where the water went after the last heavy rain: whether it ran, whether it ponded or whether the soil is bare.',
  'No se pudo medir el vigor de la vegetación.':
    'The vigour of the vegetation could not be measured.',

  // ── El indicador de regeneración hídrica ────────────────────────────────────
  'Regeneración hídrica': 'Water regeneration',
  '¿El predio se está regenerando?': 'Is the site regenerating?',
  'No se pudieron leer los datos del proyecto. Volvé a abrir esta pantalla en un rato.':
    'The project\'s data could not be read. Open this screen again in a while.',
  'Esperando lo que mide el satélite. El resultado sale cuando llega todo, para no decir una cosa ahora y otra en un minuto.':
    'Waiting for what the satellite measures. The result comes out when everything has arrived, so as not to say one thing now and another in a minute.',
  'Leyendo el proyecto…': 'Reading the project…',
  'El satélite no contestó del todo, así que falta parte de lo que mide.':
    'The satellite did not answer in full, so part of what it measures is missing.',
  'Para saberlo mejor': 'To know it better',
  'Medir el suelo cubierto': 'Measure covered soil',
  'Cómo se arma y de dónde sale': 'How it is put together and where it comes from',
  '*No hay una nota, y es a propósito.* Para sumar todo en un número habría que decidir cuánto carbono vale un milímetro de agua, y eso no lo publicó nadie. Se usa la regla del indicador ODS 15.3.1 de Naciones Unidas para juntar partes que no se suman: si una empeora, el conjunto empeora. Las partes son otras, así que esto no es ese indicador.':
    '*There is no score, and that is on purpose.* Adding everything into one number would mean deciding how much carbon a millimetre of water is worth, and nobody has published that. The rule of the United Nations SDG indicator 15.3.1 is used to bring together parts that cannot be added: if one gets worse, the whole gets worse. The parts are different, so this is not that indicator.',
  'Se califican la cobertura y el agua que entra al suelo, porque se pueden volver a medir y se sabe cuánto error tienen. El agua guardada y el carbono se muestran sin calificar.':
    'Cover and the water entering the soil are rated, because they can be measured again and their error is known. Stored water and carbon are shown without a rating.',
  'El suelo cubierto se compara con el mismo lugar, a menos de {radio} m, y en la misma época de otro año, con hasta {dias} días de diferencia. Esos dos números son criterio de acequia. Un cambio se nombra desde {cambio} puntos: es lo que pueden diferir dos caminatas de {puntos} puntos sin que haya cambiado nada. Si mediste en varios lugares, cuenta el que más cayó.':
    'Covered soil is compared with the same place, less than {radio} m away, and at the same time of another year, up to {dias} days apart. Those two numbers are acequia\'s own criterion. A change is named from {cambio} points: that is how much two walks of {puntos} points can differ with nothing having changed. If you measured in several places, the one that fell most counts.',
  'Las mediciones salen de esta bitácora: son las que traen un porcentaje y dicen «suelo cubierto» en la nota.':
    'The measurements come from this log: they are the ones that carry a percentage and say “covered soil” in the note.',
  'Naciones Unidas, metadatos del indicador ODS 15.3.1, principio «One Out, All Out»':
    'United Nations, metadata of SDG indicator 15.3.1, “One Out, All Out” principle',
  'USDA NRCS, TR-55 «Urban Hydrology for Small Watersheds», 2.ª ed. (1986), tablas 2-2c y 2-2d':
    'USDA NRCS, TR-55 “Urban Hydrology for Small Watersheds”, 2nd ed. (1986), tables 2-2c and 2-2d',
  'Evans y Love (1957), «The Step-Point Method of Sampling», J. Range Management 10, 208-212':
    'Evans and Love (1957), “The Step-Point Method of Sampling”, J. Range Management 10, 208-212',
  'Evans y Geerken (2004) y Wessels et al. (2007), J. Arid Environments 57 y 68: el vigor sin la lluvia':
    'Evans and Geerken (2004) and Wessels et al. (2007), J. Arid Environments 57 and 68: vigour without the rainfall',
  'Agua guardada': 'Stored water',
  'Agua que entra al suelo': 'Water entering the soil',
  'Carbono del suelo': 'Soil carbon',
  'el agua que entra al suelo': 'the water entering the soil',
  'la cobertura': 'the cover',
  'Hay un retroceso: {lineas}. Mientras una parte empeora no se puede decir que el predio se esté regenerando, aunque otra mejore.':
    'There is a setback: {lineas}. While one part gets worse it cannot be said that the site is regenerating, even if another improves.',
  'Hay una mejora: {lineas}. De lo que se puede comparar, nada empeoró.':
    'There is an improvement: {lineas}. Of what can be compared, nothing got worse.',
  'No se distingue un cambio en lo que se puede comparar: {lineas}. No quiere decir que esté igual, sino que la diferencia es más chica que el error de medirla.':
    'No change can be told apart in what can be compared: {lineas}. It does not mean it is the same, but that the difference is smaller than the error of measuring it.',
  'Todavía no hay con qué decir si el predio se está regenerando. Esto es el punto de partida.':
    'There is nothing yet to say whether the site is regenerating. This is the starting point.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles: lo mismo que si {mm} mm de lluvia se quedaran en todo el predio.':
    'The storages entered in the project hold {m3} m³ of usable water: the same as if {mm} mm of rainfall stayed over the whole site.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles. Repartidos en todo el predio no llegan a una décima de milímetro de lluvia.':
    'The storages entered in the project hold {m3} m³ of usable water. Spread over the whole site they do not reach a tenth of a millimetre of rainfall.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles.':
    'The storages entered in the project hold {m3} m³ of usable water.',
  'Desde el satélite se ve agua adentro del predio, pero el proyecto no tiene cargado cuánto guarda.':
    'Water can be seen inside the site from satellite, but the project does not say how much it stores.',
  'El proyecto no tiene reservas de agua cargadas.': 'The project has no water storages entered.',
  'El {fecha} el espejo de agua medía {ha} ha.': 'On {fecha} the water surface measured {ha} ha.',
  'El más grande de los últimos doce meses fue de {ha} ha, el {fecha}.':
    'The largest of the last twelve months was {ha} ha, on {fecha}.',
  'En este punto llueven unos {mm} mm por año.': 'Some {mm} mm a year fall at this point.',
  'No se califica: el espejo sube y baja con la lluvia y con el uso, y un año con más agua no es una obra que funciona mejor.':
    'It is not rated: the water surface rises and falls with rainfall and use, and a year with more water is not a dam that works better.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}.':
    'With {ahora} % covered soil, of a {mm} mm storm in one day {entra} mm go in and {escurre} run off.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Con el {antes} % de antes entraban {entra_antes}.':
    'With {ahora} % covered soil, of a {mm} mm storm in one day {entra} mm go in and {escurre} run off. With the earlier {antes} %, {entra_antes} went in.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Contra la medición anterior no se distingue un cambio.':
    'With {ahora} % covered soil, of a {mm} mm storm in one day {entra} mm go in and {escurre} run off. No change can be told apart from the previous measurement.',
  'La tabla publicada no trae un número para un suelo arenoso en una zona seca, así que no se calcula cuánta agua entra.':
    'The published table has no number for a sandy soil in a dry area, so how much water goes in is not calculated.',
  'Todavía no se puede calcular cuánta agua entra al suelo.':
    'How much water enters the soil cannot be calculated yet.',
  'La de {mm} mm es la lluvia de un día que en este punto vuelve cada {anios} años.':
    'The {mm} mm figure is the one-day rainfall that returns every {anios} years at this point.',
  'En una hectárea como la que mediste, {entra} mm son {m3} m³.':
    'On a hectare like the one you measured, {entra} mm are {m3} m³.',
  'Con más de {corte} % de suelo cubierto y sin pastoreo intenso entrarían {entra} mm.':
    'With more than {corte} % covered soil and no intense grazing, {entra} mm would go in.',
  'Se calcula, no se mide: sale de una tabla de pastizales que va por escalones de suelo cubierto, y «entra» es todo lo que no se va. En un cultivo o en un monte no vale.':
    'It is calculated, not measured: it comes from a grassland table that goes in steps of covered soil, and “go in” is everything that does not run off. It does not hold for a crop or for woodland.',
  'Con tan poca agua que se va, el método es menos exacto: tomalo como orden de magnitud.':
    'With so little water running off, the method is less exact: take it as an order of magnitude.',
  'Este suelo puede agrietarse al secarse. La cuenta es para cuando ya está mojado: con las grietas abiertas entra mucha más agua.':
    'This soil may crack as it dries. The sum is for when it is already wet: with the cracks open far more water goes in.',
  'En {anios} años el vigor de la vegetación subió, y la lluvia no alcanza para explicarlo.':
    'Over {anios} years the vigour of the vegetation rose, and rainfall is not enough to explain it.',
  'En {anios} años el vigor de la vegetación bajó, y la lluvia no alcanza para explicarlo.':
    'Over {anios} years the vigour of the vegetation fell, and rainfall is not enough to explain it.',
  'En {anios} años el vigor de la vegetación no muestra una tendencia que se distinga de lo que varía solo.':
    'Over {anios} years the vigour of the vegetation shows no trend that can be told apart from its own variation.',
  'El vigor de la vegetación cambió en {anios} años, pero no se puede separar de la lluvia: no se cuenta ni como mejora ni como retroceso.':
    'The vigour of the vegetation changed over {anios} years, but it cannot be separated from rainfall: it counts neither as an improvement nor as a setback.',
  'Para buscar una tendencia del vigor hacen falta {minimo} años de imágenes que se puedan comparar, y por ahora hay {anios}.':
    'To look for a trend in vigour, {minimo} years of comparable images are needed, and so far there are {anios}.',
  'El suelo cubierto subió de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.':
    'Covered soil rose from {antes} % to {ahora} % between {fecha_antes} and {fecha}, in the same place.',
  'El suelo cubierto bajó de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.':
    'Covered soil fell from {antes} % to {ahora} % between {fecha_antes} and {fecha}, in the same place.',
  'El suelo cubierto dio {antes} % el {fecha_antes} y {ahora} % el {fecha}: la diferencia entra en el error de contar {puntos} puntos.':
    'Covered soil gave {antes} % on {fecha_antes} and {ahora} % on {fecha}: the difference falls within the error of counting {puntos} points.',
  'El {fecha} había {ahora} % de suelo cubierto. Falta otra medición del mismo lugar y la misma época para compararla.':
    'On {fecha} there was {ahora} % covered soil. Another measurement of the same place at the same time of year is needed to compare it.',
  'Todavía no hay ninguna medición de la cobertura.': 'There is no cover measurement yet.',
  'Suelo cubierto el {fecha}: {pct} %.': 'Covered soil on {fecha}: {pct} %.',
  'Más verde no siempre es mejor: un arbusto que invade el pastizal también sube el vigor. Andá a ver qué fue lo que creció.':
    'Greener is not always better: a shrub invading the grassland also raises the vigour. Go and see what it was that grew.',
  'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea, y que las prácticas elegidas sumarían {captura} t por año en todo el predio.':
    'The top 30 cm of soil are estimated to hold {stock} t of CO₂ equivalent per hectare, and the chosen practices would add {captura} t a year over the whole site.',
  'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea.':
    'The top 30 cm of soil are estimated to hold {stock} t of CO₂ equivalent per hectare.',
  'Se estima que las prácticas elegidas sumarían {captura} t de CO₂ equivalente por año en todo el predio.':
    'The chosen practices are estimated to add {captura} t of CO₂ equivalent a year over the whole site.',
  'El proyecto no tiene el carbono calculado.': 'The project has no carbon calculated.',
  'Con tantas prácticas a la vez esa suma es un techo y no lo que hay que esperar.':
    'With so many practices at once that sum is an upper limit and not what should be expected.',
  'No se califica: sale de un mapa mundial y de tasas publicadas, no de este suelo. Para saber si subió hace falta un análisis de laboratorio de los primeros 30 cm, repetido en los mismos puntos después de unos años.':
    'It is not rated: it comes from a world map and from published rates, not from this soil. Knowing whether it rose takes a laboratory analysis of the top 30 cm, repeated at the same points after some years.',
  'Medí el suelo cubierto en un lugar que represente al campo. Se hace caminando y sin instrumentos: abajo, en el formulario, está cómo.':
    'Measure covered soil in a place that represents the land. It is done on foot and without instruments: the form below explains how.',
  'Volvé a medir el suelo cubierto en el mismo lugar cerca del {fecha}. Con dos mediciones de la misma época se puede decir si cambió.':
    'Measure covered soil again in the same place around {fecha}. With two measurements at the same time of year it can be said whether it changed.',
  'Para calcular cuánta agua entra al suelo falta correr en el mapa: {que}.':
    'To calculate how much water enters the soil, you still have to run on the map: {que}.',
  'Si tenés represas, tanques o cisternas, cargalos en el mapa, en Agua → Balance de agua.':
    'If you have dams, tanks or cisterns, enter them on the map, under Water → Water balance.',
  'el clima (pestaña Clima)': 'the climate (Climate tab)',
  'los extremos (pestaña Clima, «Calcular extremos y riesgo»)':
    'the extremes (Climate tab, “Calculate extremes and risk”)',
  'el suelo (pestaña Suelo)': 'the soil (Soil tab)',
  'Mejora': 'Improving',
  'Empeora': 'Getting worse',
  'No se distingue un cambio': 'No change can be told apart',
  'Todavía no se sabe': 'Not known yet',
  'No se califica': 'Not rated',
  'Desde el satélite': 'From satellite',
  'Medido a pie': 'Measured on foot',
  'Calculado': 'Calculated',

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

  // ── El analisis de relieve ──────────────────────────────────────────────────
  'No se pudo analizar el relieve (sin datos de elevación).':
    'The terrain could not be analysed (no elevation data).',
  'El relieve es muy plano o uniforme: sin sitios de represa claros. Igual se calcularon las escorrentías.':
    'The terrain is very flat or even: no clear dam sites. The runoff paths were calculated anyway.',
  'Hubo un error al analizar el relieve. Reintentá.':
    'There was an error analysing the terrain. Try again.',
  'Acequia analiza el relieve de tu predio y sugiere los mejores sitios de *represas* por eficiencia agua/tierra, junto a un *análisis hídrico de escorrentías*. Son sugerencias orientativas: evaluá cuáles incorporás.':
    'Acequia analyses your site\'s terrain and suggests the best *dam* sites by water/earth efficiency, together with a *runoff analysis*. These are indicative suggestions: weigh up which ones to include.',
  'Las viviendas y los caminos los propone el *Master Plan*.':
    'Dwellings and roads are proposed by the *Master Plan*.',
  'Primero calculá la *topografía* del predio: de ahí salen las escorrentías y las sugerencias.':
    'First calculate the site\'s *topography*: the runoff paths and the suggestions come from there.',
  'Analizando el relieve…': 'Analysing the terrain…',
  'Analizar relieve completo': 'Analyse the whole terrain',
  'Represas ({n})': 'Dams ({n})',
  '{agua} de agua · muro {muro} m³': '{agua} of water · wall {muro} m³',
  'Represas colocadas ✓': 'Dams placed ✓',
  'Colocar represas en el plano': 'Place dams on the plan',
  'Sobre {relieve} — orientativo. Verificá en campo antes de construir.':
    'On {relieve} — indicative. Check in the field before building.',

  // ── La captacion ────────────────────────────────────────────────────────────
  'Superficie {n}': 'Surface {n}',
  'Para calcular la captación necesitás cargar los datos climáticos del terreno.':
    'To calculate the harvesting you need to load the climate data for the land.',
  'Ir a Clima y cargar datos': 'Go to Climate and load data',
  'Total consumo: *{consumo_total_litros_dia} L/día · {consumo_anual} m³/año*':
    'Total consumption: *{consumo_total_litros_dia} L/day · {consumo_anual} m³/year*',
  'las superficies de suelo': 'the ground surfaces',
  'Captación por superficie': 'Harvesting by surface',
  '↓ {captacion} m³ capt.': '↓ {captacion} m³ harv.',
  '↑ {consumo} m³ cons.': '↑ {consumo} m³ used',
  'C = {coef} sale del suelo de este predio (grupo hidrológico {grupo}), no de una tabla general.':
    'C = {coef} comes from this site\'s soil (hydrologic soil group {grupo}), not from a general table.',
  'Coeficiente puesto a mano. Para «{superficie}», acá corresponde {coef}.':
    'Coefficient set by hand. For “{superficie}”, the right one here is {coef}.',
  'Cantidad ({unidad})': 'Quantity ({unidad})',
  'L/día por unidad': 'L/day per unit',
  'Total: *{litros} L/día* · *{volumen} m³/año*': 'Total: *{litros} L/day* · *{volumen} m³/year*',
  'Tanque / cisterna recomendado': 'Recommended tank / cistern',
  '= {volumen} litros': '= {volumen} litres',
  'En el mes más seco, la captación cubre alrededor de *1 día* de consumo.':
    'In the driest month, harvesting covers about *1 day* of consumption.',
  'En el mes más seco, la captación cubre alrededor de *{dias} días* de consumo.':
    'In the driest month, harvesting covers about *{dias} days* of consumption.',
  '✓ La captación supera el consumo todos los meses.':
    '✓ Harvesting exceeds consumption every month.',
  'Esto *no es un tanque*: sale de la misma cuenta, pero el año no cierra. Con {captacionAnual} m³ de captación anual, una cisterna más grande que eso no se llena nunca, y el problema no es dónde guardar el agua sino que no llega.':
    'This *is not a tank*: it comes from the same sum, but the year does not add up. With {captacionAnual} m³ harvested a year, a cistern larger than that never fills, and the problem is not where to store the water but that there is not enough of it.',
  'Para que cierre con lo que hoy se consume hacen falta unos *{techoNecesario} m²* de superficie captante —la que hay rinde eso—, o bajar el consumo, o traer agua de otro lado.':
    'For it to add up with today\'s consumption, some *{techoNecesario} m²* of collecting surface are needed —what is there yields that much—, or lower consumption, or water brought from elsewhere.',
  'Captación vs Consumo mensual (m³)': 'Monthly harvesting vs consumption (m³)',
  'Capt.': 'Harv.',
  'Cons.': 'Used',
  'Captación {mes}: {volumen} m³': 'Harvesting {mes}: {volumen} m³',
  'Consumo {mes}: {volumen} m³': 'Consumption {mes}: {volumen} m³',
  'Detalle mensual (m³)': 'Monthly detail (m³)',
  'Bal.': 'Bal.',

  // ── La escala de permanencia ────────────────────────────────────────────────
  'Escala de permanencia': 'Scale of Permanence',
  'Los 8 factores de Yeomans para diseñar el predio, de lo más permanente a lo más cambiable. Marcá lo que ya analizaste o decidiste y anotá la decisión. Se guarda con el proyecto.':
    'Yeomans\' 8 factors for designing the site, from the most permanent to the most changeable. Tick what you have already analysed or decided and write down the decision. It is saved with the project.',
  'Nota / decisión…': 'Note / decision…',
  '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% medio':
    '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% mean',
  'Cerrar perfil': 'Close profile',
  '{pend}% local': '{pend}% local',

  // ── El riego ────────────────────────────────────────────────────────────────
  'Riego por sector (ETc → caudal)': 'Irrigation by sector (ETc → flow rate)',
  'Cargá el *clima* para tomar la evapotranspiración (ETo) y la lluvia mensual. El riego se calcula sobre esos datos.':
    'Load the *climate* to take the evapotranspiration (ETo) and the monthly rainfall. Irrigation is calculated on those data.',
  'Zona de riego': 'Irrigation zone',
  'Manual (ingresar ha)': 'Manual (enter ha)',
  'Sector (ha)': 'Sector (ha)',
  'Sector (ha) · de la zona': 'Sector (ha) · from the zone',
  'Horas de riego/día': 'Irrigation hours/day',
  'Agua útil del suelo: {agua} mm/m (de Suelo → agua útil 0–100 cm).':
    'Available water in the soil: {agua} mm/m (from Soil → available water 0–100 cm).',
  'Agua útil asumida {agua} mm/m. Cargá Suelo para afinar el turno de riego.':
    'Available water assumed {agua} mm/m. Load Soil to refine the irrigation interval.',
  'Pico ({mes})': 'Peak ({mes})',
  'necesidad neta de riego': 'net irrigation requirement',
  'nodo de consumo (red B1)': 'demand node (network B1)',
  'Caudal en {horas} h': 'Flow rate over {horas} h',
  'si regás por turnos': 'if you irrigate in blocks',
  '{neto} mm/año netos': '{neto} mm/year net',
  'Turno de riego (mes pico)': 'Irrigation interval (peak month)',
  'Cada': 'Every',
  'Lámina neta': 'Net depth',
  'Lámina bruta': 'Gross depth',
  'La lámina neta = agua útil de la zona radicular × agotamiento permitido ({agotamiento} %). El intervalo se ajusta al consumo del mes de mayor demanda.':
    'Net depth = available water in the root zone × allowable depletion ({agotamiento} %). The interval follows the consumption of the month with the highest demand.',
  'Emisores': 'Emitters',
  '{caudal} L/h cada uno': '{caudal} L/h each',
  'Caudal sistema': 'System flow rate',
  'Riego/día pico': 'Irrigation/peak day',
  '{horas} h por turno': '{horas} h per block',
  'Necesidad de riego por mes': 'Irrigation requirement by month',
  'FAO-56 · ETc = ETo·Kc, precipitación efectiva USDA-SCS, lámina por agua útil (Saxton-Rawls). El caudal continuo puede cargarse como consumo en la Red de agua para dimensionar la cañería.':
    'FAO-56 · ETc = ETo·Kc, effective precipitation USDA-SCS, depth by available water (Saxton-Rawls). The continuous flow rate can be entered as a consumption in the Water network to size the pipework.',

  // ── Los sitios de represa ───────────────────────────────────────────────────
  'No se encontraron sitios claros dentro del terreno. Probá con la cuenca a mano.':
    'No clear sites were found inside the land. Try with the catchment by hand.',
  'Hubo un error al buscar sitios. Reintentá.': 'There was an error looking for sites. Try again.',
  'Buscando sitios…': 'Looking for sites…',
  'Sugerir mejores sitios de represa': 'Suggest the best dam sites',
  'Rankeados por eficiencia (agua embalsable ÷ muro): prioriza los cuellos de botella entre laderas, donde poco muro embalsa mucho.':
    'Ranked by efficiency (storable water ÷ wall): it favours the bottlenecks between hillsides, where little wall stores a lot.',
  'agua/muro': 'water/wall',
  'Muro': 'Wall',
  'Ancho muro': 'Wall width',
  'Altura': 'Height',
  'Sitio puesto en el mapa': 'Site placed on the map',
  'Poner el sitio en el mapa': 'Place the site on the map',
  'Las cifras salen del relieve global (~30 m) con la altura de muro mejor rankeada: sirven para ordenar los sitios entre sí, no como proyecto. El pin marca dónde iría el muro; el espejo lo dibujás vos en «Cálculo de embalse», sobre las curvas de nivel finas.':
    'The figures come from the global terrain (~30 m) with the best-ranked wall height: they serve to rank the sites against each other, not as a design. The pin marks where the wall would go; you draw the water body in “Storage calculation”, on the fine contour lines.',

  // ── El sol y las sombras ────────────────────────────────────────────────────
  'Sol y sombras': 'Sun and shade',
  'Calculá primero la *topografía* (grilla de elevación densa) para proyectar las sombras del terreno.':
    'First calculate the *topography* (dense elevation grid) to project the shadows of the terrain.',
  'Sombras activas — ocultar': 'Shadows on — hide',
  'Mostrar mapa de sombras': 'Show shadow map',
  'Altura del sol': 'Sun height',
  'sobre el horizonte': 'above the horizon',
  'dirección del sol': 'sun direction',
  'El sol está bajo el horizonte a esta hora — todo el predio queda en penumbra.':
    'The sun is below the horizon at this time — the whole site is in twilight.',
  'Fecha (día del año)': 'Date (day of the year)',
  'día {doy}': 'day {doy}',
  'Hora solar': 'Solar time',
  'Pausar': 'Pause',
  'Ver pasar el día': 'Watch the day go by',
  'Horas de sol del día': 'Hours of sun in the day',
  'mín': 'min',
  'prom': 'avg',
  'Luz astronómica del día: {horas} h ({salida}–{puesta}).':
    'Astronomical daylight: {horas} h ({salida}–{puesta}).',
  'Incluye la sombra de los objetos.': 'Includes the shade of objects.',
  'Ocultar mapa de horas de sol': 'Hide sun hours map',
  'Calcular horas de sol': 'Calculate sun hours',
  'Objetos que dan sombra': 'Objects that cast shade',
  'Hacé clic en el mapa para plantar el árbol.': 'Click on the map to plant the tree.',
  'Levantar un polígono del plano como volumen:': 'Raise a polygon from the plan as a volume:',
  'Dibujá una zona o un polígono (la casa, el galpón, una tapia) y vas a poder levantarlo acá con su altura.':
    'Draw a zone or a polygon (the house, the shed, a garden wall) and you will be able to raise it here to its height.',
  'Sombras del terreno por ray-march sobre el MDE ({relieve}). Las sombras de árboles y construcciones se proyectan geométricamente (mucho más finas que la celda del MDE) y suponen suelo plano bajo el objeto. Hora solar, sin nubes. Orientativo para ubicar cultivos, invernaderos, viviendas y paneles.':
    'Terrain shadows by ray-march over the DEM ({relieve}). The shadows of trees and buildings are projected geometrically (much finer than the DEM cell) and assume flat ground under the object. Solar time, no clouds. Indicative for siting crops, greenhouses, dwellings and panels.',

  // ── La topografia ───────────────────────────────────────────────────────────
  'No se pudo consultar el relieve. Revisá la conexión y probá de nuevo.':
    'The terrain could not be queried. Check the connection and try again.',
  'Agregá mojones para consultar la elevación y pendiente del terreno.':
    'Add markers to look up the land\'s elevation and slope.',
  '{resolucion} · enciende relieve + curvas': '{resolucion} · turns on terrain + contours',
  'Mejor modelo disponible del lugar · enciende relieve + curvas':
    'Best model available for the place · turns on terrain + contours',
  'Analizando…': 'Analysing…',
  'Analizar relieve': 'Analyse terrain',
  'Elevación mín.': 'Min. elevation',
  'Elevación máx.': 'Max. elevation',
  'max − min': 'max − min',
  'de la muestra': 'of the sample',
  'Pendiente y escurrimiento': 'Slope and runoff',
  'Dirección escurrimiento': 'Runoff direction',
  'agua fluye hacia {rumbo}': 'water flows towards {rumbo}',
  'Punto más alto: *{alto}* ({cota_alto} m) → más bajo: *{bajo}* ({cota_bajo} m)':
    'Highest point: *{alto}* ({cota_alto} m) → lowest: *{bajo}* ({cota_bajo} m)',
  'Resolución {resolucion}. Puede diferir de la topografía actual. No apto para diseño de obras sin relevamiento GPS profesional.':
    'Resolution {resolucion}. It may differ from the present topography. Not suitable for designing works without a professional GPS survey.',
  'Medido sobre *{celdas}* celdas del relieve que caen adentro del perímetro. Es el mismo relieve que dibuja las curvas de nivel, así que el máximo de acá y el rótulo de la curva más alta coinciden.':
    'Measured over *{celdas}* terrain cells that fall inside the perimeter. It is the same terrain that draws the contour lines, so the maximum here and the label of the highest contour match.',
  '*Es una muestra* de *{puntos}* puntos —los mojones, el centro y una grilla interior—, no el relieve completo: un pico o una vaguada entre dos puntos no aparece, y la pendiente general sale de los dos extremos de esa muestra. Calculá el relieve para que estos números salgan de todas las celdas.':
    '*This is a sample* of *{puntos}* points —the markers, the centre and an inner grid—, not the whole terrain: a peak or a valley line between two points does not show up, and the overall slope comes from the two ends of that sample. Calculate the terrain so that these numbers come from all the cells.',
  'Perfil de elevación (mojones)': 'Elevation profile (markers)',
  'min {cota} m': 'min {cota} m',
  'max {cota} m': 'max {cota} m',

  // ── El vaso real de la represa ──────────────────────────────────────────────
  'El vaso que encuentra el terreno': 'The basin the terrain gives',
  '({veces}× el dibujado)': '({veces}× the one drawn)',
  'Vaso real · agua': 'Real basin · water',
  'Polígono · agua': 'Polygon · water',
  'Vaso real · espejo': 'Real basin · water surface',
  'Polígono · espejo': 'Polygon · water surface',
  'Cota de derrame': 'Spill level',
  'Límite del relieve disponible': 'Edge of the available terrain',
  'Por encima de esa cota el agua se va por la silla de montar más baja del contorno y el embalse no existe. Ahí va el vertedero: el punto está marcado en el mapa.':
    'Above that elevation the water leaves over the lowest saddle on the rim and the storage does not exist. The spillway goes there: the point is marked on the map.',
  'Al nivel actual quedan {margen} m de margen.':
    'At the current level there are {margen} m to spare.',
  'El vaso llega al límite de la ventana de relieve antes de encontrar por dónde derramar, así que esa cota es lo que el modelo alcanza a ver y no la cota de derrame del terreno.':
    'The basin reaches the edge of the terrain window before finding where to spill, so that elevation is what the model manages to see and not the terrain\'s spill level.',
  'Lo seguro es que arriba de los {cota} m no retiene: ahí el agua le da la vuelta al muro.':
    'What is certain is that above {cota} m it does not hold: there the water goes round the wall.',
  'Hasta ahí el muro retiene. Por encima el agua le da la vuelta por la punta, y eso no se arregla con un vertedero: para llenar más hay que alargarlo. El punto está marcado en el mapa.':
    'Up to there the wall holds. Above it the water goes round the end, and a spillway does not fix that: to fill it further the wall has to be lengthened. The point is marked on the map.',
  'Por encima de esa cota el agua encuentra por dónde irse y el embalse no existe. El punto está marcado en el mapa.':
    'Above that elevation the water finds a way out and the storage does not exist. The point is marked on the map.',
  'El nivel que estás mirando está por encima de ese tope: el agua se iría antes de llegar ahí. Los números del vaso real son los del vaso lleno hasta el tope.':
    'The level you are looking at is above that limit: the water would leave before getting there. The figures for the real basin are those of the basin full up to the limit.',
  'Prof. contra el muro': 'Depth against the wall',
  'Prof. máxima del vaso': 'Max. depth of the basin',
  'No son el mismo número y el que decide la altura del muro es el primero. En un cuello de botella con hoya, el punto más hondo del vaso está lejos del muro; el muro sólo tiene que llegar al pelo de agua que toca su cara interna. El dimensionamiento de abajo todavía usa la profundidad máxima, que lo engorda.':
    'They are not the same number, and the one that decides the wall height is the first. In a bottleneck with a hollow, the deepest point of the basin is far from the wall; the wall only has to reach the water level that touches its inner face. The sizing below still uses the maximum depth, which makes it larger.',
  'El vaso real se inunda desde el muro con el método Priority-Flood (Barnes, Lehman y Mulla, 2014: *Computers & Geosciences* 62: 117–127) sobre {celdas} celdas de {paso} m. El polígono dibujado no define el volumen: define de qué lado del muro está el agua. *Los dos números se muestran juntos a propósito*, hasta validar el nuevo con predios medidos; el que sigue alimentando el movimiento de tierra y la simulación anual es el del polígono.':
    'The real basin is flooded from the wall with the Priority-Flood method (Barnes, Lehman and Mulla, 2014: *Computers & Geosciences* 62: 117–127) over {celdas} cells of {paso} m. The polygon you drew does not define the volume: it defines which side of the wall the water is on. *Both numbers are shown together on purpose*, until the new one is validated on measured sites; the one that still feeds the earthworks and the yearly simulation is the polygon\'s.',

  // ── El vertedero ────────────────────────────────────────────────────────────
  'Punta A': 'End A',
  'Punta B': 'End B',
  'empatan': 'tied',
  'ninguna': 'none',
  'De qué lado va el vertedero': 'Which side the spillway goes on',
  'Los dos criterios son los de la fuente y en ese orden: primero la *pendiente*, porque es la que decide si el vertido encárcava, y después el *recorrido hasta el cauce*, que es costo. El recorrido se mide siguiendo el agua sobre el relieve desde cada punta hasta el curso que la represa interrumpe, y el camino del lado elegido se dibuja en el mapa: lo que hay que mirar es si el agua va para donde dice.':
    'Both criteria are the source\'s, and in that order: first the *slope*, because it decides whether the spill cuts a gully, and then the *path to the channel*, which is cost. The path is measured by following the water over the terrain from each end to the watercourse the dam interrupts, and the path for the chosen side is drawn on the map: what to look at is whether the water goes where it says.',
  'Lo que se mide es la pendiente del *terreno alrededor* de cada punta, no la del canal: con celdas de relieve de decenas de metros un canal de vertedero no existe en el modelo. Sirve para comparar las dos puntas entre sí, que es la pregunta de este paso; el vertedero se dimensiona aparte y el ancho se releva a campo. Fuentes: {fuentes}.':
    'What is measured is the slope of the *ground around* each end, not that of the channel: with terrain cells tens of metres wide a spillway channel does not exist in the model. It serves to compare the two ends with each other, which is the question in this step; the spillway is sized separately and the width is surveyed in the field. Sources: {fuentes}.',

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

  // ── Las fechas clave del sol ────────────────────────────────────────────────
  '21 dic (verano)': '21 Dec (summer)',
  '21 mar (otoño)': '21 Mar (autumn)',
  '21 jun (invierno)': '21 Jun (winter)',
  '23 sep (primavera)': '23 Sep (spring)',
  '21 dic (invierno)': '21 Dec (winter)',
  '21 mar (primavera)': '21 Mar (spring)',
  '21 jun (verano)': '21 Jun (summer)',
  '23 sep (otoño)': '23 Sep (autumn)',
  '21 dic': '21 Dec',
  '21 mar': '21 Mar',
  '21 jun': '21 Jun',
  '23 sep': '23 Sep',
  'Árbol joven': 'Young tree',
  'Árbol adulto': 'Mature tree',
  'Algarrobo maduro': 'Mature algarrobo',
  'Vivienda': 'House',
  'Muro / tapia': 'Wall / garden wall',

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

  // ── El motor del vaso ───────────────────────────────────────────────────────
  'Este muro no retiene agua: apenas lo toca, a los {cota} m, el agua ya encuentra por dónde irse. Probá con otro lado del polígono o con un muro más largo.':
    'This wall does not hold water: as soon as the water touches it, at {cota} m, it already finds a way out. Try another side of the polygon or a longer wall.',
  'A los {cota} m el vaso se sale del relieve disponible: de ahí para arriba el volumen es un mínimo, no una estimación. Para medirlo entero hace falta cargar un relieve que cubra todo el valle que se inunda.':
    'At {cota} m the basin goes beyond the available terrain: from there up the volume is a minimum, not an estimate. To measure it whole, load a terrain that covers the entire valley to be flooded.',
  'El vaso entra en {celdas} celdas de {paso} m. Con tan pocas celdas la forma del vaso es la de la grilla y no la del terreno.':
    'The basin fits in {celdas} cells of {paso} m. With so few cells the shape of the basin is that of the grid and not that of the ground.',
  'No se puede decidir si el agua se iría por la punta del muro: el eje ocupa {eje} celda(s) de {paso} m y la prueba necesita al menos {minimo} para distinguir una punta del medio del muro. Con un paso efectivo de {paso_fuente} m, un cierre de este largo no está representado en el relieve. No es un defecto del muro y no se arregla alargándolo: la verificación necesita relieve de paso fino sobre el cierre o un relevamiento.':
    'It cannot be decided whether the water would leave round the end of the wall: the centre line takes up {eje} cell(s) of {paso} m and the test needs at least {minimo} to tell an end from the middle of the wall. With an effective spacing of {paso_fuente} m, a closure of this length is not represented in the terrain. It is not a fault of the wall and lengthening it does not fix it: the check needs fine terrain over the closure, or a survey.',
  'El eje del muro ocupa {eje} celda(s) de {paso} m: más corto que el paso de la grilla, el cierre no está representado en el relieve.':
    'The wall\'s centre line takes up {eje} cell(s) of {paso} m: shorter than the grid spacing, the closure is not represented in the terrain.',
  'Los dos lados del muro tienen casi la misma cota: el relieve no alcanza para saber de qué lado queda el agua. Conviene dibujar el espejo para que el cálculo lo deduzca del polígono.':
    'Both sides of the wall have almost the same elevation: the terrain is not enough to tell which side the water stays on. Draw the water body so that the calculation works it out from the polygon.',
  'El terreno baja de los dos lados del eje elegido: ahí no hay vaso que cerrar, el muro está sobre un lomo y no sobre un cierre de valle.':
    'The ground falls away on both sides of the chosen centre line: there is no basin to close there, the wall is on a ridge and not across a valley.',
  'El polígono no embalsa nada a este nivel; el vaso real sí.':
    'The polygon stores nothing at this level; the real basin does.',
  'A este nivel no queda agua contra el muro: la que suma el polígono está en un bajo que este muro no cierra.':
    'At this level no water rests against the wall: what the polygon adds up is in a low area this wall does not close.',
  'Los dos números no son al mismo nivel: el polígono suma agua hasta el que elegiste, y el vaso real se llena antes.':
    'The two numbers are not at the same level: the polygon adds up water to the one you chose, and the real basin fills before that.',
  'El polígono está corrido respecto del agua: tiene partes que no se inundan y deja afuera otras que sí.':
    'The polygon is shifted from the water: it has parts that do not flood and leaves out others that do.',
  'El agua llega más allá de lo que dibujaste: el vaso real son {vaso} ha contra las {poligono} del polígono. Es terreno que el muro inunda igual.':
    'The water goes further than you drew: the real basin is {vaso} ha against the polygon\'s {poligono}. It is land the wall floods anyway.',
  'Parte de lo que dibujaste no se inunda: el vaso real son {vaso} ha contra las {poligono} del polígono. El agua no llega hasta ahí.':
    'Part of what you drew does not flood: the real basin is {vaso} ha against the polygon\'s {poligono}. The water does not reach that far.',
  'El volumen da parecido, pero el borde del agua no es el que dibujaste: el vaso real son {vaso} ha contra las {poligono} del polígono.':
    'The volume comes out similar, but the water\'s edge is not the one you drew: the real basin is {vaso} ha against the polygon\'s {poligono}.',
  'Los dos cálculos coinciden: el polígono que dibujaste sigue bastante bien el borde del agua.':
    'The two calculations agree: the polygon you drew follows the water\'s edge quite well.',

  // ── El vertedero, lado por lado ─────────────────────────────────────────────
  'No se pudo medir la pendiente del canal de salida sobre el relieve.':
    'The slope of the exit channel could not be measured on the terrain.',
  'Sin pendiente medida no hay cuadro que consultar.':
    'Without a measured slope there is no table to consult.',
  '{pct} % es más plano que la fila más plana del cuadro 10 de AH-590 ({minimo} %): a esa pendiente el canal no evacúa.':
    '{pct} % is flatter than the flattest row of AH-590 table 10 ({minimo} %): at that slope the channel does not discharge.',
  'El terreno cae {pct} % de este lado, casi nada. No es el mejor candidato por ser el más plano: es uno que no drena. El manual pide {entrada} % hacia el vaso sólo para que el canal de entrada se vacíe, y su cuadro de vertederos naturales no tiene fila por debajo de {minimo} %. Acá el vertedero hay que excavarlo con pendiente de proyecto.':
    'The ground falls {pct} % on this side, almost nothing. It is not the best candidate for being the flattest: it is one that does not drain. The manual asks for {entrada} % towards the basin only so that the inlet channel empties, and its table of natural spillways has no row below {minimo} %. Here the spillway has to be excavated to a design slope.',
  'El terreno cae {pct} % de este lado, dentro de las filas del cuadro 10 de AH-590 ({minimo} a {maximo} %): puede funcionar como vertedero natural, y ahí el manual se ahorra la obra entera del canal —«excavation of the inlet channel or the exit channel, or both, can be omitted where the natural slopes meet the minimum slope requirements»—. La consigna es tocarlo lo menos posible.':
    'The ground falls {pct} % on this side, within the rows of AH-590 table 10 ({minimo} to {maximo} %): it can work as a natural spillway, and there the manual saves the whole channel works —“excavation of the inlet channel or the exit channel, or both, can be omitted where the natural slopes meet the minimum slope requirements”—. The instruction is to touch it as little as possible.',
  'Con {pct} % el canal queda en la banda empinada del cuadro 8 (5 a 10 %), donde la velocidad admisible baja un escalón para toda cobertura y todo suelo.':
    'At {pct} % the channel falls in the steep band of table 8 (5 to 10 %), where the permissible velocity drops one step for every cover and every soil.',
  'El terreno cae {pct} % de este lado: pasa las filas del cuadro 10, así que el vertedero deja de poder ser natural y hay que excavarlo. Sigue estando en tabla, pero en la banda empinada: la cobertura se elige por la velocidad admisible más baja, y el pie del canal pide protección.':
    'The ground falls {pct} % on this side: it goes past the rows of table 10, so the spillway can no longer be natural and has to be excavated. It is still in the tables, but in the steep band: the cover is chosen for the lowest permissible velocity, and the foot of the channel needs protection.',
  '{pct} % pasa el {maximo} % que cubre el cuadro 8 de AH-590: ahí no hay velocidad admisible publicada para ninguna cobertura.':
    '{pct} % goes past the {maximo} % that AH-590 table 8 covers: there is no published permissible velocity there for any cover.',
  'El terreno cae {pct} % de este lado, más empinado que la última banda del cuadro 8 ({maximo} %). El manual deja de dar velocidad admisible: un vertedero de tierra con pasto acá se encárcava, y lo que corresponde es revestirlo o buscar el otro estribo. acequia no interpola más allá de la tabla.':
    'The ground falls {pct} % on this side, steeper than the last band of table 8 ({maximo} %). The manual stops giving a permissible velocity: a grassed earth spillway here cuts a gully, and the right thing is to line it or look to the other abutment. acequia does not extrapolate beyond the table.',
  'Aguas abajo del muro el relieve no dibuja un cauce sobre esta grilla: el recorrido de vuelta no se puede medir y los dos estribos quedan comparados sólo por su pendiente.':
    'Downstream of the wall the terrain does not draw a channel on this grid: the way back cannot be measured and the two abutments are compared by their slope alone.',
  'Desde esta punta del muro no hay celda con dato del lado de aguas abajo: la grilla se corta ahí.':
    'From this end of the wall there is no cell with data on the downstream side: the grid stops there.',
  'La pendiente media del recorrido es {media} %, pero tiene un tramo de {tramo} %: la media está en tabla y ese tramo no. Es donde se encárcava.':
    'The mean slope of the path is {media} %, but it has a stretch at {tramo} %: the mean is in the table and that stretch is not. That is where a gully forms.',
  'El agua que saliera por acá se vuelve al embalse en vez de irse: no es una salida.':
    'Water leaving here goes back into the storage instead of away: it is not a way out.',
  'El recorrido del vertido pasa pegado al muro. AH-590 lo prohíbe —«the direction of slope of the exit channel must be such that discharge does not flow against any part of the dam»— porque es así como se rompe el talud de aguas abajo. Se arregla con un dique de encauce, no eligiendo este lado.':
    'The spill path runs right beside the wall. AH-590 forbids it —“the direction of slope of the exit channel must be such that discharge does not flow against any part of the dam”— because that is how the downstream batter fails. It is fixed with a training bank, not by choosing this side.',
  'El terreno ya tiene por dónde derramar: la silla de montar que le pone el techo al vaso. Ese es el vertedero natural que AH-590 prefiere a cualquier canal excavado —«a natural spillway does not require excavation to provide enough capacity to conduct the pond outflow to a safe point of release»—, así que antes de elegir un estribo conviene ir a mirar ese punto.':
    'The ground already has somewhere to spill: the saddle that sets the basin\'s upper limit. That is the natural spillway AH-590 prefers to any excavated channel —“a natural spillway does not require excavation to provide enough capacity to conduct the pond outflow to a safe point of release”—, so before choosing an abutment go and look at that point.',
  'Por encima de los {cota} m el agua le da la vuelta al muro por una punta. Eso no es un vertedero, es el agua comiéndose el estribo: el vertedero tiene que empezar a trabajar más abajo, o hay que alargar el muro.':
    'Above {cota} m the water goes round one end of the wall. That is not a spillway, it is the water eating away the abutment: the spillway has to start working lower down, or the wall has to be lengthened.',
  'El cierre entra en {celdas} celda(s) de {paso} m, así que no se puede saber si el agua se iría por una silla del vaso o por la punta del muro: a este paso de relieve las dos cosas caen en la misma celda. La elección del estribo que sigue vale para el recorrido del vertido; la cota de derrame hay que verificarla con relieve fino o en el campo.':
    'The closure fits in {celdas} cell(s) of {paso} m, so it cannot be known whether the water would leave over a saddle of the basin or round the end of the wall: at this terrain spacing both fall in the same cell. The choice of abutment that follows holds for the spill path; the spill level has to be checked with fine terrain or in the field.',
  'Ninguna de las dos puntas devuelve el agua a un lugar seguro: las dos la llevan contra el muro o de vuelta al embalse. La fuente tiene una salida para eso y es una obra, no una elección: un dique de encauce que lleve el vertido a un punto de descarga seguro aguas abajo.':
    'Neither end returns the water to a safe place: both take it against the wall or back to the storage. The source has a way out for that, and it is a construction, not a choice: a training bank that takes the spill to a safe discharge point downstream.',
  'Las dos puntas dan parecido: {pendiente} % y {largo} m de vuelta al cauce de un lado, {otra_pendiente} % y {otro_largo} m del otro. En esa franja la grilla no alcanza para distinguirlas, así que la decisión es tuya: elegí por lo que viste en el campo.':
    'The two ends come out alike: {pendiente} % and {largo} m back to the channel on one side, {otra_pendiente} % and {otro_largo} m on the other. In that range the grid is not enough to tell them apart, so the decision is yours: choose by what you saw in the field.',
  'Conviene la punta A del muro.': 'End A of the wall is the better one.',
  'Conviene la punta B del muro.': 'End B of the wall is the better one.',
  'El vertido vuelve al cauce en {largo} m, bajando {desnivel} m.':
    'The spill returns to the channel in {largo} m, dropping {desnivel} m.',
  'Pero el agua no llega al cauce: se queda en una hoya a los {largo} m. Eso es un encharcamiento al pie de la represa, y la fuente pide descargar «at a point well downstream».':
    'But the water does not reach the channel: it stays in a hollow at {largo} m. That is ponding at the foot of the dam, and the source asks for discharge “at a point well downstream”.',
  'El recorrido llega al límite de la grilla a los {largo} m sin encontrar el cauce: más allá el modelo no sabe, así que ese número es un mínimo.':
    'The path reaches the edge of the grid at {largo} m without finding the channel: beyond that the model does not know, so that number is a minimum.',
  'La otra punta queda descartada.': 'The other end is ruled out.',
  'Y ojo con la otra punta, porque es la más tendida de las dos —{otra} % contra {esta} %— y aun así no es la que conviene: el criterio de «menor pendiente» tiene piso.':
    'And watch the other end, because it is the gentler of the two —{otra} % against {esta} %— and still not the better one: the “lowest slope” criterion has a floor.',
  'La otra punta queda peor.': 'The other end comes out worse.',
  'La otra punta cae {pendiente} % y vuelve al cauce en {largo} m.':
    'The other end falls {pendiente} % and returns to the channel in {largo} m.',

  // ── El cierre, lado por lado ────────────────────────────────────────────────
  'La grilla tiene {celdas} celdas y comparar los {lados} lados pide recorrerla una vez por lado. Se omite la comparación para no colgar la pantalla; el lado se elige a mano.':
    'The grid has {celdas} cells and comparing the {lados} sides means going over it once per side. The comparison is skipped so the screen does not freeze; the side is chosen by hand.',
  'Cerrando por este lado no se forma vaso: el terreno baja de los dos lados del eje o la arista cae fuera de la grilla.':
    'Closing on this side forms no basin: the ground falls away on both sides of the centre line, or the edge falls outside the grid.',
  'Cerrando por este lado no se junta agua: apenas toca el muro ya encuentra por dónde irse.':
    'Closing on this side gathers no water: as soon as it touches the wall it already finds a way out.',
  'El vaso de este lado son {celdas} celdas, menos de {minimo}: a esa escala la forma que se mide es la de la grilla y no la del terreno.':
    'The basin on this side is {celdas} cells, fewer than {minimo}: at that scale the shape measured is that of the grid and not that of the ground.',
  'Cerrando por acá el muro no embalsa nada: el terreno derrama a una cota que no llega al punto más bajo del eje, así que el agua que hay la sostiene la hoya y se va por otro lado. El muro sobra.':
    'Closing here the wall stores nothing: the ground spills at an elevation that does not reach the lowest point of the centre line, so the water there is held by the hollow and leaves elsewhere. The wall is not needed.',
  'La comparación no incluye la carga sobre el vertedero, así que los muros salen con el mínimo de altura y la tierra de todos está subestimada por igual. La relación entre lados se sostiene; los m³ de cada uno, no.':
    'The comparison does not include the head over the spillway, so the walls come out at minimum height and everyone\'s earthworks are underestimated alike. The ratio between sides holds; the m³ of each one do not.',
  'Algún lado llena su vaso hasta donde llega el relieve disponible, no hasta su derrame: ahí el volumen es un mínimo y la comparación con los otros lados no es pareja. Se resuelve cargando un relieve que cubra todo el valle que se inunda.':
    'Some side fills its basin up to where the available terrain ends, not up to its spill level: there the volume is a minimum and the comparison with the other sides is not even. It is solved by loading a terrain that covers the entire valley to be flooded.',
  'Ningún lado del polígono forma un vaso que se pueda medir sobre esta grilla.':
    'No side of the polygon forms a basin that can be measured on this grid.',
  'Los dos mejores lados dan casi lo mismo, así que elegí vos: el lado {lado} deja {relacion} m³ de agua por cada m³ de tierra movida, {agua} m³ embalsados con {muro} m de muro.':
    'The two best sides give almost the same, so you choose: side {lado} leaves {relacion} m³ of water for each m³ of earth moved, {agua} m³ stored with {muro} m of wall.',
  'Conviene cerrar por el lado {lado}: deja {relacion} m³ de agua por cada m³ de tierra movida, {agua} m³ embalsados con {muro} m de muro.':
    'Close on side {lado}: it leaves {relacion} m³ of water for each m³ of earth moved, {agua} m³ stored with {muro} m of wall.',
  'Aun así es el mejor de los lados y no un buen cierre: con {relacion} m³ de agua por m³ de tierra se está portando como una presa de ladera, que es la posición de menor eficiencia que describe la fuente. Vale la pena probar otro lugar del predio antes que otro lado de este polígono.':
    'Even so it is the best of the sides and not a good closure: with {relacion} m³ of water per m³ of earth it is behaving like a hillside dam, the least efficient position the source describes. It is worth trying another place on the site before another side of this polygon.',
  'El muro mide {veces} veces el largo del espejo: es la relación que la fuente manda mirar, y cuanto más chica, más cuello de botella y menos ladera.':
    'The wall is {veces} times the length of the water surface: it is the ratio the source says to look at, and the smaller it is, the more bottleneck and the less hillside.',
  'El vaso llega a {prof} m de profundidad natural, menos de los {minimo} m que pide la fuente: a esa profundidad el agua se calienta, pierde calidad y la evaporación se lleva una fracción grande de lo embalsado.':
    'The basin reaches {prof} m of natural depth, less than the {minimo} m the source asks for: at that depth the water warms up, loses quality, and evaporation takes a large fraction of what is stored.',
  'El vaso llega a {prof} m de profundidad natural, más de los {maximo} m que la fuente toma como límite: un muro así termina en 8 o 9 m y eso ya es proyecto de ingeniero.':
    'The basin reaches {prof} m of natural depth, more than the {maximo} m the source takes as a limit: a wall like that ends up at 8 or 9 m, and that is already an engineer\'s design.',
  'Para juntar el material de ese muro habría que bajar el fondo del vaso más de lo razonable: la tierra hay que traerla de un préstamo cercano, y entonces el m³ de agua de ese lado cuesta otra cosa.':
    'To gather the material for that wall the bed of the basin would have to be lowered more than is reasonable: the earth has to be brought from a nearby borrow area, and then the m³ of water on that side costs something else.',
  'Ojo con esto: el lado más bajo es el {lado}, que es el que acequia venía sugiriendo, y no es el que conviene. Cerrando por ahí la relación baja a {relacion} m³ de agua por m³ de tierra. La cota más baja no es un criterio publicado; la relación de almacenamiento sí.':
    'Watch this: the lowest side is {lado}, which is the one acequia used to suggest, and it is not the best one. Closing there the ratio falls to {relacion} m³ of water per m³ of earth. The lowest elevation is not a published criterion; the storage ratio is.',
  'Ojo con esto: el lado más bajo es el {lado}, que es el que acequia venía sugiriendo, y no es el que conviene. Cerrando por ahí ese muro no sirve: el motivo está en su fila. La cota más baja no es un criterio publicado; la relación de almacenamiento sí.':
    'Watch this: the lowest side is {lado}, which is the one acequia used to suggest, and it is not the best one. Closing there the wall does not work: the reason is in its row. The lowest elevation is not a published criterion; the storage ratio is.',
  'sirve sin excavar': 'works without excavation',
  'hay que excavarlo': 'has to be excavated',
  'muy empinado': 'too steep',
  'no drena': 'does not drain',
  'vuelve al cauce': 'returns to the channel',
  'se encharca antes': 'stands before that',
  'sin dato más allá': 'no data beyond',

  // ── El credito del relieve ──────────────────────────────────────────────────
  'Relieve: Copernicus GLO-30 · © DLR e.V. 2010-2014 y © Airbus DS GmbH 2014-2018 (COPERNICUS · UE · ESA)':
    'Terrain: Copernicus GLO-30 · © DLR e.V. 2010-2014 and © Airbus DS GmbH 2014-2018 (COPERNICUS · EU · ESA)',
  'Relieve: SRTM 30 m · NASA / USGS': 'Terrain: SRTM 30 m · NASA / USGS',
  'Relieve: Terrarium · Mapzen / AWS (SRTM + GMTED)':
    'Terrain: Terrarium · Mapzen / AWS (SRTM + GMTED)',
  'Relieve: DEM propio del usuario': 'Terrain: user\'s own DEM',
  'Relieve: USGS 3DEP · U.S. Geological Survey (dominio público)':
    'Terrain: USGS 3DEP · U.S. Geological Survey (public domain)',
  'Relieve: IGN RGE ALTI · © IGN France (Licence Ouverte / Etalab 2.0)':
    'Terrain: IGN RGE ALTI · © IGN France (Licence Ouverte / Etalab 2.0)',
  'Relieve: MDT PNOA-LiDAR · © IGN España (CC-BY 4.0, scne.es)':
    'Terrain: MDT PNOA-LiDAR · © IGN España (CC-BY 4.0, scne.es)',
  'Relieve: HRDEM · CanElevation / RNCan (Open Government Licence – Canada)':
    'Terrain: HRDEM · CanElevation / NRCan (Open Government Licence – Canada)',
  'Relieve: AHN · PDOK / Rijkswaterstaat (Países Bajos, dominio público)':
    'Terrain: AHN · PDOK / Rijkswaterstaat (Netherlands, public domain)',
  'Relieve: swissALTI3D · © swisstopo (Suiza, datos abiertos)':
    'Terrain: swissALTI3D · © swisstopo (Switzerland, open data)',
  '~{paso} m/píxel': '~{paso} m/pixel',

  // ── Las superficies de captacion ────────────────────────────────────────────
  'Techo metálico / tejas': 'Metal / tiled roof',
  'Zinc, chapa, teja cerámica': 'Zinc, sheet metal, clay tile',
  'chapa galvanizada, el material de mayor rendimiento del catálogo; la pérdida es humectación y evaporación del primer milímetro':
    'galvanised sheet, the highest-yielding material in the catalogue; the loss is wetting and evaporation of the first millimetre',
  'Techo paja / orgánico': 'Thatched / organic roof',
  'Paja, quincho, palma': 'Straw, thatch, palm',
  'rango muy ancho y muy dependiente del espesor, la pendiente y la edad del quincho: acá el default es el que menos hay que creerle':
    'a very wide range that depends heavily on the thickness, slope and age of the thatch: the default here is the one to trust least',
  'Pavimento / concreto': 'Paving / concrete',
  'Asfalto, hormigón, ladrillo': 'Asphalt, concrete, brick',
  'hormigón y asfalto en buen estado; el ladrillo con junta abierta baja al piso del rango':
    'concrete and asphalt in good condition; brick with open joints falls to the bottom of the range',
  'Camino compactado': 'Compacted road',
  'Tosca, tierra apisonada': 'Compacted calcrete, rammed ground',
  'depende del grado de compactación y de si hay cuneta; un camino recién rastreado escurre la mitad que uno transitado':
    'depends on the degree of compaction and on whether there is a side drain; a freshly graded road sheds half as much as a well-used one',
  'Suelo natural / pastizal': 'Natural soil / grassland',
  'Pastura, campo abierto': 'Pasture, open land',
  'el rango son los cuatro grupos hidrológicos: 0,08 en suelo arenoso y 0,28 en arcilloso':
    'the range covers the four hydrologic groups: 0.08 on sandy soil and 0.28 on clay',
  'Suelo con cobertura arbórea': 'Soil under tree cover',
  'Monte, bosque, jardín denso': 'Woodland, forest, dense garden',
  'el rango son los cuatro grupos hidrológicos: 0,06 en suelo arenoso y 0,21 en arcilloso':
    'the range covers the four hydrologic groups: 0.06 on sandy soil and 0.21 on clay',
  'Suelo cultivado': 'Cultivated soil',
  'Huerta, cultivo anual': 'Vegetable garden, annual crop',
  'el rango son los cuatro grupos hidrológicos: 0,09 en suelo arenoso y 0,32 en arcilloso':
    'the range covers the four hydrologic groups: 0.09 on sandy soil and 0.32 on clay',
  'Personalizado': 'Custom',
  'Ingresá el coeficiente manualmente': 'Enter the coefficient by hand',
  'lo pone el usuario': 'set by the user',

  // ── Los consumos de agua ────────────────────────────────────────────────────
  'Bebida, cocina, higiene (~80 L/p/día)': 'Drinking, cooking, hygiene (~80 L/p/day)',
  'Huerta / jardín': 'Vegetable garden / garden',
  'Riego promedio anual (~2 L/m²/día)': 'Annual average irrigation (~2 L/m²/day)',
  'Riego suplementario de una parte del lote (~5.000 L/ha/día)':
    'Supplementary irrigation of part of the field (~5,000 L/ha/day)',
  'Ganadería bovina': 'Cattle',
  '15–80 L/animal/día': '15–80 L/animal/day',
  'Ganadería caprina/ovina': 'Goats/sheep',
  '3–11 L/animal/día': '3–11 L/animal/day',
  'Ganadería porcina': 'Pigs',
  '1–30 L/animal/día': '1–30 L/animal/day',
  'Aves de corral': 'Poultry',
  '0,2–0,5 L/ave/día': '0.2–0.5 L/bird/day',
  'Equinos': 'Horses',
  '18–82 L/animal/día': '18–82 L/animal/day',
  'Ingresá el consumo por unidad manualmente': 'Enter the consumption per unit by hand',
  'Coeficiente de material, no medido en este predio. Rango de trabajo {piso}–{techo}: {fuente}.':
    'Coefficient of the material, not measured on this site. Working range {piso}–{techo}: {fuente}.',
  'Sin análisis de suelo todavía: este coeficiente es el de un suelo pesado y puede sobreestimar lo que junta una ladera arenosa hasta tres veces. Corré el análisis de suelo antes de dimensionar el tanque con esto.':
    'No soil analysis yet: this coefficient is that of a heavy soil and may overestimate what a sandy hillside collects by up to three times. Run the soil analysis before sizing the tank with this.',

  // ── El motor del riego ──────────────────────────────────────────────────────
  'La lluvia efectiva cubre la demanda todo el año: riego sólo de apoyo en rachas secas.':
    'Effective rainfall covers the demand all year: irrigation only as support in dry spells.',
  'Pico de riego en {mes}: {neto} mm/día netos ({bruto} mm/día brutos con eficiencia {eficiencia} %).':
    'Irrigation peak in {mes}: {neto} mm/day net ({bruto} mm/day gross with {eficiencia} % efficiency).',
  'El sistema necesita {necesita} h/día en el pico pero hay {hay} h disponibles: subí el caudal, agregá líneas o dividí el sector en turnos.':
    'The system needs {necesita} h/day at the peak but there are {hay} h available: raise the flow rate, add lines or split the sector into blocks.',
  'Sistema de baja eficiencia: para la misma lámina neta, el goteo pide un {ahorro} % menos de agua.':
    'Low-efficiency system: for the same net depth, drip needs {ahorro} % less water.',
  'Turno de riego todos los días, con lámina neta de {lamina} mm (agua útil de la zona radicular).':
    'Irrigation interval of one day, with a net depth of {lamina} mm (available water in the root zone).',
  'Turno de riego cada {dias} días aproximadamente, con lámina neta de {lamina} mm (agua útil de la zona radicular).':
    'Irrigation interval of about {dias} days, with a net depth of {lamina} mm (available water in the root zone).',
  'Huerta / hortalizas': 'Vegetable garden / vegetables',
  'Frutales de pepita/carozo': 'Pome/stone fruit',
  'Cítricos': 'Citrus',
  'Aromáticas / medicinales': 'Aromatic / medicinal',
  'Pastura / forraje': 'Pasture / forage',
  'Césped / jardín': 'Lawn / garden',
  'Forestal / monte joven': 'Forestry / young woodland',
  'Goteo': 'Drip',
  'Goteo espaciado (frutal)': 'Spaced drip (orchard)',
  'Cinta de goteo (hortaliza)': 'Drip tape (vegetables)',
  'Goteo subsuperficial': 'Subsurface drip',
  'Manguera exudante': 'Soaker hose',
  'Microaspersión': 'Micro-sprinkler',
  'Nebulización (invernadero)': 'Misting (greenhouse)',
  'Aspersión': 'Sprinkler',
  'Cañón / aspersor grande': 'Gun / large sprinkler',
  'Pivote central': 'Centre pivot',
  'Surco / manto': 'Furrow / border strip',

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

  // ── 28/12/2026 · los textos sueltos de represas, pastoreo, producción e informe ───
  '{personas} personas · {viviendas} viviendas': '{personas} people · {viviendas} dwellings',
  'Represas calculadas ({n})': 'Calculated dams ({n})',
  'el balance no cierra': 'the balance does not close',
  'nivel {metros} m': 'level {metros} m',
  'aguanta el {pct} % de los meses': 'lasts {pct} % of the months',
  'muro sin perfil del eje': 'wall without a centre-line profile',
  '{metros} m (fondo)': '{metros} m (bottom)',
  '{metros} m (borde)': '{metros} m (edge)',
  'corona {metros} m': 'crest {metros} m',
  'base {metros} m (máx.)': 'base {metros} m (max.)',
  'sugerido': 'suggested',
  'sugerido {metros} m': 'suggested {metros} m',
  'Al mover la corona cambia el ancho de base: base = corona + alto × (talud int. + talud ext.). En la sección más honda, {corona} + {alto} × ({interno} + {externo}) = *{base} m*; a lo largo del eje el promedio es *{media} m*, porque el muro se afina hacia los estribos.':
    'Moving the crest changes the base width: base = crest + height × (inner batter + outer batter). At the deepest section, {corona} + {alto} × ({interno} + {externo}) = *{base} m*; along the centre line the average is *{media} m*, because the wall tapers towards the abutments.',
  'Revancha (m)': 'Freeboard (m)',
  'Eficiencia del sitio (agua ÷ muro)': 'Site efficiency (water ÷ wall)',
  'Agua sobre el terreno natural {natural} m³ + {extra} m³ que gana la excavación del préstamo = *{total} m³*.':
    'Water over the natural ground {natural} m³ + {extra} m³ gained by excavating the borrow area = *{total} m³*.',
  'se cambia en el paso 3': 'changed in step 3',
  'La salida es el punto más bajo del muro; la cuenca sube hasta la divisoria real y se dibuja en el mapa. El área alimenta el balance de abajo.':
    'The outlet is the lowest point of the wall; the catchment goes up to the real drainage divide and is drawn on the map. The area feeds the balance below.',
  'confiabilidad · mín {volumen} m³ ({mes})': 'reliability · min {volumen} m³ ({mes})',
  'normal': 'normal',
  'derrama': 'spills',
  'la cuenca de aporte': 'the contributing catchment',
  'Balance mensual: escorrentía − evaporación (ETP×espejo) − infiltración − demanda, convergido a ciclo estable. Clima NASA POWER · orientativo.':
    'Monthly balance: runoff − evaporation (PET×water surface) − infiltration − demand, converged to a stable cycle. NASA POWER climate · indicative.',
  'El factor del espejo sobre la ETP sale del cuadro 12 de FAO-56 según la profundidad del vaso y el clima:':
    'The water surface factor on PET comes from FAO-56 table 12, according to the depth of the basin and the climate:',
  '*Metros horizontales por cada metro vertical.* Talud {interno} quiere decir que por cada metro que sube el muro, la cara se corre {interno} m hacia el costado. Número más grande = talud más tendido, no más parado.':
    '*Horizontal metres for each vertical metre.* A {interno} batter means that for each metre the wall rises, the face moves {interno} m sideways. A larger number = a flatter batter, not a steeper one.',
  '*{categorias}*: el consumo es el valor declarado, sin fuente publicada, y no se mueve con la temperatura.':
    '*{categorias}*: the consumption is the declared value, with no published source, and it does not move with temperature.',
  '*{categorias}*: la fuente publica un rango y no una curva, así que se toma el extremo alto y queda igual todo el año.':
    '*{categorias}*: the source publishes a range and not a curve, so the high end is taken and it stays the same all year.',
  '*{categorias}*: los litros los escribiste vos, así que mandan sobre la tabla.':
    '*{categorias}*: you typed the litres yourself, so they override the table.',
  '*Consumo:* NASEM (2016), *Nutrient Requirements of Beef Cattle*, 8.ª edición revisada; tabla reproducida por NDSU Extension AS1763. Las guías del NRC vienen de las mediciones de Winchester y Morris (1956). Es consumo *total*: incluye el agua del alimento, así que con pasto verde el animal toma menos de la canilla. Se usa el total a propósito, que es el lado seguro para dimensionar una represa.':
    '*Consumption:* NASEM (2016), *Nutrient Requirements of Beef Cattle*, 8th revised edition; table reproduced by NDSU Extension AS1763. The NRC guides come from the measurements of Winchester and Morris (1956). It is *total* consumption: it includes the water in the feed, so on green grass the animal drinks less from the trough. The total is used on purpose, as the safe side for sizing a dam.',
  'La punta baja es la conservadora.': 'The low end is the conservative one.',
  'oferta cubre demanda': 'supply covers demand',
  'sobrepastoreo': 'overgrazing',
  'en la parcela ocupada': 'in the occupied paddock',
  'Parcelas': 'Paddocks',
  'descanso {dias} d': 'rest {dias} d',
  'La altura de salida es el fusible: comerla más abajo no ahorra superficie, *alarga el descanso*. En tu pastura dejá {cm} cm de hoja en pie.':
    'The exit height is the fuse: grazing it lower does not save area, *it lengthens the rest period*. In your pasture leave {cm} cm of standing leaf.',
  'Alambrado': 'Fencing',
  'subdivisión': 'subdivision',
  'Forma': 'Shape',
  'pasa el tope': 'over the limit',
  'largo / ancho': 'length / width',
  'radio {metros} m': 'radius {metros} m',
  'De ahí sale la cuenta —parcelas = descanso ÷ ocupación + rodeos en la secuencia—, los rangos de descanso por tipo de pastura, los cuatro y diez días de rebrote, la tabla 7 de alturas y la regla de igualar las parcelas por comida y no por superficie.':
    'That is where the sum comes from —paddocks = rest ÷ occupation + herds in the sequence—, the rest ranges by pasture type, the four and ten days of regrowth, table 7 of heights and the rule of evening out paddocks by feed and not by area.',
  '1 punto de agua · mover {cuando}': '1 watering point · move {cuando}',
  '{n} puntos de agua · mover {cuando}': '{n} watering points · move {cuando}',
  'Quitar': 'Remove',
  'Volumen': 'Volume',
  'Infiltración': 'Infiltration',
  'mm/día': 'mm/day',
  'La captación y el consumo salen de la pestaña Captación con sus fuentes publicadas; la racha seca, de la serie diaria del predio; la ETP, del clima; y la evaporación del espejo, del coeficiente de FAO-56 que la pestaña Represas ya usaba. Lo único que estaba faltando era sumarlos.':
    'The harvesting and the consumption come from the Harvesting tab with their published sources; the dry spell, from the site\'s daily series; PET, from the climate; and evaporation from the water surface, from the FAO-56 coefficient the Dams tab already used. The only thing missing was adding them up.',
  'para {ha} ha de {cultivo}': 'for {ha} ha of {cultivo}',
  'ETc (sin déficit)': 'ETc (no deficit)',
  'ETc (déficit)': 'ETc (deficit)',
  'ETc = ETP × Kc {kc} (FAO-56 simplificado). Valores promedio históricos NASA POWER.':
    'ETc = PET × Kc {kc} (simplified FAO-56). NASA POWER historical average values.',
  '{cabezas} cabezas · de la receptividad': '{cabezas} head · from the carrying capacity',
  '{cabezas} cabezas · cargado a mano': '{cabezas} head · entered by hand',
  '{volumen} m³/año': '{volumen} m³/year',
  '{toneladas} t/año': '{toneladas} t/year',
  '{caudal} L/s ({artefactos} artefactos)': '{caudal} L/s ({artefactos} fixtures)',
  '{caudal} L/s ({artefactos} artefactos × {viviendas} viviendas)':
    '{caudal} L/s ({artefactos} fixtures × {viviendas} dwellings)',
  'PVC': 'PVC',
  'PEAD / polietileno': 'HDPE / polyethylene',
  'PRFV (fibra de vidrio)': 'GRP (fibreglass)',
  'Asbesto-cemento': 'Asbestos cement',
  'Acero nuevo': 'New steel',
  'Hierro galvanizado': 'Galvanised iron',
  'Hierro galv. usado': 'Used galv. iron',
  '{agua} m³ · muro {alto} × {largo} m · {eficiencia} m³ agua/m³ tierra':
    '{agua} m³ · wall {alto} × {largo} m · {eficiencia} m³ water/m³ earth',

  // ── El muro, el vaso y el vertedero: lo que dice el manual ──────────────────
  'Falta la carga sobre el vertedero. La revancha se mide desde el pelo de agua CON la crecida de diseño pasando, no desde el nivel normal, así que la cota de corona que sale de acá es un mínimo: en el ejemplo de AH-590 la carga sobre el vertedero (1,3 pies) es mayor que la propia revancha (1 pie). El número lo calcula la pestaña Cuenca.':
    'The head over the spillway is missing. Freeboard is measured from the water level WITH the design flood passing, not from the normal level, so the crest elevation given here is a minimum: in the AH-590 example the head over the spillway (1.3 feet) is greater than the freeboard itself (1 foot). The Catchment tab calculates that number.',
  'El terreno del eje ya está por encima del nivel de agua: la obra es excavación, no muro. Todo el movimiento de suelo se convierte en capacidad.':
    'The ground along the centre line is already above the water level: the works are excavation, not a wall. All the earth moved becomes capacity.',
  'Sacando el material de adentro del vaso, del lado más alto, el fondo baja {baja} cm en promedio y el embalse gana {gana} m³.':
    'Taking the material from inside the basin, on the higher side, the bed drops {baja} cm on average and the storage gains {gana} m³.',
  'Para juntar el material habría que bajar el fondo {prof} m en promedio, que es demasiado para un préstamo interno: hay que traer material de un préstamo cercano o achicar el muro.':
    'To gather the material the bed would have to be lowered {prof} m on average, which is too much for a borrow area inside the basin: bring material from a nearby borrow area or make the wall smaller.',
  'Sin altura de muro se devuelve el mínimo de la primera fila, que es el piso absoluto del manual.':
    'Without a wall height the minimum of the first row is returned, which is the manual\'s absolute floor.',
  'Para un muro de {alto} m ({pies} pies) la tabla de AH-590 pide como mínimo {minimoPies} pies de corona, o sea {minimo} m.':
    'For a wall {alto} m high ({pies} feet) the AH-590 table asks for a crest of at least {minimoPies} feet, that is {minimo} m.',
  'Un muro de {alto} m pasa los {tope} m (34 pies) que cubre la tabla de AH-590: a esa altura el manual deja de dar mínimos y pide proyecto de ingeniero. Se usa el último valor tabulado, que es un piso y no una recomendación.':
    'A wall {alto} m high goes past the {tope} m (34 feet) the AH-590 table covers: at that height the manual stops giving minimums and asks for an engineer\'s design. The last tabulated value is used, which is a floor and not a recommendation.',
  'Corona transitable por vehículo: el mínimo pasa a {minimo} m (16 pies), que es la huella más las dos banquinas que evitan que el borde se desmorone.':
    'Crest open to vehicles: the minimum becomes {minimo} m (16 feet), which is the wheel track plus the two shoulders that keep the edge from crumbling.',
  'Entre 10 y 11 pies la tabla del manual no dice nada —salta de «under 10» a «11 to 14»—, así que acá se aplica la fila de arriba, que es la conservadora.':
    'Between 10 and 11 feet the manual\'s table says nothing —it jumps from “under 10” to “11 to 14”—, so the row above is applied here, which is the conservative one.',
  'Mezcla areno-arcillosa: primera fila del cuadro 16 ({material}). Mínimos {interno}:1 aguas arriba y {externo}:1 aguas abajo.':
    'Sand-clay mix: first row of table 16 ({material}). Minimums {interno}:1 upstream and {externo}:1 downstream.',
  'Arcilla no expansiva: segunda fila del cuadro 16 ({material}). El manual pide {externo}:1 también aguas abajo, más tendido que en la fila de las arenas con finos.':
    'Non-expansive clay: second row of table 16 ({material}). The manual asks for {externo}:1 downstream as well, flatter than in the row for sands with fines.',
  'Arcilla expansiva: el cuadro 16 no tiene fila para arcillas de alta plasticidad, y el texto de fundaciones manda consultar a un ingeniero. Se devuelven los taludes de la fila más tendida como piso, no como recomendación: este material se agrieta al secarse y además pide proteger la superficie de la desecación.':
    'Expansive clay: table 16 has no row for high-plasticity clays, and the text on foundations says to consult an engineer. The batters of the flattest row are returned as a floor, not as a recommendation: this material cracks as it dries and also needs its surface protected from drying out.',
  'Arena sin finos: el cuadro 16 sólo cubre arenas y gravas CON arcilla o limo. Para arena limpia el manual no da taludes: dice que la fundación y el cuerpo piden diseño de ingeniero y medidas contra la filtración y el sifonamiento. Se devuelve la fila más tendida como piso, y hace falta núcleo o pantalla impermeable.':
    'Sand without fines: table 16 only covers sands and gravels WITH clay or silt. For clean sand the manual gives no batters: it says the foundation and the body need an engineer\'s design and measures against seepage and piping. The flattest row is returned as a floor, and an impervious core or blanket is needed.',
  'Sin clase de suelo no se puede elegir fila del cuadro 16: se devuelve la más tendida de las dos, que es la conservadora.':
    'Without a soil class no row of table 16 can be chosen: the flatter of the two is returned, which is the conservative one.',
  'Sin el largo del vaso se usa la primera fila (1 pie), que es el piso absoluto del manual. Con el espejo dibujado el número se afina solo.':
    'Without the length of the basin the first row (1 foot) is used, which is the manual\'s absolute floor. With the water body drawn the number refines itself.',
  'El vaso mide {largo} m de punta a punta, más de la media milla ({tope} m) que cubre la tabla: ahí AH-590 pide que la revancha la determine un ingeniero, porque la ola ya no la acota una tabla. Se devuelven los 2 pies de la última fila como piso.':
    'The basin is {largo} m from end to end, more than the half mile ({tope} m) the table covers: there AH-590 asks for the freeboard to be determined by an engineer, because a table no longer bounds the wave. The 2 feet of the last row are returned as a floor.',
  'El vaso mide {largo} m de punta a punta ({largoPies} pies), así que la revancha mínima son {minimoPies} pies, o sea {minimo} m. La fija el largo del vaso y no la altura del muro, porque lo que la revancha frena es la ola y la ola la arma el viento sobre el agua libre.':
    'The basin is {largo} m from end to end ({largoPies} feet), so the minimum freeboard is {minimoPies} feet, that is {minimo} m. It is set by the length of the basin and not by the height of the wall, because what the freeboard stops is the wave, and the wave is raised by the wind over open water.',
  'Terraplén compactado en capas delgadas con control de humedad: el sobrealto por asentamiento es del {pct} % de la altura de proyecto.':
    'Embankment compacted in thin layers with moisture control: the settlement allowance is {pct} % of the design height.',
  'Sin compactación en capas con rodillo el sobrealto es del {pct} %, que es lo que AH-590 asume para casi toda represa de predio: los muros de menos de {alto} m (20 pies) por lo general no son rolled fill.':
    'Without compaction in layers with a roller the settlement allowance is {pct} %, which is what AH-590 assumes for almost every small dam: walls under {alto} m (20 feet) are generally not rolled fill.',
  'Sin compactación en capas con rodillo el sobrealto es del {pct} %. Para un muro de esta altura vale la pena compactar en capas y bajar el sobrealto al 5 %.':
    'Without compaction in layers with a roller the settlement allowance is {pct} %. For a wall this high it is worth compacting in layers and bringing the settlement allowance down to 5 %.',
  'Falta la carga sobre el vertedero. La revancha de AH-590 se mide desde el pelo de agua CON la crecida de diseño pasando, no desde el nivel normal: sin ese número la cota de corona sale corta. En el ejemplo del manual la carga sobre el vertedero (1,3 pies) es mayor que la propia revancha (1 pie). acequia ya la calcula en la pestaña Cuenca.':
    'The head over the spillway is missing. AH-590 measures freeboard from the water level WITH the design flood passing, not from the normal level: without that number the crest elevation comes out short. In the manual\'s example the head over the spillway (1.3 feet) is greater than the freeboard itself (1 foot). acequia already calculates it in the Catchment tab.',
  'La revancha puesta a mano ({revancha} m) es menor que el mínimo de AH-590 para un vaso de este largo ({minimo} m).':
    'The freeboard set by hand ({revancha} m) is less than the AH-590 minimum for a basin of this length ({minimo} m).',
  'Sin la cota del terreno en el punto más bajo del eje no se puede calcular el sobrealto por asentamiento, que se aplica a la ALTURA del muro y no a la cota. Se informa la corona asentada, que es la que hay que tener al final.':
    'Without the ground elevation at the lowest point of the centre line the settlement allowance cannot be calculated, since it applies to the HEIGHT of the wall and not to the elevation. The settled crest is reported, which is the one you must have in the end.',
  'Sobre la cresta del vertedero hay que subir {suma} m antes del asentamiento: {carga} m de carga de la crecida de diseño más {revancha} m de revancha. Con el {pct} % de sobrealto por asentamiento sobre una altura de proyecto de {alto} m, el muro se construye a {construida} m y queda en {asentada} m.':
    'Above the spillway sill you have to go up {suma} m before settlement: {carga} m of design flood head plus {revancha} m of freeboard. With a {pct} % settlement allowance on a design height of {alto} m, the wall is built to {construida} m and ends up at {asentada} m.',
  'Sobre la cresta del vertedero hay que subir {suma} m antes del asentamiento: {carga} m de carga de la crecida de diseño más {revancha} m de revancha.':
    'Above the spillway sill you have to go up {suma} m before settlement: {carga} m of design flood head plus {revancha} m of freeboard.',
  'El ancho de fondo pedido ({fondo} m) es menor que los {minimo} m (8 pies) que exige AH-590, que es ancho de hoja de topadora: más angosto que eso no se puede compactar el fondo, y una zanja sin compactar es un camino para el agua. Se usa el mínimo.':
    'The bottom width requested ({fondo} m) is less than the {minimo} m (8 feet) AH-590 requires, which is the width of a bulldozer blade: anything narrower and the bottom cannot be compacted, and an uncompacted trench is a path for water. The minimum is used.',
  'Taludes de {talud}:1 son más parados que el 1,5:1 máximo de AH-590. Se usa 1,5:1.':
    '{talud}:1 batters are steeper than AH-590\'s 1.5:1 maximum. 1.5:1 is used.',
  'Zanja trapecial de {fondo} m de fondo, {prof} m de profundidad y taludes {talud}:1, así que arriba abre {boca} m. Se rellena con arcilla compactada en {capas} capas de {espesor} cm como máximo, que es lo que una pasada de compactador densifica de verdad. La profundidad no la decide una tabla: la zanja tiene que entrar bien dentro del estrato impermeable, y eso se ve en la calicata.':
    'Trapezoidal trench {fondo} m wide at the bottom, {prof} m deep and with {talud}:1 batters, so it opens to {boca} m at the top. It is filled with clay compacted in {capas} layers of {espesor} cm at most, which is what one compactor pass really densifies. The depth is not decided by a table: the trench has to go well into the impervious layer, and that is seen in the test pit.',
  'Sin profundidad de zanja no hay cómputo. Si el estrato impermeable está en la superficie, AH-590 dice que basta con retirar el suelo vegetal y escarificar para que el terraplén agarre.':
    'Without a trench depth there is no quantity to work out. If the impervious layer is at the surface, AH-590 says it is enough to remove the topsoil and scarify so that the embankment bonds.',
  'La figura 12 no llega al hiperárido: su banda más seca es «Arid». Se toma esa y el extremo profundo, y aun así el número queda del lado corto.':
    'Figure 12 does not reach hyper-arid: its driest band is “Arid”. That one is taken, at its deep end, and even so the number falls short.',
  'Clima hiperárido: la tabla de AH-590 no cubre esta banda. La profundidad informada es la de la banda más seca que sí cubre, o sea un piso.':
    'Hyper-arid climate: the AH-590 table does not cover this band. The depth reported is that of the driest band it does cover, that is, a floor.',
  'Banda «{banda}» de la figura 12.': '“{banda}” band of figure 12.',
  'La figura 12 separa «Humid» de «Wet» y acequia no: su clase Húmedo es todo P/ETP ≥ 1. Se usa «Humid», que es la más profunda de las dos.':
    'Figure 12 separates “Humid” from “Wet” and acequia does not: its Humid class is everything with P/PET ≥ 1. “Humid” is used, the deeper of the two.',
  'Sin clase de clima no se puede elegir banda: se usa «Dry subhumid», que está en el medio de la tabla. Cargá la pestaña Clima y el número se afina.':
    'Without a climate class no band can be chosen: “Dry subhumid” is used, which is in the middle of the table. Load the Climate tab and the number is refined.',
  'Falta la clase de aridez del predio: la profundidad informada es la de la banda intermedia, no la del lugar.':
    'The site\'s aridity class is missing: the depth reported is that of the intermediate band, not that of the place.',
  'La infiltración del vaso ({infiltracion} mm/mes) pasa las 3 pulgadas por mes ({normal} mm/mes) que AH-590 considera normales: la figura 12 deja de valer y el vaso tiene que ser más hondo que esto, o impermeabilizarse. El manual no dice cuánto más, así que acequia tampoco: el camino es bajar la infiltración, no inventar una profundidad.':
    'The basin\'s infiltration ({infiltracion} mm/month) goes past the 3 inches a month ({normal} mm/month) AH-590 considers normal: figure 12 no longer holds and the basin has to be deeper than this, or be sealed. The manual does not say how much deeper, so neither does acequia: the way forward is to reduce the infiltration, not to invent a depth.',
  'Para un clima así AH-590 recomienda entre {minPies} y {maxPies} pies de agua permanente ({min} a {max} m); acequia informa el extremo profundo. No es la profundidad del vaso: es la lámina que tiene que seguir habiendo cuando la represa está en su mínimo, para que la evaporación y la infiltración no se la lleven. La correspondencia entre la banda del manual y la clase de aridez que calcula acequia es de acequia: los nombres coinciden, las definiciones no.':
    'For a climate like this AH-590 recommends between {minPies} and {maxPies} feet of permanent water ({min} to {max} m); acequia reports the deep end. It is not the depth of the basin: it is the depth of water that must still be there when the dam is at its minimum, so that evaporation and infiltration do not take it. The match between the manual\'s band and the aridity class acequia calculates is acequia\'s own: the names agree, the definitions do not.',
  'Espejo somero: factor {factor} constante sobre la ETP de referencia, porque {razones}.':
    'Shallow water surface: a constant factor of {factor} on reference PET, because {razones}.',
  'Es la primera fila de agua libre del cuadro 12 de FAO-56, que cubre «< 2 m depth or in subhumid climates or tropics». Un vaso de pocos metros no guarda calor de una estación a la otra, así que el factor no tiene por qué cambiar con el mes.':
    'It is the first open-water row of FAO-56 table 12, which covers “< 2 m depth or in subhumid climates or tropics”. A basin a few metres deep does not carry heat from one season to the next, so the factor has no reason to change with the month.',
  'La mitad que se calienta sale de la serie de temperatura media del predio, mes contra mes.':
    'The warming half comes from the site\'s mean temperature series, month against month.',
  'Sin serie de temperatura, la mitad que se calienta se toma del hemisferio sur.':
    'Without a temperature series, the warming half is taken from the southern hemisphere.',
  'Sin serie de temperatura, la mitad que se calienta se toma del hemisferio norte.':
    'Without a temperature series, the warming half is taken from the northern hemisphere.',
  'Falta la temperatura mes a mes: la mitad del año que se calienta se dedujo del hemisferio. Cargá la pestaña Clima y sale del dato.':
    'The month-by-month temperature is missing: the warming half of the year was deduced from the hemisphere. Load the Climate tab and it comes from the data.',
  'Sin latitud ni temperatura no se puede saber qué mitad del año se calienta, y la fila de agua profunda de FAO-56 depende de eso. Se usa la fila somera (1,05), que en la mitad cálida es la más desfavorable.':
    'Without latitude or temperature it cannot be known which half of the year warms up, and the deep-water row of FAO-56 depends on that. The shallow row (1.05) is used, which is the more unfavourable in the warm half.',
  'Vaso de {prof} m sin ubicación: se usa el factor somero {factor}, que es el conservador en la mitad cálida del año.':
    'Basin {prof} m deep with no location: the shallow factor {factor} is used, which is the conservative one in the warm half of the year.',
  'Embalse hondo ({prof} m de profundidad media) en clima templado: FAO-56 no le da un factor constante sino dos. Mientras el agua se calienta evapora {calentando} veces la ETP de referencia, porque la radiación se va en calentar la masa de agua en vez de en evaporar; cuando se enfría devuelve ese calor y evapora {enfriando} veces, más que el pasto. Un promedio anual ({medio}) borra las dos mitades.':
    'Deep storage ({prof} m mean depth) in a temperate climate: FAO-56 does not give it one constant factor but two. While the water warms up it evaporates {calentando} times the reference PET, because the radiation goes into heating the mass of water instead of evaporating it; when it cools it gives that heat back and evaporates {enfriando} times, more than grass. A yearly average ({medio}) wipes out both halves.',
  'El vaso tiene {prof} m de profundidad media, entre los 2 m de la fila somera y los 5 m de la fila profunda de FAO-56: la fuente no cubre ese tramo. Se usa la fila somera, que en la mitad cálida del año es la más desfavorable, y es la mitad en la que una represa se queda sin agua. No se interpola entre las dos filas: nadie midió el medio.':
    'The basin has a mean depth of {prof} m, between the 2 m of the shallow row and the 5 m of the deep row in FAO-56: the source does not cover that stretch. The shallow row is used, which is the more unfavourable in the warm half of the year, and that is the half in which a dam runs out of water. There is no interpolation between the two rows: nobody measured the middle.',
  'Profundidad media de {prof} m: queda en el hueco entre las dos filas de agua libre de FAO-56. Se aplica el factor somero {factor} y se avisa.':
    'Mean depth of {prof} m: it falls in the gap between the two open-water rows of FAO-56. The shallow factor {factor} is applied, with this notice.',
  'Por evaporación conviene {candidato}: pierde el {pierde} % de lo embalsado en el año contra el {pierdeOtro} % de {otro}. Es el mismo volumen concentrado en menos espejo: la evaporación se cobra por metro cuadrado.':
    'On evaporation, {candidato} is the better one: it loses {pierde} % of what it stores in the year against {pierdeOtro} % for {otro}. It is the same volume packed into less water surface: evaporation is charged per square metre.',
  'Por movimiento de tierra conviene {candidato}, con {tierra} m³ de tierra por m³ de agua. No es el mismo candidato que gana por evaporación, y ahí la decisión deja de ser técnica: depende de si en este predio lo escaso es el agua o la plata.':
    'On earthworks, {candidato} is the better one, with {tierra} m³ of earth per m³ of water. It is not the same candidate that wins on evaporation, and there the decision stops being technical: it depends on whether water or money is what is scarce on this site.',
  'Sin ETP mensual no hay evaporación que comparar: cargá la pestaña Clima.':
    'Without monthly PET there is no evaporation to compare: load the Climate tab.',
  'arena arcillosa, grava arcillosa, arcilla arenosa, arena limosa, grava limosa':
    'clayey sand, clayey gravel, sandy clay, silty sand, silty gravel',
  'arcilla limosa, limo arcilloso': 'silty clay, clayey silt',
  'Muy húmedo': 'Very humid',
  'Subhúmedo húmedo': 'Moist sub-humid',
  'Subhúmedo seco': 'Dry sub-humid',
  'la profundidad media del vaso no pasa los 2 m de la fila somera':
    'the mean depth of the basin does not exceed the 2 m of the shallow row',
  'el predio está en el trópico': 'the site is in the tropics',
  'el clima es subhúmedo o más húmedo': 'the climate is sub-humid or wetter',

  // ── La reserva de agua del predio: lo que consume, lo que guarda y cuánto aguanta ───
  'Hacienda · {cabezas} cabeza': 'Livestock · {cabezas} head',
  'Hacienda · {cabezas} cabezas': 'Livestock · {cabezas} head',
  'El agua de la hacienda está saliendo del litraje declarado de cada categoría y no de la tabla por temperatura, porque este proyecto todavía no tiene clima. Entre 4 y 32 °C el consumo de un bovino se multiplica por 2,4: sin clima, el número de verano queda corto.':
    'The livestock water is coming from the declared litres for each category and not from the temperature table, because this project has no climate yet. Between 4 and 32 °C the consumption of cattle multiplies by 2.4: without a climate, the summer number falls short.',
  'Riego · {cultivo}, {ha} ha': 'Irrigation · {cultivo}, {ha} ha',
  'Ya está contada en la hacienda, que sale del rodeo cargado en Producción: lotes por categoría y agua por temperatura, en vez de un litraje fijo por cabeza.':
    'Already counted under livestock, which comes from the herd entered in Production: groups by category and water by temperature, instead of a fixed number of litres per head.',
  'Ya está contada en el riego, que sale de la ETc del cultivo mes a mes en vez de un promedio anual.':
    'Already counted under irrigation, which comes from the crop\'s ETc month by month instead of a yearly average.',
  'Un consumo cargado en Captación describe agua que otra pestaña ya calcula mejor, así que no suma dos veces. Abajo está cuál y por qué.':
    'One consumption entered in Harvesting describes water that another tab already calculates better, so it is not added twice. Which one, and why, is shown below.',
  '{descartados} consumos cargados en Captación describen agua que otra pestaña ya calcula mejor, así que no suman dos veces. Abajo está cuál y por qué.':
    '{descartados} consumptions entered in Harvesting describe water that another tab already calculates better, so they are not added twice. Which one, and why, is shown below.',
  'El día de más demanda pide {pico} L contra los {medio} L del promedio del año. La racha seca se simula con el pico, porque una racha seca no cae en un mes cualquiera: cae en la seca, que es cuando el riego está al máximo y la hacienda toma más. Los picos se suman como si cayeran juntos, que en verano es casi cierto y es el lado correcto para dimensionar una reserva.':
    'The day of highest demand needs {pico} L against the year\'s average of {medio} L. The dry spell is simulated with the peak, because a dry spell does not fall in just any month: it falls in the dry season, when irrigation is at its maximum and livestock drink most. The peaks are added as if they fell together, which in summer is almost certain and is the right side for sizing a reserve.',
  'La traza está dimensionada para {caudal} L/min. Abierta las 24 h mueve {techo} L y el día pico pide {pide}: el cuello no es el agua, es el caño.':
    'The route is sized for {caudal} L/min. Open 24 h it moves {techo} L and the peak day needs {pide}: the bottleneck is not the water, it is the pipe.',
  'Con {caudal} L/min, el caño cubre el día pico en {horas} h de bombeo.':
    'At {caudal} L/min, the pipe covers the peak day in {horas} h of pumping.',
  'Represas · {prof} m de profundidad máxima': 'Dams · {prof} m maximum depth',
  'Hay {cuantas} represa marcada en el plano sin dimensionar. Un marcador no tiene volumen ni espejo, así que no entra acá: pasala por Represas y el volumen aparece solo.':
    'There is {cuantas} dam marked on the plan that has not been sized. A marker has neither volume nor water surface, so it does not count here: run it through Dams and the volume appears by itself.',
  'Hay {cuantas} represas marcadas en el plano sin dimensionar. Un marcador no tiene volumen ni espejo, así que no entran acá: pasalas por Represas y el volumen aparece solo.':
    'There are {cuantas} dams marked on the plan that have not been sized. A marker has neither volume nor water surface, so they do not count here: run them through Dams and the volume appears by itself.',
  'No hay ninguna fuente cargada, así que no hay nada que comparar. La represa que se diseñó en la pestaña Represas no entra sola: se carga acá con su volumen y su espejo, porque un vaso calculado y un vaso construido no son lo mismo.':
    'No source has been entered, so there is nothing to compare. The dam designed in the Dams tab does not come in by itself: it is entered here with its volume and its water surface, because a calculated basin and a built basin are not the same.',
  'Hay una fuente de caudal ({nombres}) cuyo caudal no se midió en la época seca, así que no entra en la cuenta de autonomía: una vertiente que da {caudal} L/min en primavera puede dar cero en febrero, y febrero es cuando se la necesita. Medila dos veces en la seca —con balde y reloj alcanza— y marcala como medida.':
    'There is one flow source ({nombres}) whose flow rate was not measured in the dry season, so it does not enter the autonomy sum: a hillside spring that gives {caudal} L/min in the wet months can give zero in the driest one, and that is when it is needed. Measure it twice in the dry season —a bucket and a watch are enough— and mark it as measured.',
  'Hay {cuantas} fuentes de caudal ({nombres}) cuyo caudal no se midió en la época seca, así que no entran en la cuenta de autonomía: una vertiente que da {caudal} L/min en primavera puede dar cero en febrero, y febrero es cuando se la necesita. Medila dos veces en la seca —con balde y reloj alcanza— y marcala como medida.':
    'There are {cuantas} flow sources ({nombres}) whose flow rate was not measured in the dry season, so they do not enter the autonomy sum: a hillside spring that gives {caudal} L/min in the wet months can give zero in the driest one, and that is when it is needed. Measure it twice in the dry season —a bucket and a watch are enough— and mark it as measured.',
  '{nombres} guarda agua al aire y no tiene cargada la superficie del espejo, así que la evaporación de esa fuente sale cero y la autonomía sale optimista. El espejo es el dato que más mueve esta cuenta.':
    '{nombres} stores water open to the air and has no water surface area entered, so the evaporation from that source comes out as zero and the autonomy comes out optimistic. The water surface is the figure that moves this sum most.',
  '{nombres} guardan agua al aire y no tienen cargada la superficie del espejo, así que la evaporación de esas fuentes sale cero y la autonomía sale optimista. El espejo es el dato que más mueve esta cuenta.':
    '{nombres} store water open to the air and have no water surface area entered, so the evaporation from those sources comes out as zero and the autonomy comes out optimistic. The water surface is the figure that moves this sum most.',
  'Hay represas con volumen muerto en cero. AH-590 pide una lámina permanente que no se puede usar —«the water must be deep enough to meet the intended use requirements and to offset probable seepage and evaporation losses»—, y la pestaña Represas calcula cuánta pide este clima. Sin descontarla, la reserva disponible queda sobrestimada en el fondo del vaso.':
    'There are dams with dead storage at zero. AH-590 asks for a permanent depth that cannot be used —“the water must be deep enough to meet the intended use requirements and to offset probable seepage and evaporation losses”—, and the Dams tab calculates how much this climate calls for. Without taking it off, the available reserve is overestimated at the bottom of the basin.',
  'Las pérdidas solas vacían la reserva dentro de la racha, sin que nadie consuma una gota: la evaporación y la infiltración se la llevan. Acá el problema no es el consumo, es la relación entre el espejo y el volumen: el mismo agua en un vaso más hondo y más chico de boca dura más.':
    'Losses alone empty the reserve within the dry spell, without anyone using a drop: evaporation and infiltration take it. Here the problem is not consumption, it is the ratio between the water surface and the volume: the same water in a deeper basin with a smaller opening lasts longer.',
  'Sin la serie diaria no hay racha seca medida, y el período de diseño no se inventa. Traé los extremos climáticos desde Clima y la autonomía se compara contra la racha de este predio.':
    'Without the daily series there is no measured dry spell, and the design period is not made up. Bring in the climate extremes from Climate and the autonomy is compared against this site\'s dry spell.',
  'Los cuatro trimestres salen de la pestaña Captación, que es la que tiene las superficies y los consumos. Sin eso, acá sólo está la reserva y no el ingreso de lluvia.':
    'The four quarters come from the Harvesting tab, which is the one with the surfaces and the consumption. Without that, only the reserve is here and not the rainfall inflow.',
  'Se usa la ETP de {mes}, que es el mes de mayor demanda atmosférica ({mm} mm/día de referencia). No se usa el mes de balance más negativo porque en una racha seca no llueve: el término de lluvia no participa y sólo queda cuánto tira la atmósfera.':
    'The PET of {mes} is used, the month of highest atmospheric demand ({mm} mm/day reference). The month with the most negative balance is not used because in a dry spell it does not rain: the rainfall term plays no part and only how hard the atmosphere pulls remains.',
  'Año típico': 'Typical year',
  'La mediana de la racha seca más larga de cada año de la serie: la mitad de los años trae una peor.':
    'The median of the longest dry spell of each year in the series: half the years bring a worse one.',
  'Año seco': 'Dry year',
  'El percentil 90 de las rachas anuales: uno de cada diez años trae una más larga. Es el criterio que la app usa en el resto de los diseños.':
    'The 90th percentile of the yearly dry spells: one year in ten brings a longer one. It is the criterion the app uses in its other designs.',
  'El peor de la serie': 'The worst in the series',
  'La racha más larga que se midió. No tiene período de retorno asignado: es un dato, no un cuantil.':
    'The longest dry spell measured. It has no return period assigned: it is a data point, not a quantile.',
  'USDA NRCS, Agriculture Handbook 590 «Ponds — Planning, Design, Construction» (1997): el criterio de la lámina permanente y la figura 12 de profundidad mínima recomendada.':
    'USDA NRCS, Agriculture Handbook 590 “Ponds — Planning, Design, Construction” (1997): the permanent depth criterion and figure 12, recommended minimum depth.',
  'FAO Irrigation and Drainage Paper 56 «Crop evapotranspiration» (1998), cuadro 12: el coeficiente del espejo de agua libre sobre la ETP de referencia.':
    'FAO Irrigation and Drainage Paper 56 “Crop evapotranspiration” (1998), table 12: the open water surface coefficient on reference PET.',
  'La racha seca sale de la serie diaria del propio predio (días con menos de 1 mm). No hay norma leída que publique cuántos días de reserva tiene que tener un predio: el período de diseño es el que midió el clima del lugar.':
    'The dry spell comes from the site\'s own daily series (days with less than 1 mm). No standard we have read publishes how many days of reserve a site should have: the design period is the one the local climate measured.',
  'Producción · hacienda': 'Production · livestock',

  // ── La red de servicios: cuánta agua pide y con qué presión llega ───────────
  'Una sola vivienda: no hay conjunto. La simultaneidad que corresponde acá es la de los artefactos.':
    'A single dwelling: there is no group. The simultaneity that applies here is that of the fixtures.',
  'Con {cuantas} viviendas la fórmula sola da {crudo}, por debajo del piso publicado de {piso}: se usa el piso. Sin él el caño saldría dimensionado para un {menos} % menos de caudal.':
    'With {cuantas} dwellings the formula alone gives {crudo}, below the published floor of {piso}: the floor is used. Without it the pipe would be sized for {menos} % less flow.',
  'La fuente da este coeficiente por aplicable en un edificio cuando las viviendas pasan de {umbral}, y acá son {cuantas}. En una red —un loteo, cabañas— dice que es donde más sirve, así que acequia lo aplica, pero con este tamaño de conjunto estás en el borde de lo que la fuente discute: si la red es corta y las casas se usan a la misma hora, conviene no descontar nada.':
    'The source gives this coefficient as applicable in a building when there are more than {umbral} dwellings, and here there are {cuantas}. In a network —a housing plot, cabins— it says that is where it is most useful, so acequia applies it, but with a group this size you are at the edge of what the source discusses: if the network is short and the houses are used at the same hour, it is better to reduce nothing.',
  '{cuantas} viviendas iguales en la misma red valen {equivalen} viviendas a la hora de dimensionar el caño: el coeficiente es {kv} (el piso publicado, porque la fórmula se le va por abajo). Se aplica ENCIMA de la simultaneidad de los artefactos de cada vivienda, no en su lugar.':
    '{cuantas} identical dwellings on the same network count as {equivalen} dwellings when sizing the pipe: the coefficient is {kv} (the published floor, because the formula goes below it). It is applied ON TOP OF the simultaneity of the fixtures in each dwelling, not instead of it.',
  '{cuantas} viviendas iguales en la misma red valen {equivalen} viviendas a la hora de dimensionar el caño: el coeficiente es {kv}. Se aplica ENCIMA de la simultaneidad de los artefactos de cada vivienda, no en su lugar.':
    '{cuantas} identical dwellings on the same network count as {equivalen} dwellings when sizing the pipe: the coefficient is {kv}. It is applied ON TOP OF the simultaneity of the fixtures in each dwelling, not instead of it.',
  'Con {cuantos} artefactos intermitentes en el mismo tramo, el coeficiente de simultaneidad de la norma daría menos de {piso} y acá se usa ese piso, que es de acequia y no está publicado. Es una instalación grande para este método: a esa escala corresponde Hunter, que es el que manda el caudal de diseño igual.':
    'With {cuantos} intermittent fixtures on the same stretch, the standard\'s simultaneity coefficient would give less than {piso}, and here that floor is used, which is acequia\'s and is not published. It is a large installation for this method: at that scale Hunter applies, and Hunter governs the design flow anyway.',
  'Agregá artefactos para que la app calcule el caudal.':
    'Add fixtures so that the app calculates the flow rate.',
  'De los {total} artefactos, {cuantos} son de uso intermitente (se les aplica simultaneidad) y el resto es consumo continuo, que se suma entero.':
    'Of the {total} fixtures, {cuantos} are in intermittent use (simultaneity is applied to them) and the rest are continuous consumption, added in full.',
  'Todo el consumo es continuo (riego, llenado): no hay simultaneidad que descontar, se suma completo.':
    'All the consumption is continuous (irrigation, filling): there is no simultaneity to take off, it is added in full.',
  'Con {cuantos} artefactos la chance de que se abran todos juntos es baja: el caño se dimensiona por el caudal probable, no por la suma.':
    'With {cuantos} fixtures the chance of all of them opening together is low: the pipe is sized for the probable flow, not for the sum.',
  'Hay más de un tipo de vivienda. La fuente aplica el coeficiente a un conjunto de viviendas IGUALES y no dice cómo combinar tipos distintos, así que acequia suma los aportes de cada grupo, que es el lado conservador: dos grupos de 8 y 2 piden más caño que un solo grupo de 10.':
    'There is more than one type of dwelling. The source applies the coefficient to a group of IDENTICAL dwellings and does not say how to combine different types, so acequia adds up the contribution of each group, which is the conservative side: two groups of 8 and 2 need more pipe than a single group of 10.',
  'Cargá los artefactos de una vivienda y cuántas iguales alimenta la red.':
    'Enter the fixtures of one dwelling and how many identical ones the network feeds.',
  'Con una sola vivienda no hay nada que descontar entre casas: el caudal es el de sus artefactos.':
    'With a single dwelling there is nothing to take off between houses: the flow rate is that of its fixtures.',
  '{cuantas} viviendas en la red piden {piden} L/s, un {ahorro} % menos que dimensionar {cuantas} veces una vivienda ({sin} L/s). No es un ahorro inventado: es que las casas no tienen el pico a la misma hora, el mismo argumento que ya se usa adentro de cada una.':
    '{cuantas} dwellings on the network need {piden} L/s, {ahorro} % less than sizing {cuantas} times one dwelling ({sin} L/s). It is not a made-up saving: the houses do not peak at the same hour, the same argument already used inside each one.',

  // ── El mapa de erosión: qué hizo la cobertura ───────────────────────────────
  'Sin cobertura cargada: el mapa usa sólo relieve y flujo. Cargá Cobertura para que entre el factor C de la USLE.':
    'No land cover loaded: the map uses only terrain and flow. Load Land cover to bring in the USLE C factor.',
  'Factor C {c}: cobertura densa. El suelo está protegido, así que hace falta bastante más pendiente para llegar a riesgo alto.':
    'C factor {c}: dense cover. The soil is protected, so it takes a good deal more slope to reach high risk.',
  'Factor C {c}: cobertura mejor que un pastizal medio. Los umbrales de riesgo suben un poco.':
    'C factor {c}: better cover than an average grassland. The risk thresholds rise a little.',
  'Factor C {c}: cobertura equivalente a un pastizal medio. Umbrales sin corrección.':
    'C factor {c}: cover equivalent to an average grassland. Thresholds without correction.',
  'Factor C {c}: cobertura pobre (cultivo o suelo ralo). El mismo relieve erosiona más que bajo pastura.':
    'C factor {c}: poor cover (crop or sparse soil). The same terrain erodes more than under pasture.',
  'Factor C {c}: suelo mayormente desnudo. Es la condición de máxima erosión — los umbrales bajan a la mitad.':
    'C factor {c}: mostly bare soil. This is the condition of maximum erosion — the thresholds drop by half.',

  // ── La línea de agua a presión ──────────────────────────────────────────────
  'Velocidad alta ({vel} m/s > {tope} m/s): riesgo de golpe de ariete y erosión. Subí el diámetro.':
    'High velocity ({vel} m/s > {tope} m/s): risk of water hammer and erosion. Increase the diameter.',
  'Velocidad baja ({vel} m/s < 0,5 m/s): riesgo de sedimentación. Podés bajar el diámetro.':
    'Low velocity ({vel} m/s < 0.5 m/s): risk of sedimentation. You can reduce the diameter.',
  'Presión insuficiente: {mca} m.c.a. en la progresiva {progresiva} m (requerido {pide} m.c.a.). Falta carga o sobra pérdida.':
    'Not enough pressure: {mca} m head at chainage {progresiva} m ({pide} m head required). There is too little head or too much loss.',
  'Presión negativa: por gravedad no llega el agua. Necesitás bombeo o mayor diámetro.':
    'Negative pressure: the water does not get there by gravity. You need pumping or a larger diameter.',
  'Presión estática {mca} m.c.a.: supera PN16. Considerá rompecarga o caño de mayor clase.':
    'Static pressure {mca} m head: exceeds PN16. Consider a break-pressure tank or a higher-class pipe.',

  // ── Suelo expansivo ─────────────────────────────────────────────────────────
  'La actividad sale de la CEC y la arcilla de SoilGrids, que son dos valores modelados: la variabilidad entre laboratorios de la CEC a pH 7 ya es del 18 % (13 a 25 %) y se propaga entera al cociente, así que un valor pegado al umbral no decide nada. Y a 1 km la celda promedia, así que un vertisol chico en un paisaje de otra cosa queda diluido: esto subestima antes que sobreestimar.':
    'The activity comes from SoilGrids\' CEC and clay, which are two modelled values: the variability between laboratories of CEC at pH 7 is already 18 % (13 to 25 %) and carries over in full to the ratio, so a value right at the threshold decides nothing. And at 1 km the cell averages, so a small Vertisol in a landscape of something else is diluted: this underestimates rather than overestimates.',
  'Se confirma en una calicata, no en un mapa: grietas de contracción de 0,5 cm o más que abren y cierran con el agua, agregados en cuña inclinados entre 10° y 60°, y caras de deslizamiento lustrosas (slickensides). Si el suelo está húmedo puede no verse nada hasta que seque.':
    'It is confirmed in a test pit, not on a map: shrinkage cracks of 0.5 cm or more that open and close with the water, wedge-shaped aggregates tilted between 10° and 60°, and polished slip faces (slickensides). If the soil is moist nothing may be visible until it dries.',
  'Toca el coeficiente de escorrentía ANUAL, que es el que alimenta el rendimiento de la represa, y lo toca para arriba. En las microcuencas del ICRISAT en Patancheru, con escurrimiento medido de 8 a 12 años, un vertisol con cultivo escurrió 7 a 11 % de la lluvia en años normales y 17 % en barbecho, mientras el alfisol arenoso de al lado —con conductividad MÁS alta— escurrió 16 a 17 %: la arcilla escurrió la mitad que la arena, porque se agrieta al principio de la temporada y guarda mucha agua. La tabla de la app, por grupo hidrológico, daría 32 % para ese mismo vertisol con cultivo. Para la tormenta de diseño, en cambio, el grupo D es razonable: cuando el perfil está húmedo las grietas están cerradas, y ahí la infiltración medida cae a 0,21 mm/h contra 76 mm/h en la primera media hora, un factor 360.':
    'It affects the ANNUAL runoff coefficient, the one that feeds the dam\'s yield, and it pushes it upwards. In ICRISAT\'s micro-catchments at Patancheru, with runoff measured for 8 to 12 years, a cropped Vertisol shed 7 to 11 % of the rainfall in normal years and 17 % under fallow, while the sandy Alfisol next to it —with HIGHER conductivity— shed 16 to 17 %: the clay shed half as much as the sand, because it cracks at the start of the season and holds a lot of water. The app\'s table, by hydrologic soil group, would give 32 % for that same cropped Vertisol. For the design storm, on the other hand, group D is reasonable: when the profile is moist the cracks are closed, and there the measured infiltration drops to 0.21 mm/h against 76 mm/h in the first half hour, a factor of 360.',
  'El perfil no llega al tramo de {desde} a {hasta} cm, así que no hay cociente que calcular.':
    'The profile does not reach the {desde} to {hasta} cm stretch, so there is no ratio to calculate.',
  'Arcilla de {arcilla} % entre {desde} y {hasta} cm.':
    '{arcilla} % clay between {desde} and {hasta} cm.',
  'Arcilla de {arcilla} % entre {desde} y {hasta} cm, actividad de arcilla {actividad} cmol(c)/kg.':
    '{arcilla} % clay between {desde} and {hasta} cm, clay activity {actividad} cmol(c)/kg.',
  'Suelo expansivo: el relevamiento de campo lo clasifica como Vertisol. Se agrieta al secarse y se cierra al mojarse, así que no tiene una infiltración, tiene dos. Lo que la app calcula de escurrimiento anual está sobreestimado, y lo que se funde o se cimienta encima se mueve con la humedad.':
    'Expansive soil: the field survey classifies it as a Vertisol. It cracks as it dries and closes as it wets, so it does not have one infiltration rate, it has two. The annual runoff the app calculates is overestimated, and whatever is founded on it moves with the moisture.',
  'SSURGO clasifica el componente dominante como Vertisol, con extensibilidad lineal medida de hasta {lep} %.':
    'SSURGO classifies the dominant component as a Vertisol, with a measured linear extensibility of up to {lep} %.',
  'SSURGO clasifica el componente dominante como Vertisol.':
    'SSURGO classifies the dominant component as a Vertisol.',
  'Suelo expansivo: la extensibilidad lineal medida alcanza el valor que WRB le pide a un horizonte vértico. Se agrieta al secarse y se cierra al mojarse, así que no tiene una infiltración, tiene dos, y lo que la app calcula de escurrimiento anual está sobreestimado.':
    'Expansive soil: the measured linear extensibility reaches the value WRB asks of a vertic horizon. It cracks as it dries and closes as it wets, so it does not have one infiltration rate, it has two, and the annual runoff the app calculates is overestimated.',
  'Extensibilidad lineal de {lep} % medida por SSURGO en {capa}, contra el {umbral} % que equivale al COLE ≥ 0,06 del horizonte vértico de WRB, y {arcilla} % de arcilla en ese mismo horizonte (WRB pide ≥ {pide} %).':
    'Linear extensibility of {lep} % measured by SSURGO at {capa}, against the {umbral} % equivalent to the COLE ≥ 0.06 of the WRB vertic horizon, and {arcilla} % clay in that same horizon (WRB asks for ≥ {pide} %).',
  'Puede ser un suelo expansivo, y conviene saberlo antes de dimensionar una represa o cimentar. Tiene la arcilla que pide WRB y esa arcilla es de alta actividad, o sea 2:1. Lo que el dato no puede separar es la esmectita, que se hincha, de la ilita y la vermiculita, que tienen CEC alta y no.':
    'It may be an expansive soil, and it is worth knowing before sizing a dam or laying foundations. It has the clay WRB asks for and that clay is of high activity, that is, 2:1. What the data cannot separate is smectite, which swells, from illite and vermiculite, which have a high CEC and do not.',
  'Arcilla de {arcilla} % entre {desde} y {hasta} cm (WRB pide ≥ {pide} % para el horizonte vértico) y actividad de {actividad} cmol(c)/kg de arcilla, con CEC de {cec} cmol(c)/kg de suelo (WRB llama baja actividad a < {baja}).':
    '{arcilla} % clay between {desde} and {hasta} cm (WRB asks for ≥ {pide} % for the vertic horizon) and an activity of {actividad} cmol(c)/kg of clay, with a CEC of {cec} cmol(c)/kg of soil (WRB calls < {baja} low activity).',

  // ── Turba y suelo orgánico ──────────────────────────────────────────────────
  'El dato es de SoilGrids agregado a 1 km, que promedia dentro de la celda: una turbera chica o el borde de una grande quedan diluidos y no llegan al umbral. Esta lectura subestima, nunca sobreestima.':
    'The figure is from SoilGrids aggregated to 1 km, which averages within the cell: a small peatland or the edge of a large one is diluted and does not reach the threshold. This reading underestimates, never overestimates.',
  'No drenar. Este perfil cumple el criterio de Histosol de WRB: es turba. Drenarla para cultivar la hunde unos 142 cm en los primeros cinco años y después alrededor de {cm} cm por año, y más del 90 % de ese hundimiento es oxidación y no compactación: el suelo no se asienta, se va. El diseño que funciona mantiene el nivel del agua alto y cultiva sobre camellones, nunca bajando la napa.':
    'Do not drain. This profile meets the WRB Histosol criterion: it is peat. Draining it for cropping sinks it some 142 cm in the first five years and then about {cm} cm a year, and more than 90 % of that subsidence is oxidation and not compaction: the soil does not settle, it goes. The design that works keeps the water level high and crops on raised beds, never lowering the water table.',
  '{cm} cm de material orgánico en el primer metro, con hasta {pct} % de carbono orgánico. El umbral de WRB es 20 % en 40 cm.':
    '{cm} cm of organic material in the first metre, with up to {pct} % organic carbon. The WRB threshold is 20 % over 40 cm.',
  'Tratar como suelo orgánico: hay un horizonte hístico de WRB en superficie. No llega a Histosol por espesor, pero ese carbono se oxida igual si se drena o se labra, y con él baja la cota. Conviene cobertura permanente y no bajar la napa.':
    'Treat as organic soil: there is a WRB histic horizon at the surface. It does not reach Histosol by thickness, but that carbon oxidises just the same if it is drained or tilled, and the ground level drops with it. Keep permanent cover and do not lower the water table.',
  '{cm} cm contiguos de material orgánico desde la superficie, con hasta {pct} % de carbono orgánico.':
    '{cm} contiguous cm of organic material from the surface, with up to {pct} % organic carbon.',
  'Tratar como suelo orgánico. No alcanza el 20 % de carbono que pide WRB pero sí el 12 % de la taxonomía del USDA, y al drenarlo se comporta igual en grado menor: se oxida y pierde cota. Conviene cobertura permanente y no bajar la napa. Si el predio está en una turbera conocida, el valor real puede ser mayor que el que mide la celda.':
    'Treat as organic soil. It does not reach the 20 % carbon WRB asks for but it does reach the 12 % of the USDA taxonomy, and when drained it behaves the same to a lesser degree: it oxidises and loses level. Keep permanent cover and do not lower the water table. If the site is in a known peatland, the true value may be higher than the one the cell measures.',
  '{cm} cm de material orgánico del USDA en el primer metro, con hasta {pct} % de carbono orgánico; no alcanza el 20 % de WRB.':
    '{cm} cm of USDA organic material in the first metre, with up to {pct} % organic carbon; it does not reach WRB\'s 20 %.',

  // ── Por qué este suelo es así: lo medido y quién manda ──────────────────────
  'pH {ph} en los primeros 5 cm.': 'pH {ph} in the top 5 cm.',
  'pH {ph}, fuera del rango físico de un suelo.': 'pH {ph}, outside the physical range of a soil.',
  'El clima lava y aun así el suelo no está ácido: alguien le repone bases. Los candidatos son un material parental calcáreo o basáltico, una ceniza volcánica reciente, un aporte de ladera arriba, una napa con bicarbonatos, o un encalado previo. En todos los casos es una buena noticia con fecha de vencimiento: el lavado sigue corriendo.':
    'The climate leaches and yet the soil is not acid: something is replacing its bases. The candidates are a calcareous or basaltic parent material, a recent volcanic ash, material brought in from upslope, groundwater with bicarbonates, or earlier liming. In every case it is good news with an expiry date: leaching is still running.',
  'Más ácido de lo que pide el balance. Suele significar un material parental pobre en bases desde el arranque —arenas cuarzosas, granitos ácidos, areniscas— o una superficie muy vieja que ya se lavó en otro clima. También lo produce décadas de fertilización nitrogenada o de extracción sin reposición.':
    'More acid than the balance calls for. It usually means a parent material poor in bases from the start —quartz sands, acid granites, sandstones— or a very old surface already leached under another climate. Decades of nitrogen fertilising, or of extraction without replacement, also produce it.',
  'Más alcalino de lo que pide el balance. Mirá si hay carbonato en el material parental, si el predio está en una posición baja donde se evapora agua de napa —ahí aparecen los parches sódicos— o si hubo riego con agua dura.':
    'More alkaline than the balance calls for. Check whether there is carbonate in the parent material, whether the site is in a low position where groundwater evaporates —that is where sodic patches appear— or whether it was irrigated with hard water.',
  'El balance no da para lavar y el suelo está ácido igual. Eso pasa sobre materiales que nunca tuvieron bases —arenas cuarzosas, granitos— o en superficies que se formaron bajo un clima más húmedo que el de hoy y conservan el suelo de entonces. Un suelo así es una pista de que el clima del lugar cambió.':
    'The balance is not enough to leach and the soil is acid anyway. That happens on materials that never had bases —quartz sands, granites— or on surfaces that formed under a wetter climate than today\'s and keep the soil of that time. A soil like this is a clue that the local climate has changed.',
  '{pct} % de arcilla en los primeros 5 cm.': '{pct} % clay in the top 5 cm.',
  'Menos arcilla de la que este clima fabricaría. Puede ser una superficie joven —un aluvión, una ceniza reciente, una duna— que no tuvo tiempo, o una posición en ladera donde la erosión saca material tan rápido como el clima lo transforma. También lo da un material parental cuarzoso, que no tiene con qué hacer arcilla.':
    'Less clay than this climate would make. It may be a young surface —alluvium, recent ash, a dune— that has not had time, or a hillside position where erosion removes material as fast as the climate transforms it. A quartz-rich parent material, which has nothing to make clay from, also gives this.',
  '{pct} % de arcilla es mucho para un clima que casi no la fabrica, así que la arcilla no la hizo el clima. Las dos explicaciones habituales son un material parental rico en bases que da esmectita —el caso de los vertisoles, con grietas en la seca y suelo intransitable en la lluvia— o una posición baja donde la arcilla llegó lavada de más arriba. Las dos cambian el manejo: en ninguna se labra en húmedo.':
    '{pct} % clay is a lot for a climate that hardly makes any, so the climate did not make the clay. The two usual explanations are a base-rich parent material that gives smectite —the case of Vertisols, with cracks in the dry season and impassable ground in the rains— or a low position where the clay arrived washed down from above. Both change the management: in neither do you till when wet.',

  // ── Los artefactos que cuelgan de la red ────────────────────────────────────
  'Canilla de cocina': 'Kitchen tap',
  'Lavatorio / lavamanos': 'Washbasin',
  'Bidet': 'Bidet',
  'Inodoro con depósito': 'Toilet with cistern',
  'Inodoro con válvula de descarga': 'Toilet with flush valve',
  'Ducha': 'Shower',
  'Bañera': 'Bath',
  'Pileta de lavar (lavadero)': 'Laundry sink',
  'Lavarropas': 'Washing machine',
  'Lavavajillas': 'Dishwasher',
  'Canilla de servicio (manguera)': 'Utility tap (hose)',
  'Reposición de pileta': 'Swimming pool top-up',
  'Bebedero automático a flotante': 'Automatic float trough',
  'Llenado de tanque australiano': 'Filling of round livestock tank',
  'Lavado de sala de ordeñe': 'Milking parlour washdown',
  'Manguera de lavado 1 pulgada': '1-inch washdown hose',
  'Toma de incendio': 'Fire hydrant',
  'Gotero autocompensado 2 L/h': 'Pressure-compensating dripper 2 L/h',
  'Gotero autocompensado 4 L/h': 'Pressure-compensating dripper 4 L/h',
  'Gotero autocompensado 8 L/h': 'Pressure-compensating dripper 8 L/h',
  'Cinta de goteo, cada 100 m': 'Drip tape, per 100 m',
  'Manguera exudante, cada 100 m': 'Soaker hose, per 100 m',
  'Microaspersor 40 L/h': 'Micro-sprinkler 40 L/h',
  'Microaspersor 70 L/h': 'Micro-sprinkler 70 L/h',
  'Nebulizador de invernadero 7 L/h': 'Greenhouse mister 7 L/h',
  'Aspersor sectorial 500 L/h': 'Part-circle sprinkler 500 L/h',
  'Aspersor de impacto 1500 L/h': 'Impact sprinkler 1500 L/h',
  'Cañón de riego 10 m³/h': 'Irrigation gun 10 m³/h',
  'Hidrante de riego 2 pulgadas': '2-inch irrigation hydrant',
  'Carga de pulverizadora': 'Sprayer filling',
  'Vázquez Arenas, G., «Instalaciones I», tema 1, 3ª parte (UPCT OpenCourseWare), «Coeficiente de simultaneidad en viviendas de igual tipo»; contrastada con el material de formación del Govern de les Illes Balears':
    'Vázquez Arenas, G., “Instalaciones I”, unit 1, part 3 (UPCT OpenCourseWare), “Coeficiente de simultaneidad en viviendas de igual tipo”; checked against the training material of the Govern de les Illes Balears',

  // ── Por qué este suelo es así: el lavado y la arcilla ───────────────────────
  'Todos los años sobra agua: llueve más de lo que el sol y el aire pueden evaporar, así que el excedente atraviesa el perfil y sale por abajo. No sale limpio: se lleva disueltos el calcio, el magnesio y el potasio del complejo de cambio, y en su lugar quedan hidrógeno y aluminio. Eso es acidificar un suelo, y es un proceso que no se detiene mientras siga sobrando agua.':
    'Every year there is water to spare: it rains more than the sun and the air can evaporate, so the surplus passes through the profile and leaves at the bottom. It does not leave clean: it carries off, dissolved, the calcium, magnesium and potassium of the exchange complex, and hydrogen and aluminium are left in their place. That is what acidifying a soil means, and it is a process that does not stop as long as there is water to spare.',
  'El agua que llueve y la que el ambiente puede evaporar están casi empatadas. En los meses húmedos el perfil se lava y en los secos el agua vuelve a subir por capilaridad trayendo bases de abajo. Ninguno de los dos procesos gana del todo, y el resultado suele ser el rango más cómodo para cultivar: no es casualidad que los suelos agrícolas más buscados del mundo estén en esta franja.':
    'The water that rains and the water the surroundings can evaporate are almost tied. In the wet months the profile is leached and in the dry ones water climbs back by capillary rise, bringing bases from below. Neither process wins outright, and the result is usually the most comfortable range for growing crops: it is no accident that the most sought-after farming soils in the world lie in this band.',
  'La ETP le gana a la lluvia: casi nunca sobra agua para atravesar el perfil. El movimiento neto del agua es hacia arriba, no hacia abajo, y lo que el agua trae disuelto queda donde se evapora. Por eso las bases no se van: se concentran, y el carbonato de calcio precipita formando una capa endurecida —tosca, caliche— a la profundidad a la que llega el frente de humedecimiento.':
    'PET beats rainfall: there is hardly ever spare water to pass through the profile. The net movement of water is upwards, not downwards, and what the water carries dissolved stays where it evaporates. That is why the bases do not leave: they concentrate, and calcium carbonate precipitates into a hardened layer —calcrete, caliche— at the depth the wetting front reaches.',
  'Agua en exceso y calor todo el año: la hidrólisis de los silicatos corre sin parar. Los minerales primarios se deshacen, la sílice y las bases se van con el agua y queda un residuo de caolinita y óxidos de hierro y aluminio. El suelo termina con mucha arcilla, y ahí viene la trampa: *es arcilla de baja actividad*. Un suelo tropical con 60 % de arcilla puede retener menos nutrientes que uno templado con 25 %, porque la caolinita tiene una fracción de la capacidad de intercambio que tiene una esmectita. Mucha arcilla no es mucha fertilidad; el color rojo tampoco.':
    'Excess water and heat all year: the hydrolysis of silicates runs without a break. The primary minerals fall apart, silica and bases leave with the water, and a residue of kaolinite and iron and aluminium oxides is left. The soil ends up with a lot of clay, and here comes the trap: *it is low-activity clay*. A tropical soil with 60 % clay may hold fewer nutrients than a temperate one with 25 %, because kaolinite has a fraction of the exchange capacity of a smectite. A lot of clay is not a lot of fertility; nor is the red colour.',
  'Hay agua y hay calor suficiente para que la hidrólisis fabrique arcilla, pero no para llevarla al extremo: se forman arcillas de actividad media y alta, las que sí retienen nutrientes. Y como sobra agua en parte del año, esa arcilla además viaja: se lava de la capa superficial y se deposita más abajo, formando un horizonte de acumulación más pesado que el resto del perfil.':
    'There is enough water and enough heat for hydrolysis to make clay, but not to take it to the extreme: medium- and high-activity clays form, the ones that do hold nutrients. And since there is water to spare for part of the year, that clay also travels: it is washed out of the surface layer and settles lower down, forming an accumulation horizon heavier than the rest of the profile.',
  'Sin agua suficiente —o sin calor— la hidrólisis casi no corre. Los minerales primarios llegan enteros: cuarzo, feldespatos, micas. La fracción fina que hay no la fabricó el clima, la heredó el suelo del material sobre el que está, y la que se fabrica se queda arriba porque no hay agua que la arrastre. En estos climas la textura la decide el material parental, no el clima.':
    'Without enough water —or without heat— hydrolysis hardly runs. The primary minerals arrive whole: quartz, feldspars, micas. The climate did not make the fine fraction there is, the soil inherited it from the material it lies on, and what is made stays at the top because there is no water to carry it down. In these climates texture is decided by the parent material, not by the climate.',
  'El agua no alcanza a lavar': 'There is not enough water to leach',
  'El agua lava el perfil': 'Water leaches the profile',
  'Un suelo ácido, por debajo de 6,0, y más ácido cuanto más viejo sea el paisaje.':
    'An acid soil, below 6.0, and more acid the older the landscape.',
  'Un pH cerca del neutro, entre 5,8 y 7,6.': 'A pH close to neutral, between 5.8 and 7.6.',
  'Un pH neutro a alcalino, 7,0 o más, y carbonato en algún lugar del perfil.':
    'A neutral to alkaline pH, 7.0 or more, and carbonate somewhere in the profile.',
  'El clima fabrica arcilla, el material parental la aporta':
    'The climate makes clay, the parent material supplies it',
  'Bastante arcilla, 30 % o más, de baja actividad.':
    'Plenty of clay, 30 % or more, of low activity.',
  'Poca arcilla de origen climático: lo que haya viene del material parental.':
    'Little clay of climatic origin: whatever there is comes from the parent material.',
  'Arcilla intermedia y de actividad media a alta, la que sí retiene nutrientes.':
    'Intermediate clay of medium to high activity, the kind that does hold nutrients.',

  // ── La vida del suelo ───────────────────────────────────────────────────────
  'La humedad manda tanto como la temperatura, y no de forma lineal: la actividad microbiana aerobia es máxima cerca del 60 % del espacio poroso ocupado por agua (Linn & Doran 1984). Más seco que eso, las películas de agua se cortan y los microorganismos no llegan a su comida; más húmedo, el problema es el oxígeno, que difunde en agua unas diez mil veces más lento que en aire. Un suelo saturado no descompone: acumula. Así se forma la turba.':
    'Moisture matters as much as temperature, and not in a straight line: aerobic microbial activity peaks near 60 % of the pore space filled with water (Linn & Doran 1984). Drier than that, the water films break and the microorganisms cannot reach their food; wetter, the problem is oxygen, which diffuses in water some ten thousand times more slowly than in air. A saturated soil does not decompose: it accumulates. That is how peat forms.',
  'Con esta temperatura media la descomposición es el cuello de botella: la planta produce más de lo que la biología alcanza a consumir, y la diferencia se queda en el suelo. Por eso los suelos fríos suelen ser los más ricos en materia orgánica del planeta aunque produzcan poca biomasa.':
    'At this mean temperature decomposition is the bottleneck: the plants produce more than the biology manages to consume, and the difference stays in the soil. That is why cold soils tend to be the richest in organic matter on the planet even though they produce little biomass.',
  'El carbono acá se acumula solo; lo que cuesta es liberar nutrientes. La mineralización es el límite, no la materia orgánica: compost maduro antes que material fresco, y cuidado con roturar, que despierta de golpe décadas de acumulación.':
    'Carbon builds up by itself here; what is hard is releasing nutrients. Mineralisation is the limit, not organic matter: mature compost rather than fresh material, and care with breaking new ground, which suddenly wakes up decades of accumulation.',
  'Acá la biología no es el límite de nada: con esta temperatura media, la materia orgánica que llega al suelo se mineraliza en meses. De ahí la paradoja de los suelos tropicales: el bosque encima es exuberante y el suelo debajo es pobre, porque la fertilidad no está guardada en el suelo sino circulando en la biomasa viva y en la hojarasca. Cortar ese ciclo lo vacía en dos o tres campañas.':
    'Here biology limits nothing: at this mean temperature, the organic matter that reaches the soil is mineralised in months. Hence the paradox of tropical soils: the forest above is lush and the soil below is poor, because the fertility is not stored in the soil but circulating in the living biomass and the leaf litter. Breaking that cycle empties it in two or three seasons.',
  'La materia orgánica es un flujo, no un stock: hay que reponerla todo el año, no una vez. El suelo desnudo es el peor enemigo —cobertura permanente, sombra, estratos— y la labranza acelera una pérdida que ya era rápida.':
    'Organic matter is a flow, not a stock: it has to be replaced all year, not once. Bare soil is the worst enemy —permanent cover, shade, layers— and tillage speeds up a loss that was already fast.',
  'La temperatura media deja la descomposición a medio camino: corre fuerte en la estación cálida y frena en la fría. Ese freno anual es la razón por la que los suelos de pastizal templado son los más profundos y negros del mundo: reciben raíz nueva todos los años y tienen unos meses en los que casi nada se descompone.':
    'The mean temperature leaves decomposition halfway: it runs hard in the warm season and slows in the cold one. That yearly brake is why temperate grassland soils are the deepest and blackest in the world: they receive new roots every year and have some months in which almost nothing decomposes.',
  'La temperatura media mantiene la biología trabajando casi todo el año, con un balance apretado entre lo que entra y lo que se mineraliza. El suelo responde rápido a lo que se le hace, para bien y para mal.':
    'The mean temperature keeps the biology working almost all year, with a tight balance between what comes in and what is mineralised. The soil responds quickly to what is done to it, for better and for worse.',
  'Y como el agua es el factor escaso, la actividad no es constante sino a golpes: cada lluvia sobre suelo seco dispara una descarga de CO₂ y de nitrógeno mineral muy por encima del ritmo normal, el efecto Birch (Birch 1958). En la práctica, el nitrógeno aparece cuando llueve, no cuando el almanaque dice.':
    'And since water is the scarce factor, activity is not constant but comes in bursts: each rain on dry soil sets off a pulse of CO₂ and mineral nitrogen far above the normal rate, the Birch effect (Birch 1958). In practice, nitrogen appears when it rains, not when the calendar says.',
  'La materia orgánica se conserva porque falta agua, no porque sobre biología: si se riega sin reponer carbono, la mineralización se acelera y el suelo se descapitaliza rápido. Riego y aporte orgánico van juntos o no van.':
    'Organic matter is preserved because water is short, not because biology is lacking: if you irrigate without replacing carbon, mineralisation speeds up and the soil quickly loses its capital. Irrigation and organic input go together or not at all.',
  'Es el régimen más manejable de los cuatro: las coberturas y las raíces vivas aumentan el carbono en pocos años y se sostiene, porque el invierno hace de freno. Aprovechalo.':
    'It is the most manageable regime of the four: cover crops and living roots increase carbon in a few years and it holds, because winter acts as a brake. Make use of it.',

  // ── La huella de la vegetación ──────────────────────────────────────────────
  'El carbono está concentrado arriba, como en un suelo construido por hojarasca: la entrada viene de la superficie hacia abajo. Es la firma de un suelo de bosque o de monte. Tiene una consecuencia práctica inmediata: casi todo el capital está en los primeros veinte centímetros, que son los que se pierden primero si se descubre el suelo o se remueve.':
    'The carbon is concentrated at the top, as in a soil built by leaf litter: the input comes from the surface downwards. It is the signature of a forest or woodland soil. It has an immediate practical consequence: almost all the capital is in the top twenty centimetres, the first to be lost if the soil is uncovered or turned over.',
  'El carbono está repartido en profundidad, no amontonado arriba. Ésa es la firma de un suelo hecho por raíces: un pastizal pone cerca de la mitad de su biomasa bajo tierra y la renueva cada año, y así construye un horizonte oscuro y espeso en vez de una capa fina. Son los suelos agrícolas más buscados del mundo, y la pampa es uno de ellos.':
    'The carbon is spread through the depth, not piled up at the top. That is the signature of a soil made by roots: a grassland puts about half its biomass below ground and renews it every year, and so builds a thick, dark horizon instead of a thin layer. They are the most sought-after farming soils in the world, and the Pampas are one of them.',
  'El carbono está repartido muy en profundidad, más de lo que haría un pastizal. Es lo que se ve donde el agua está lejos de la superficie y las raíces la van a buscar abajo: matorral y estepa. Significa que la fertilidad no está toda en el primer palmo, y que el sistema radicular profundo ya existe: conviene apoyarse en él antes que reemplazarlo.':
    'The carbon is spread very deep, more than a grassland would do. It is what is seen where water is far from the surface and roots go down to look for it: shrubland and steppe. It means the fertility is not all in the first hand\'s breadth, and that the deep root system already exists: better to lean on it than to replace it.',
  'La distribución del carbono no se parece a ninguno de los tres patrones de referencia. Suele pasar en suelos muy trabajados, donde la labranza homogeneizó la capa arable, o en perfiles jóvenes de aluvión donde el carbono vino con el sedimento y no lo puso la vegetación de arriba.':
    'The distribution of the carbon does not resemble any of the three reference patterns. It usually happens in heavily worked soils, where tillage evened out the plough layer, or in young alluvial profiles where the carbon came with the sediment and was not put there by the vegetation above.',

  // ── La roca de abajo: qué le hereda al suelo ────────────────────────────────
  'Roca ácida: sílice y pocas bases': 'Acid rock: silica and few bases',
  'Granitos, riolitas, gneises y cuarcitas son en buena medida cuarzo y feldespatos pobres en calcio. Cuando se deshacen, el cuarzo no se deshace: queda como arena. El suelo que sale de acá tiende a ser arenoso o franco-arenoso, ácido desde el arranque, pobre en calcio y magnesio, y con poca capacidad de retener nutrientes.':
    'Granites, rhyolites, gneisses and quartzites are largely quartz and calcium-poor feldspars. When they break down, the quartz does not: it stays as sand. The soil that comes from this tends to be sand or sandy loam, acid from the start, poor in calcium and magnesium, and with little capacity to hold nutrients.',
  'Si el clima además lava, se juntan las dos cosas y el suelo se acidifica rápido: el encalado acá no es una corrección de una vez, es un mantenimiento. Y como la capacidad de intercambio es baja, el fertilizante soluble se va con el agua: la materia orgánica es la que tiene que sostener la fertilidad.':
    'If the climate also leaches, the two things add up and the soil acidifies quickly: liming here is not a one-off correction, it is maintenance. And since the exchange capacity is low, soluble fertiliser leaves with the water: organic matter is what has to sustain the fertility.',
  'Roca básica: la que da los suelos buenos': 'Basic rock: the one that gives the good soils',
  'Basaltos, gabros, andesitas y anfibolitas son ricos en calcio, magnesio y hierro y casi no tienen cuarzo. Al deshacerse no dejan arena: dejan arcillas, y arcillas de las que retienen nutrientes. Son los suelos rojos profundos y fértiles —la terra roxa del basalto del Paraná, los suelos del Deccan, los de las mesetas etíopes—, y aguantan un clima lavador mucho mejor que una roca ácida porque tienen bases de sobra para reponer.':
    'Basalts, gabbros, andesites and amphibolites are rich in calcium, magnesium and iron and have almost no quartz. When they break down they do not leave sand: they leave clays, and clays of the kind that hold nutrients. They are the deep, fertile red soils —the terra roxa on the Paraná basalt, the Deccan soils, those of the Ethiopian highlands—, and they stand up to a leaching climate far better than an acid rock because they have bases to spare.',
  'Mucha arcilla también significa drenaje lento y riesgo de compactación: no se labra en húmedo. Y si el clima es muy lavador y la superficie muy vieja, hasta un basalto termina en caolinita y óxidos: mucha arcilla con poca capacidad de retención. Ahí manda el análisis, no la roca.':
    'A lot of clay also means slow drainage and a risk of compaction: do not till when wet. And if the climate leaches hard and the surface is very old, even a basalt ends up as kaolinite and oxides: a lot of clay with little holding capacity. There the analysis rules, not the rock.',
  'Roca ultramáfica: el suelo que hay que mirar dos veces':
    'Ultramafic rock: the soil to look at twice',
  'Peridotitas, dunitas y serpentinitas tienen muchísimo magnesio y hierro y casi nada de calcio, potasio y fósforo. El suelo que sale es delgado, con una relación calcio/magnesio invertida respecto de lo que necesita una planta, y suele tener níquel, cromo y cobalto en concentraciones altas de origen natural.':
    'Peridotites, dunites and serpentinites have a great deal of magnesium and iron and almost no calcium, potassium or phosphorus. The soil that comes from them is thin, with a calcium/magnesium ratio the reverse of what a plant needs, and it often has nickel, chromium and cobalt in high concentrations of natural origin.',
  'Es la única familia que puede limitar qué se planta por química y no por manejo. Los suelos serpentínicos sostienen floras endémicas propias justamente porque la mayoría de las especies no prospera ahí. Si el predio está sobre esto, conviene un análisis con calcio, magnesio y metales antes de decidir nada.':
    'It is the only family that can limit what is planted through chemistry and not through management. Serpentine soils support endemic floras of their own precisely because most species do not thrive there. If the site is on this, get an analysis with calcium, magnesium and metals before deciding anything.',
  'Ceniza volcánica: el suelo raro, y el mejor': 'Volcanic ash: the odd soil, and the best',
  'Ceniza, tobas y depósitos volcaniclásticos. Al meteorizarse no dan arcillas comunes sino minerales de orden corto —alofano e imogolita— que arman un suelo que no se parece a ningún otro: muy liviano, oscurísimo, con muchísima materia orgánica y una capacidad de retener agua que ningún análisis de textura anticipa. Son los suelos del eje cafetero, de Costa Rica, de Java, de Nueva Zelanda y del Rift, y están entre los más productivos del planeta.':
    'Ash, tuffs and volcaniclastic deposits. On weathering they do not give ordinary clays but short-range-order minerals —allophane and imogolite— that build a soil like no other: very light, very dark, with a great deal of organic matter and a capacity to hold water that no texture analysis foresees. They are the soils of Colombia\'s coffee belt, Costa Rica, Java, New Zealand and the Rift, and they are among the most productive on the planet.',
  'Un solo dato cambia todo el manejo: *fijan fósforo*. El alofano lo retiene con tanta fuerza que buena parte del fósforo que se aplica queda no disponible, y por eso un análisis puede mostrar fósforo total alto y la planta pasar hambre igual. Se trabaja con fósforo localizado, con micorrizas y con materia orgánica, no con dosis más grandes al voleo. Y ojo con la erosión: son livianos, y descubiertos se van.':
    'A single fact changes all the management: *they fix phosphorus*. Allophane holds it so strongly that much of the phosphorus applied becomes unavailable, and that is why an analysis can show high total phosphorus while the plant still goes hungry. You work with banded phosphorus, with mycorrhizae and with organic matter, not with larger broadcast doses. And watch the erosion: they are light, and left uncovered they go.',
  'Roca carbonática: calcio de sobra y agua que se escapa':
    'Carbonate rock: calcium to spare and water that escapes',
  'Calizas, dolomías y mármoles son carbonato de calcio y magnesio. El suelo que dejan es alcalino, rico en calcio, y llamativamente *delgado*: la roca se disuelve casi entera en el agua de lluvia y deja muy poco residuo sólido, así que hace falta muchísima roca para hacer poco suelo. Suelen ser suelos pardos o rojos, arcillosos, de poca profundidad y apoyados directamente sobre la roca.':
    'Limestones, dolomites and marbles are calcium and magnesium carbonate. The soil they leave is alkaline, rich in calcium, and strikingly *thin*: the rock dissolves almost whole in rainwater and leaves very little solid residue, so it takes a great deal of rock to make a little soil. They tend to be brown or red soils, clayey, shallow and lying directly on the rock.',
  'Dos cosas. El pH alto bloquea hierro, zinc y manganeso, y eso se ve como clorosis aunque el análisis diga que están. Y el agua: el carbonato se disuelve formando conductos, así que el agua superficial se va para abajo y desaparece. Una represa sobre calizas puede no llenarse nunca, y conviene verificar antes de excavar.':
    'Two things. The high pH locks up iron, zinc and manganese, and that shows as chlorosis even if the analysis says they are there. And the water: the carbonate dissolves forming conduits, so surface water goes down and disappears. A dam on limestone may never fill, and it is worth checking before digging.',
  'Evaporitas: sal en el material de origen': 'Evaporites: salt in the source material',
  'Yeso, anhidrita y halita son sales precipitadas. Un suelo formado sobre esto, o regado con agua que las atravesó, arrastra el problema de la salinidad y a veces el de la sodicidad, que es peor porque destruye la estructura del suelo.':
    'Gypsum, anhydrite and halite are precipitated salts. A soil formed on this, or irrigated with water that passed through it, carries the problem of salinity and sometimes that of sodicity, which is worse because it destroys the soil\'s structure.',
  'Antes que cualquier diseño de riego, medir conductividad eléctrica y sodio intercambiable, en el suelo y en el agua. En clima seco el riego concentra sales en superficie en pocos años, y si el material ya las traía el margen es mucho más corto.':
    'Before any irrigation design, measure electrical conductivity and exchangeable sodium, in the soil and in the water. In a dry climate irrigation concentrates salts at the surface within a few years, and if the material already carried them the margin is much shorter.',
  'Roca sedimentaria detrítica: hereda lo que hereda':
    'Detrital sedimentary rock: it inherits what it inherits',
  'Areniscas, lutitas, limolitas y conglomerados están hechos de pedazos de otras rocas. Eso significa que el suelo no depende tanto de la roca como de qué estaba hecha la roca: una arenisca cuarzosa da un suelo arenoso y ácido, casi como un granito; una lutita da un suelo arcilloso y bastante más rico. Como regla gruesa, cuanto más fino el grano de la roca, más arcilloso y fértil el suelo.':
    'Sandstones, shales, siltstones and conglomerates are made of pieces of other rocks. That means the soil depends less on the rock than on what the rock was made of: a quartz sandstone gives a sandy, acid soil, almost like a granite; a shale gives a clay soil that is a good deal richer. As a rough rule, the finer the grain of the rock, the more clayey and fertile the soil.',
  'Es la familia menos predecible y la que más gana con una calicata. También es la que más suele alternar: bancos de arenisca y de lutita intercalados dan suelos muy distintos a pocos metros de distancia, y cambios de drenaje bruscos dentro del mismo predio.':
    'It is the least predictable family and the one that gains most from a test pit. It is also the one that alternates most: interbedded layers of sandstone and shale give very different soils a few metres apart, and abrupt changes in drainage within the same site.',
  'Sedimento suelto: acá sí es el material del suelo':
    'Loose sediment: here it is the material of the soil',
  'Arenas, gravas, limos y arcillas sin consolidar. Es la respuesta más útil que puede dar un mapa geológico para un suelo, porque *no hay intermediario*: esto no es la roca debajo del material parental, esto es el material parental. Lo que diga acá sobre textura se traslada bastante directo al suelo.':
    'Unconsolidated sands, gravels, silts and clays. It is the most useful answer a geological map can give about a soil, because *there is no middleman*: this is not the rock under the parent material, this is the parent material. What it says here about texture carries over quite directly to the soil.',
  'Que el mapa nombre el sedimento no dice cómo llegó, y eso cambia el predio: un aluvión de río deja capas de texturas alternadas y napa cerca; un depósito de ladera deja material grueso y pendiente; el loess deja limo parejo y profundo, y también una erodibilidad muy alta apenas se lo descubre.':
    'That the map names the sediment does not say how it got there, and that changes the site: river alluvium leaves layers of alternating textures and a shallow water table; a hillside deposit leaves coarse material and slope; loess leaves even, deep silt, and also very high erodibility as soon as it is uncovered.',
  'Material orgánico: carbón o turba': 'Organic material: coal or peat',
  'Carbón, lignito o turba en el material de origen. Son suelos y sustratos con mucho carbono, típicamente ácidos, y con un comportamiento hidrológico propio.':
    'Coal, lignite or peat in the source material. They are soils and substrates with a lot of carbon, typically acid, and with a water behaviour of their own.',
  'Si hay turba, manda la regla de la turba sobre todo lo demás: drenarla libera el carbono acumulado durante milenios y el terreno se hunde de forma irreversible. El panel de suelo lo detecta aparte, y si lo dice, eso es lo que hay que leer.':
    'If there is peat, the rule for peat comes before everything else: draining it releases the carbon built up over millennia and the ground sinks irreversibly. The soil panel detects it separately, and if it says so, that is what to read.',
  'La unidad del mapa junta varias litologías': 'The map unit brings together several lithologies',
  'El mapa nombra rocas de familias distintas para esta misma unidad, así que no hay una herencia única que anunciar: depende de cuál aflore bajo el predio. Abajo están todas las litologías que declara la unidad.':
    'The map names rocks from different families for this same unit, so there is no single inheritance to announce: it depends on which one crops out under the site. All the lithologies the unit declares are listed below.',
  'Es una señal de que la unidad es gruesa para el tamaño de un campo. Si el suelo medido no se parece a lo que predice el clima, la respuesta probablemente esté acá adentro, pero hace falta un mapa de más detalle o una calicata para saber cuál.':
    'It is a sign that the unit is coarse for the size of one piece of land. If the measured soil does not resemble what the climate predicts, the answer is probably in here, but it takes a more detailed map or a test pit to know which one.',

  // ── Clima: heladas y corrección por altura ──────────────────────────────────
  'Sin riesgo significativo de heladas (todo el año).': 'No significant frost risk (all year).',
  'Riesgo de heladas prácticamente todo el año (clima frío de altura).':
    'Frost risk practically all year (cold high-altitude climate).',
  'Período libre de heladas muy acotado.': 'Very short frost-free period.',
  'Período libre de heladas aproximado: {mes} (~1 mes).':
    'Approximate frost-free period: {mes} (~1 month).',
  'Período libre de heladas aproximado: {ini}–{fin} (~{meses} meses).':
    'Approximate frost-free period: {ini}–{fin} (~{meses} months).',
  'El predio está {desnivel} m más arriba que la celda de la que sale el dato climático ({celda} m), así que la temperatura se corrigió {delta} °C con el gradiente estándar de {gradiente} °C por kilómetro: acá hace más frío que en el promedio de la celda.':
    'The site is {desnivel} m higher than the cell the climate data come from ({celda} m), so the temperature was corrected by {delta} °C with the standard gradient of {gradiente} °C per kilometre: it is colder here than the average for the cell.',
  'El predio está {desnivel} m más abajo que la celda de la que sale el dato climático ({celda} m), así que la temperatura se corrigió +{delta} °C con el gradiente estándar de {gradiente} °C por kilómetro: acá hace más calor que en el promedio de la celda.':
    'The site is {desnivel} m lower than the cell the climate data come from ({celda} m), so the temperature was corrected by +{delta} °C with the standard gradient of {gradiente} °C per kilometre: it is warmer here than the average for the cell.',
  'La diferencia de altura es grande y el gradiente real varía con la humedad, así que esta corrección es gruesa: si tenés una estación cerca, cargá el dato.':
    'The elevation difference is large and the real gradient varies with humidity, so this correction is rough: if you have a station nearby, enter its figure.',

  // ── Clima: la serie diaria escalada a la lluvia local ───────────────────────
  'Un mes de la serie viene prácticamente en cero, así que ahí no hay cociente que calcular y se aplicó el factor del año. El escalado reparte la lluvia que el modelo ya puso: no la crea en un mes donde no puso ninguna.':
    'One month of the series comes in practically at zero, so there is no ratio to calculate there and the year\'s factor was applied. Scaling spreads the rainfall the model already placed: it does not create any in a month where it placed none.',
  '{meses} meses de la serie vienen prácticamente en cero, así que ahí no hay cociente que calcular y se aplicó el factor del año. El escalado reparte la lluvia que el modelo ya puso: no la crea en un mes donde no puso ninguna.':
    '{meses} months of the series come in practically at zero, so there is no ratio to calculate there and the year\'s factor was applied. Scaling spreads the rainfall the model already placed: it does not create any in a month where it placed none.',
  'La tormenta de diseño no se calibró: sigue saliendo de la serie cruda. El escalado lineal corrige la media por construcción y no corrige la distribución: multiplicar el cuantil de Gumbel por el mismo factor sería afirmar que el sesgo del reanálisis es proporcional en toda la distribución, y para eso hace falta mapeo de cuantiles, que pide la serie diaria de la estación y no un total. Con esa tormenta se dimensionan vertederos y alcantarillas.':
    'The design storm was not calibrated: it still comes from the raw series. Linear scaling corrects the mean by construction and does not correct the distribution: multiplying the Gumbel quantile by the same factor would claim that the reanalysis bias is proportional across the whole distribution, and that takes quantile mapping, which needs the station\'s daily series and not a total. Spillways and culverts are sized with that storm.',
  'La racha seca tampoco se movió, y no por una decisión: multiplicar los milímetros de cada día no vuelve húmedo ningún día seco. Si el sesgo está en cuántos días llueve y no en cuánto, el escalado no lo ve.':
    'The dry spell did not move either, and not by choice: multiplying each day\'s millimetres does not turn any dry day wet. If the bias is in how many days it rains and not in how much, scaling does not see it.',
  'El total del año quedó donde estaba: lo que esta calibración corrigió es en qué meses llueve. El balance hídrico y el período de crecimiento sí cambian —son mes a mes—; los totales anuales, no.':
    'The year\'s total stayed where it was: what this calibration corrected is in which months it rains. The water balance and the growing period do change —they go month by month—; the yearly totals do not.',
  'El dato local es un {pct} % más lluvioso que la serie, así que la tormenta de diseño sin calibrar queda del lado corto. Para dimensionar lo que tiene que aguantar el agua conviene equivocarse para arriba: tomar el período de retorno siguiente es la forma barata de cubrirlo mientras no haya una serie diaria de estación.':
    'The local figure is {pct} % rainier than the series, so the uncalibrated design storm falls on the short side. To size what has to withstand the water it is better to err upwards: taking the next return period is the cheap way to cover it as long as there is no daily station series.',
  'El dato local es un {pct} % menos lluvioso que la serie, así que la tormenta de diseño sin calibrar queda del lado prudente para vertederos y alcantarillas. Para lo contrario —saber si el agua alcanza— el que manda es el total calibrado, y ese ya está aplicado.':
    'The local figure is {pct} % less rainy than the series, so the uncalibrated design storm falls on the prudent side for spillways and culverts. For the opposite —knowing whether there is enough water— the calibrated total is what counts, and it is already applied.',
  'El factor es {factor}×, fuera de la banda {min}–{max}× en la que un solo número describe el sesgo de una grilla. Una diferencia así no suele ser un sesgo: suele ser que la estación y el predio no están en el mismo régimen —otra ladera, otra altura, otro lado de la cuenca—. Vale la pena revisar de dónde salió el dato antes de apoyar una obra en esto.':
    'The factor is {factor}×, outside the {min}–{max}× band in which a single number describes a grid\'s bias. A difference like that is not usually a bias: it is usually that the station and the site are not in the same regime —another hillside, another elevation, another side of the catchment—. It is worth checking where the figure came from before resting any works on this.',

  // ── De dónde sale cada dato: las piezas de una fuente ───────────────────────
  'NASA POWER Climatology (promedio {desde}–{hasta})':
    'NASA POWER Climatology ({desde}–{hasta} average)',
  'Daymet V4 R1, celda de 1 km (promedio {desde}–{hasta}) — Thornton et al., ORNL DAAC':
    'Daymet V4 R1, 1 km cell ({desde}–{hasta} average) — Thornton et al., ORNL DAAC',
  'Daymet V4 R1, celda de 1 km': 'Daymet V4 R1, 1 km cell',
  'viento de NASA POWER': 'wind from NASA POWER',
  'CHIRPS ~5 km ({anios} años)': 'CHIRPS ~5 km ({anios} years)',
  'precipitación calibrada con {fuente}': 'precipitation calibrated with {fuente}',
  'precipitación calibrada': 'calibrated precipitation',
  'temperatura corregida por altura ({delta} °C)':
    'temperature corrected for elevation ({delta} °C)',
  'Open-Meteo / ERA5 (reanálisis, ~10 km)': 'Open-Meteo / ERA5 (reanalysis, ~10 km)',
  'lluvia escalada a {mm} mm/año ({fuente})': 'rainfall scaled to {mm} mm/year ({fuente})',
  'lluvia escalada a {mm} mm/año': 'rainfall scaled to {mm} mm/year',
  'agua útil y grupo hidrológico por pedotransferencia Saxton-Rawls (2006) — orientativo':
    'available water and hydrologic soil group by Saxton-Rawls pedotransfer (2006) — indicative',
  'el píxel del punto no tiene dato: el valor es del más cercano con dato, a {km} km':
    'the pixel at the point has no data: the value is from the nearest one with data, {km} km away',
  '{unidad} — componente {componente} ({pct}% de la unidad)':
    '{unidad} — {componente} component ({pct}% of the unit)',
  '{unidad} — componente {componente}': '{unidad} — {componente} component',
  'unidad cartográfica sin nombre': 'unnamed map unit',
  'componente dominante': 'dominant component',
  'drenaje: {clase}': 'drainage: {clase}',
  'agua útil, conductividad y grupo hidrológico medidos a campo':
    'available water, conductivity and hydrologic soil group measured in the field',
  'nitrógeno estimado con C:N ≈ 10 — orientativo': 'nitrogen estimated with C:N ≈ 10 — indicative',
  'ESA WorldCover 10 m (2021) vía Microsoft Planetary Computer — orientativo':
    'ESA WorldCover 10 m (2021) via Microsoft Planetary Computer — indicative',
  'Gumbel (momentos) sobre máximos anuales de P24h':
    'Gumbel (moments) on annual maxima of 24 h rainfall',

  // ── El clima futuro del predio ──────────────────────────────────────────────
  'Es un escenario, no un pronóstico. SSP2-4.5 describe un mundo posible con emisiones intermedias; que sea el más citado no lo hace el que va a pasar.':
    'It is a scenario, not a forecast. SSP2-4.5 describes a possible world with intermediate emissions; being the most cited does not make it the one that will happen.',
  'El mapa es de 1 km. Alcanza para el régimen de la zona, no para el fondo de tu valle: un bajo helador o una ladera al reparo pueden desmentirlo dentro del mismo píxel.':
    'The map is at 1 km. It is enough for the area\'s regime, not for the floor of your valley: a frosty hollow or a sheltered hillside can prove it wrong within the same pixel.',
  'SSP2-4.5 es el escenario del medio. Hay uno más benigno y uno bastante peor, y ninguno de los dos está en esta pantalla.':
    'SSP2-4.5 is the middle scenario. There is a milder one and a much worse one, and neither is on this screen.',
  'La decisión de qué plantar se toma a veinte o treinta años, y el mapa disponible cubre 2071-2099: lo que ves es un clima más tardío y por lo tanto más marcado que el del horizonte de tu plantación. Leelo como la dirección en la que se mueve el lugar, no como la fecha en la que llega.':
    'The decision on what to plant is made for twenty or thirty years, and the available map covers 2071-2099: what you see is a later climate, and therefore a more marked one, than that of your planting\'s horizon. Read it as the direction the place is moving in, not as the date it arrives.',
  'Cambia el régimen de fondo, no un matiz: lo que hay que rediseñar es el agua del predio —cuánta se junta, dónde se guarda, cuánto tiempo dura— antes que la lista de plantas.':
    'The underlying regime changes, not a nuance: what has to be redesigned is the site\'s water —how much is gathered, where it is stored, how long it lasts— before the plant list.',
  'El destino es árido o semiárido: cosecha de agua, sombra y cobertura del suelo dejan de ser mejoras y pasan a ser la estructura del sistema.':
    'The destination is arid or semi-arid: water harvesting, shade and ground cover stop being improvements and become the structure of the system.',
  'El destino es tropical: el problema se da vuelta y pasa a ser el exceso —drenaje, lavado de nutrientes y hongos— más que la falta.':
    'The destination is tropical: the problem turns around and becomes excess —drainage, nutrient leaching and fungi— more than shortage.',
  'Se afloja el frío: van a entrar especies que hoy no cierran ciclo, y a salir las que necesitan horas de frío para cuajar.':
    'The cold eases off: species that do not complete their cycle today will come in, and those that need chill hours to set fruit will go out.',
  'Se corre la estación de las lluvias. El calendario de siembra que sirve hoy va a estar desfasado, y las obras de agua tienen que dimensionarse para el reparto nuevo, no para el actual.':
    'The rainy season moves. The sowing calendar that works today will be out of step, and the water works have to be sized for the new distribution, not for the present one.',
  'El verano pasa a ser la estación seca: el almacenamiento de invierno deja de ser opcional.':
    'Summer becomes the dry season: winter storage stops being optional.',
  'El invierno pasa a ser la estación seca: la reserva se llena en verano y tiene que durar la mitad fría del año.':
    'Winter becomes the dry season: the reserve fills in summer and has to last through the cold half of the year.',
  'Cambia el rigor térmico. El régimen de lluvia se mantiene, pero la lista de especies no: hay que revisar qué aguanta el verano nuevo y qué se queda sin las horas de frío que pedía.':
    'The harshness of heat or cold changes. The rainfall regime holds, but the species list does not: check what stands up to the new summer and what is left without the chill hours it needed.',
  'El movimiento es dentro del mismo grupo climático: el diseño de fondo sigue en pie y lo que corresponde es ajustar variedades, no replantear el sistema.':
    'The move is within the same climate group: the underlying design still stands, and the right thing is to adjust varieties, not to rethink the system.',
  'Lo que se planta hoy y tarda décadas —monte, frutales, cortinas— conviene elegirlo con la lista del clima futuro, aunque la huerta anual se siga manejando con la del presente.':
    'What is planted today and takes decades —woodland, fruit trees, windbreaks— is best chosen from the future climate\'s list, even if the annual vegetable garden is still run with the present one.',

  // ── Volúmenes en litros ─────────────────────────────────────────────────────
  '1 millón de litros': '1 million litres',
  '{n} millones de litros': '{n} million litres',
  '{n} litros': '{n} litres',

  // ── Nombres que la app genera, bandas de uso y las obras que interceptan la lámina ───
  'm³/día': 'm³/day',
  'Ecorregiones: RESOLVE Ecoregions 2017 (Dinerstein et al.), CC BY 4.0.':
    'Ecoregions: RESOLVE Ecoregions 2017 (Dinerstein et al.), CC BY 4.0.',
  'Mojón {n}': 'Marker {n}',
  'Represa {n}': 'Dam {n}',
  'Cuenca {n}': 'Catchment {n}',
  'Techo principal': 'Main roof',
  'Arbustal desértico': 'Desert shrubland',
  'Pastizal árido o semiárido': 'Arid or semi-arid grassland',
  'Pastizal húmedo': 'Humid grassland',
  'Pastizal de anuales': 'Annual grassland',
  'la zanja de infiltración a nivel': 'the level infiltration trench',
  'el patrón de líneas clave': 'the keyline pattern',
  'el camellón con surco a pendiente': 'the graded broadbed and furrow',
  'el trazado por curvas de nivel': 'the layout along contour lines',

  // ── La pantalla de cuando se cayó hasta el layout ───────────────────────────
  'Acequia necesita volver a cargar.': 'Acequia needs to load again.',
  'No se completó ninguna acción mientras apareció este mensaje.':
    'No action was completed while this message was showing.',
  'Volver a intentar': 'Try again',
  'tu@email.com': 'you@email.com',

  // ── El riego: de la fuente al sector ────────────────────────────────────────
  'Cómo llega el agua al sector': 'How the water reaches the sector',
  'No lo sé todavía': 'I do not know yet',
  'Por cañería': 'By pipe',
  'Por canal revestido': 'By lined channel',
  'Por acequia de tierra': 'By earth channel',
  'Por acequia de tierra, {suelo}, {largo}': 'By earth channel, {suelo}, {largo}',
  'Suelo de la acequia': 'Soil of the channel',
  'Largo de la acequia': 'Length of the channel',
  'Elegí uno': 'Choose one',
  'suelo arenoso': 'sandy soil',
  'suelo franco': 'loam soil',
  'suelo arcilloso': 'clay soil',
  'menos de 200 m': 'less than 200 m',
  'de 200 a 2.000 m': '200 to 2,000 m',
  'más de 2.000 m': 'more than 2,000 m',
  'El suelo sale de la textura que trae la pestaña Suelo. Si la acequia corre por otro terreno, elegilo vos.':
    'The soil comes from the texture in the Soil tab. If the channel runs through other ground, choose it yourself.',
  'Lo que hay que sacar de la fuente': 'What has to be drawn from the source',
  'Llega al sector': 'Reaches the sector',
  'De cada 100 litros que salen de la fuente, {llegan} llegan al sector y {usa} los aprovecha el cultivo: {conduccion} % de conducción por {aplicacion} % de aplicación del sistema.':
    'Of every 100 litres leaving the source, {llegan} reach the sector and the crop uses {usa}: {conduccion} % conveyance times {aplicacion} % application of the system.',
  'de dónde salen las eficiencias': 'where the efficiencies come from',
  '{sistema}: {usa} %. Lo publicado para {fila} va de {piso} a {techo} %, con equipos bien diseñados y bien manejados.':
    '{sistema}: {usa} %. What is published for {fila} ranges from {piso} to {techo} %, with well-designed and well-managed equipment.',
  '{sistema}: {usa} %. Lo publicado para {fila} es más de {piso} %, con equipos bien diseñados y bien manejados.':
    '{sistema}: {usa} %. What is published for {fila} is more than {piso} %, with well-designed and well-managed equipment.',
  'La tabla no trae una fila para este sistema: se usa la más parecida.':
    'The table has no row for this system: the closest one is used.',
  'Lo que se pierde en el canal sale de una tabla de la FAO, según el suelo y el largo. La cañería cerrada se cuenta sin pérdida.':
    'What is lost in the channel comes from an FAO table, by soil and length. Closed pipework is counted as having no loss.',
  'goteo superficial': 'surface drip',
  'goteo subsuperficial': 'subsurface drip',
  'riego localizado en línea continua': 'continuous-line localised irrigation',
  'microaspersores y microjets': 'micro-sprinklers and microjets',
  'aspersión de cobertura total': 'full-coverage sprinkler',
  'cañón viajero': 'travelling gun',
  'pivote central': 'centre pivot',
  'surco convencional': 'conventional furrow',
  'El volumen y el caudal son los que tienen que llegar al sector. No descuentan lo que se pierde en el camino, porque falta decir cómo llega el agua: en una acequia de tierra bien mantenida se pierde entre el {menos} y el {mas} %.':
    'The volume and the flow rate are what has to reach the sector. They do not allow for what is lost on the way, because how the water arrives has not been stated: in a well-maintained earth channel between {menos} and {mas} % is lost.',
  'Por cañería cerrada no se descuenta nada en el camino: lo que sale de la fuente llega al sector.':
    'With closed pipework nothing is taken off on the way: what leaves the source reaches the sector.',
  'De lo que sale de la fuente, el {perdida} % se pierde antes de llegar: para que al sector le entren {sector} m³ por año hay que sacar {toma} m³. Vale para un canal bien mantenido; mal mantenido, la misma tabla avisa que puede rendir hasta la mitad.':
    'Of what leaves the source, {perdida} % is lost before arriving: for {sector} m³ a year to enter the sector, {toma} m³ have to be drawn. It holds for a well-maintained channel; badly maintained, the same table warns it may deliver as little as half.',
  'El riego cuenta lo que sale de la fuente y no lo que entra al sector: el {perdida} % se pierde en el canal antes de llegar.':
    'Irrigation counts what leaves the source and not what enters the sector: {perdida} % is lost in the channel before arriving.',
  'Lo que llega de cada 100 litros que salen de la fuente':
    'What arrives of every 100 litres leaving the source',
  'Caudal continuo que hay que sacar de la fuente':
    'Continuous flow rate to be drawn from the source',
  'Volumen anual que hay que sacar de la fuente': 'Annual volume to be drawn from the source',
  'Lo que se pierde en el canal sale de una tabla de la FAO para canales bien mantenidos, según el suelo y el largo. Mal mantenido, la misma tabla avisa que puede rendir hasta la mitad.':
    'What is lost in the channel comes from an FAO table for well-maintained channels, by soil and length. Badly maintained, the same table warns it may deliver as little as half.',
  'El caudal y el volumen son los que tienen que llegar al sector: no descuentan lo que se pierde en el camino desde la fuente.':
    'The flow rate and the volume are what has to reach the sector: they do not allow for what is lost on the way from the source.',
  'El riego sale *directo del caño*, sin un tanque en el sector: {ls} L/s durante {horas} h por día.':
    'Irrigation comes *straight from the pipe*, without a tank in the sector: {ls} L/s for {horas} h a day.',
  'Si el sector va a tener un tanque que se llena las 24 horas, desmarcalo: alcanza con {ls} L/s.':
    'If the sector is going to have a tank that fills round the clock (24 hours), untick it: {ls} L/s is enough.',
  'Con {ls} L/s el caño tiene que correr las 24 horas y juntar el agua en un tanque en el sector. Si no va a haber tanque, marcalo: el agua del día pasa en {horas} h y hace falta un caño más grande.':
    'At {ls} L/s the pipe has to run 24 hours and gather the water in a tank in the sector. If there is not going to be a tank, tick it: the day\'s water passes in {horas} h and a larger pipe is needed.',
  'Si el riego va por turnos, cargá sólo los emisores del turno que corre y no los de todos los sectores: el caudal de un sistema sale de regar toda la superficie adentro del intervalo, con los sectores turnándose (FAO, «Handbook on Pressurized Irrigation Techniques», 2007, capítulo 6).':
    'If irrigation runs in blocks, enter only the emitters of the block that is running and not those of every sector: a system\'s flow rate comes from irrigating the whole area within the interval, with the sectors taking turns (FAO, “Handbook on Pressurized Irrigation Techniques”, 2007, chapter 6).',

  // ── Qué supone cada consumo ─────────────────────────────────────────────────
  'qué supone el valor que viene puesto': 'what the preset value assumes',
  'Es un orden de magnitud para arrancar: no sale de una publicación.':
    'It is an order of magnitude to start from: it does not come from a publication.',
  'Lo publicado va de {min} a {max} L por día.':
    'Published values range from {min} to {max} L a day.',
  'Casa con agua adentro, inodoro, canilla y ducha. La misma tabla da 10–20 L/día si el agua está al lado de la casa pero no adentro, y 2–4 si hay que ir a buscarla a varios kilómetros: el consumo se adapta a la oferta, así que este número describe una instalación, no una necesidad.':
    'A house with water indoors, toilet, tap and shower. The same table gives 10–20 L/day if the water is beside the house but not inside, and 2–4 if it has to be fetched from several kilometres away: consumption adapts to supply, so this number describes an installation, not a need.',
  'Promedio grueso de todo el año: 2 L/m²/día son 2 mm/día, contando que parte del agua la pone la lluvia. No es el mes pico: con más de 25 °C de media, la FAO da para el pasto de referencia entre 5 y 6 mm/día en clima húmedo y entre 8 y 10 en clima seco. La cuenta de verdad la hace Riego, con el cultivo, el clima y la lluvia de cada mes; si está hecha, ese número manda sobre éste.':
    'Rough average for the whole year: 2 L/m²/day is 2 mm/day, counting that rainfall supplies part of the water. It is not the peak month: with a mean above 25 °C, FAO gives reference grass between 5 and 6 mm/day in a humid climate and between 8 and 10 in a dry one. The real sum is done in Irrigation, with the crop, the climate and each month\'s rainfall; if it has been done, that number overrides this one.',
  'Regar una hectárea entera con 5 mm/día son 50.000 L, y acá se toma la décima parte porque se riega una fracción del lote. Vale como orden de magnitud; un proyecto de riego se dimensiona en Riego, con el cultivo y el clima, y no con esto.':
    'Irrigating a whole hectare with 5 mm/day is 50,000 L, and here a tenth of that is taken because only a fraction of the field is irrigated. It serves as an order of magnitude; an irrigation design is sized in Irrigation, with the crop and the climate, and not with this.',
  'FAO da 50 L/día para una vaca de carne mejorada y 20 para ganado criollo; una lechera en producción llega a 70 y más. El rango ancho es de NDSU, que lo abre por peso, estado y temperatura: la misma vaca toma el doble a 32 °C que a 4 °C.':
    'FAO gives 50 L/day for an improved beef cow and 20 for local breeds; a dairy cow in production reaches 70 and more. The wide range is NDSU\'s, which splits it by weight, condition and temperature: the same cow drinks twice as much at 32 °C as at 4 °C.',
  'FAO da 5 L para oveja y 3 para cabra; el techo de 11 es de NDSU para una oveja en lactancia con calor. Los 6 L que vienen puestos son a propósito el lado alto de FAO: quedarse corto de agua para la majada es el error caro.':
    'FAO gives 5 L for a sheep and 3 for a goat; the upper limit of 11 is NDSU\'s for a lactating ewe in the heat. The 6 L preset is on purpose FAO\'s high side: running short of water for the flock is the expensive mistake.',
  'El rango cubre desde el lechón destetado hasta la cerda en lactancia, que es donde está el techo. 20 L corresponde a un capón de terminación; si son cerdas de cría, el número real es más alto.':
    'The range covers from the weaned piglet to the lactating sow, which is where the upper limit lies. 20 L corresponds to a finishing pig; for breeding sows the real number is higher.',
  'Gallina ponedora adulta: 200 mL/día comiendo 100 g de alimento, y hasta 500 mL en verano. Los pollos jóvenes toman bastante menos, así que para un lote de recría esto sobreestima.':
    'Adult laying hen: 200 mL/day eating 100 g of feed, and up to 500 mL in summer. Young chickens drink a good deal less, so for a rearing group this overestimates.',
  'Alcanza para un caballo adulto en reposo con 30 °C, que toma 48 L, o para una yegua en lactancia con 20 °C, que toma 51. En reposo y con 20 °C son 31. El techo del rango es trabajo moderado con 35 °C.':
    'It is enough for an adult horse at rest at 30 °C, which drinks 48 L, or for a lactating mare at 20 °C, which drinks 51. At rest and at 20 °C it is 31. The top of the range is moderate work at 35 °C.',
  'Lo pone el usuario.': 'Set by the user.',
  '*{categoria}*: se usan {litros} L por día, un valor declarado que no se mueve con la temperatura. Lo publicado va de {min} a {max} L ({clase}).':
    '*{categoria}*: {litros} L a day are used, a declared value that does not move with temperature. Published values range from {min} to {max} L ({clase}).',
  'caballo adulto de 500 kg, según el calor, el trabajo y la lactancia':
    'adult horse of 500 kg, depending on heat, work and lactation',
  'potro de un año y 300 kg, sin calor': 'yearling of 300 kg, no heat',
  'cabra que no está criando; en lactancia toma más':
    'goat not rearing young; when lactating it drinks more',

  // ── El balance hídrico en el informe ────────────────────────────────────────
  'Las fechas son el primer día de cada período de diez días, y el último entra entero.':
    'The dates are the first day of each ten-day period, and the last one counts in full.',
  'Sin período de crecimiento: cuando el agua alcanza hace demasiado frío, y cuando no hace frío el agua no alcanza.':
    'No growing period: when there is enough water it is too cold, and when it is not cold there is not enough water.',
  'Período de crecimiento': 'Growing period',
  'Lluvia de un año seco': 'Rainfall in a dry year',
  'cuatro años de cada cinco llueve eso o más': 'four years out of five it rains that much or more',
  'El déficit es el agua que les falta a las plantas y el excedente, la que el suelo ya no puede guardar. Los dos salen de hacer la cuenta año por año, con la serie de {desde} a {hasta}, y tomar el año del medio. El año promedio, que es el de la tabla, daría {deficit} mm de déficit y {excedente} de excedente: promediar la lluvia antes de hacer la cuenta tapa los años secos y los húmedos.':
    'The deficit is the water the plants are short of and the surplus, the water the soil can no longer hold. Both come from doing the sum year by year, with the series from {desde} to {hasta}, and taking the middle year. The average year, the one in the table, would give {deficit} mm of deficit and {excedente} of surplus: averaging the rainfall before doing the sum hides the dry years and the wet ones.',
  '*Sin riego, un cultivo puede crecer:* {tramos}.':
    '*Without irrigation, a crop can grow:* {tramos}.',
  'Reserva': 'Storage',
  'ETP es lo que el aire podría evaporar y ETR, lo que evapora con el agua que hay. La reserva es el agua útil que queda en el suelo al cerrar el mes.':
    'PET is what the air could evaporate and AET, what evaporates with the water there is. Storage is the available water left in the soil at the end of the month.',
  'Corre con {mm} mm de agua útil en el primer metro, que salen del capítulo de suelo.':
    'It runs with {mm} mm of available water in the first metre, which come from the soil chapter.',
  'Corre con {mm} mm de agua útil, que es el valor por defecto del USGS: el suelo de este predio no se calculó y es el número que más mueve el resultado.':
    'It runs with {mm} mm of available water, which is the USGS default value: this site\'s soil was not calculated, and it is the number that moves the result most.',
  'Con la otra regla publicada, la de FAO-56, el déficit del año promedio sería de {fao} mm: ninguna de las dos es la correcta, y la distancia entre ellas es el margen de este número.':
    'With the other published rule, that of FAO-56, the average year\'s deficit would be {fao} mm: neither of the two is the right one, and the distance between them is the margin of this number.',
  'Chance': 'Chance',
  'Para qué': 'What for',
  'Corre sobre la misma serie diaria del capítulo de extremos, con la ETP de Penman-Monteith.':
    'It runs on the same daily series as the extremes chapter, with Penman-Monteith PET.',

  // ── La red de agua con pocas llaves ─────────────────────────────────────────
  'Son pocas llaves, y la curva de Hunter da más que todas abiertas a la vez. Se usa igual ese número: el caño queda holgado y no corto.':
    'There are few taps, and Hunter\'s curve gives more than all of them open at once. That number is used anyway: the pipe is left roomy and not short.',

  // ── El balance hídrico en el informe, cuando no hay estación seca ───────────
  'Sin riego, un cultivo puede crecer todo el año.':
    'Without irrigation, a crop can grow all year.',

  // ── El relieve sin fuente conocida ──────────────────────────────────────────
  'Pérdida de carga por Hazen-Williams · cotas del modelo de elevación.':
    'Head loss by Hazen-Williams · elevations from the elevation model.',
  'Volumen embalsado integrando la elevación del modelo de relieve bajo el nivel de agua (orientativo). El movimiento de tierra y la eficiencia del sitio están más abajo, según el tipo de obra.':
    'Stored volume from integrating the terrain model\'s elevation below the water level (indicative). The earthworks and the site efficiency are further down, depending on the type of works.',

  // ── El balance hídrico, sin «décadas» de diez días ──────────────────────────
  'de {p10} a {p90} en ocho de cada diez años': 'from {p10} to {p90} in eight out of ten years',
  'Esta serie se descargó antes de que el balance existiera y no trae los datos cada diez días. Volvé a calcular los extremos para que aparezca.':
    'This series was downloaded before the balance existed and does not carry the ten-day data. Calculate the extremes again for it to appear.',
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, unos {dias} días más tarde que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'The 1983 criterion (rainfall ≥ half PET) would start on {fecha}, some {dias} days later than the current one. They are two published FAO criteria on this same series.',
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, unos {dias} días más temprano que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'The 1983 criterion (rainfall ≥ half PET) would start on {fecha}, some {dias} days earlier than the current one. They are two published FAO criteria on this same series.',
  'El cálculo va de a diez días, que es la resolución de FAO Soils Bulletin 52. GAEZ v4 trabaja día por día, así que las fechas de acá se pueden correr hasta diez días.':
    'The calculation goes in ten-day steps, the resolution of FAO Soils Bulletin 52. GAEZ v4 works day by day, so the dates here may shift by up to ten days.',
  'Hay {dias} días en el año en que el agua alcanza y la temperatura no (media bajo {tmin} °C). Esos días no cuentan, y es por frío y no por sequía.':
    'There are {dias} days in the year when there is enough water but not enough warmth (mean below {tmin} °C). Those days do not count, and it is because of cold and not drought.',
  'Lo frena el frío': 'Held back by the cold',

  // ── El relieve nacional de Uruguay ──────────────────────────────────────────
  'IDE Uruguay MDT': 'IDE Uruguay MDT',
  'Relieve: Modelo Digital de Terreno, cobertura nacional 2,5 m · AGESIC / IDE Uruguay (Licencia de Datos Abiertos – Uruguay) · remuestreado':
    'Terrain: Modelo Digital de Terreno, national coverage 2.5 m · AGESIC / IDE Uruguay (Licencia de Datos Abiertos – Uruguay) · resampled',
  'Todo el territorio de Uruguay. Abajo de los montes de más de 10 hectáreas el terreno está estimado y no medido: sale de fotos aéreas, y ahí el suelo no se ve':
    'All of Uruguay. Under woodlands of more than 10 hectares the ground is estimated and not measured: it comes from aerial photos, and the ground cannot be seen there',
  '{modelo} publica su exactitud vertical absoluta, {absoluta} m al {confianza} %, pero no la relativa, que es la que vale entre dos puntos del mismo modelo. Sin ella no se sabe qué parte del error se cancela al restar dos cotas, así que ese número no se puede propagar a un desnivel ni a un volumen.':
    '{modelo} publishes its absolute vertical accuracy, {absoluta} m at {confianza} %, but not the relative one, which is what counts between two points of the same model. Without it there is no knowing what part of the error cancels out when two elevations are subtracted, so that number cannot be carried over to an elevation difference or to a volume.',
  'Se hizo con fotos aéreas: abajo de los montes de más de 10 ha la cota está estimada y no medida, porque ahí el suelo no se ve.':
    'It was made from aerial photos: under woodlands of more than 10 ha the elevation is estimated and not measured, because the ground cannot be seen there.',
  'Es un modelo de superficie y no de terreno: incluye la vegetación y los edificios, así que abajo de un monte la cota queda por encima del suelo.':
    'It is a surface model and not a ground model: it includes vegetation and buildings, so under woodland the elevation comes out above the soil.',

  // ── El número de curva fuera de su rango ────────────────────────────────────
  'CN {cn}: debajo de {min} el método no corresponde':
    'CN {cn}: below {min} the method does not apply',
  'Lo dice su propio manual (USDA, TR-55, 1986): con un número de curva menor que {min}, el escurrimiento se calcula de otra manera. Es un suelo que traga casi toda la lluvia. Tomá el resultado como orden de magnitud y no dimensiones una obra sólo con él.':
    'Its own manual says so (USDA, TR-55, 1986): with a curve number lower than {min}, runoff is calculated in another way. It is a soil that swallows almost all the rain. Take the result as an order of magnitude and do not size any works with it alone.',
  'Escurren {mm} mm: con tan poca agua el método es menos exacto':
    '{mm} mm run off: with so little water the method is less exact',
  'Su propio manual (USDA, TR-55, 1986) avisa que pierde exactitud con menos de media pulgada de escurrimiento, {min} mm, y pide contrastarlo con otro cálculo. Tomá el resultado como orden de magnitud.':
    'Its own manual (USDA, TR-55, 1986) warns that it loses accuracy with less than half an inch of runoff, {min} mm, and asks for it to be checked with another calculation. Take the result as an order of magnitude.',

  // ── El relieve propio y los árboles ─────────────────────────────────────────
  'Leyendo el modelo de elevación…': 'Reading the elevation model…',
  'Modelo de elevación cargado: {px} px, paso ≈ {paso}, cotas {min}–{max} m{epsg}.':
    'Elevation model loaded: {px} px, spacing ≈ {paso}, elevations {min}–{max} m{epsg}.',
  'Cubre el {pct} % del terreno: en el resto no hay cotas, y ahí se cortan las curvas y los cálculos.':
    'It covers {pct} % of the land: elsewhere there are no elevations, and the contours and the calculations stop there.',
  'Es más fino de lo que entra en un terreno de este tamaño, así que se usa una cota cada {paso}.':
    'It is finer than fits on a piece of land this size, so one elevation every {paso} is used.',
  'De acá salen las curvas, el sombreado, las escorrentías, los swales, el keyline y la represa. La cuenca, los caminos y los sitios sugeridos siguen con el relieve de la app, porque miran más allá del terreno.':
    'The contours, the hillshade, the runoff paths, the swales, the keyline and the dam come from here. The catchment, the roads and the suggested sites stay with the app\'s terrain, because they look beyond the land.',
  'Lo que ya habías calculado no cambia solo: calculalo otra vez.':
    'What you had already calculated does not change by itself: calculate it again.',
  'El archivo no se guarda con el proyecto: la próxima vez que lo abras, cargalo de nuevo.':
    'The file is not saved with the project: next time you open it, load it again.',
  'No se pudo leer el modelo de elevación.': 'The elevation model could not be read.',
  'Dejamos de usarlo, y el mapa sigue con el relieve de la app.':
    'We have stopped using it, and the map carries on with the app\'s terrain.',
  'El GeoTIFF no dice en qué lugar del mapa va. Exportalo georreferenciado, en WGS84 o en UTM WGS84.':
    'The GeoTIFF does not say where on the map it goes. Export it georeferenced, in WGS84 or UTM WGS84.',
  'Proyección no soportada (EPSG {epsg}). Reproyectá el GeoTIFF a WGS84 o UTM WGS84.':
    'Projection not supported (EPSG {epsg}). Reproject the GeoTIFF to WGS84 or UTM WGS84.',
  'El archivo tiene {bandas} bandas: parece una imagen, no un modelo de elevación. Para calcarlo de fondo usá «{menu} → {item}».':
    'The file has {bandas} bands: it looks like an image, not an elevation model. To trace over it as a background use “{menu} → {item}”.',
  'El GeoTIFF no tiene cotas válidas.': 'The GeoTIFF has no valid elevations.',
  'El archivo no cubre el terreno que marcaste. Fijate que sea el de este predio.':
    'The file does not cover the land you marked. Check that it is the one for this site.',
  'El relieve es el archivo que cargaste, y un GeoTIFF no dice con qué exactitud mide la altura. La informa quien hizo el relevamiento: sin ese dato, los desniveles y los volúmenes salen sin su ±.':
    'The terrain is the file you loaded, and a GeoTIFF does not say how accurately it measures elevation. Whoever did the survey reports that: without it, elevation differences and volumes come out without their ±.',
  'Esta represa se calculó con tu relieve «{archivo}». Cargalo de nuevo para seguir ajustándola: si la calculás sin él, sale con el relieve de la app y el nivel de agua vuelve a empezar.':
    'This dam was calculated with your terrain “{archivo}”. Load it again to keep adjusting it: if you calculate it without it, it uses the app\'s terrain and the water level starts over.',
  'El relieve cambió desde que se calculó esta represa, y dos relieves no miden la altura desde el mismo cero. Calculala otra vez: el nivel de agua vuelve a empezar.':
    'The terrain has changed since this dam was calculated, and two terrains do not measure elevation from the same zero. Calculate it again: the water level starts over.',
  'Ahí el terreno es plano y no hay vaso que llenar. Dibujá el espejo donde haya más desnivel.':
    'The ground is flat there and there is no basin to fill. Draw the water body where there is more elevation difference.',
  'El nivel de agua quedó fuera del espejo. Calculá de nuevo.':
    'The water level fell outside the water body. Calculate again.',
  'relieve «{archivo}»': 'terrain “{archivo}”',
  'Entra en unas {celdas} celdas de lado: cada celda del modelo cubre {ha} ha. El resultado es orientativo — para replantear, cargá un DEM propio (dron o LiDAR) desde el menú Importar.':
    'It fits in some {celdas} cells across: each cell of the model covers {ha} ha. The result is indicative — for stake-out, load your own DEM (drone or LiDAR) from the Import menu.',
  '{pct} % del predio tiene árboles, y este relieve mide las copas':
    '{pct} % of the site has trees, and this terrain measures the treetops',
  'El modelo global de 30 m es de superficie: donde hay árboles, la cota es la de la copa y no la del suelo. En el borde de un monte aparece un escalón que no existe, y desvía las curvas, la pendiente y el camino del agua. Lo comparamos con el modelo oficial de terreno de Uruguay en cuadros de 9 ha: con 10 % o más de árboles, la pendiente se equivocó entre dos y ocho veces más que en campo abierto. Donde la obra pase cerca de un monte, medila en el campo o cargá un relevamiento que vea el suelo (LiDAR o topografía). Uno hecho con fotos de dron también ve las copas.':
    'The global 30 m model is a surface model: where there are trees, the elevation is that of the canopy and not of the ground. At the edge of a woodland a step appears that does not exist, and it bends the contours, the slope and the path of the water. We compared it with Uruguay\'s official ground model in 9 ha squares: with 10 % or more of trees, the slope was wrong by two to eight times more than in open land. Where the works pass near woodland, measure it in the field or load a survey that sees the ground (LiDAR or topography). One made from drone photos also sees the treetops.',

  // ── El nivel que el muro no retiene ─────────────────────────────────────────
  'El muro no retiene el nivel elegido': 'The wall does not hold the chosen level',
  'El nivel de agua elegido, {nivel} m, está arriba de lo que retiene este muro: según el relieve, a los {hasta} m el agua ya se va. Ni el volumen ni el balance se alcanzan así.':
    'The chosen water level, {nivel} m, is above what this wall holds: according to the terrain, at {hasta} m the water already escapes. Neither the volume nor the balance is reached that way.',
  'Según el relieve, este muro no junta agua: apenas lo toca, a los {hasta} m, ya encuentra por dónde irse. El volumen y el balance no describen una represa.':
    'According to the terrain, this wall gathers no water: as soon as it touches it, at {hasta} m, it already finds a way out. The volume and the balance do not describe a dam.',
  'El detalle está abajo, en «El vaso que encuentra el terreno».':
    'The detail is below, in “The basin the terrain gives”.',

  // ── El nivel que el muro no retiene, en el informe, el archivo y la reserva ───
  'El relieve mide cada {paso} m y este muro tiene {muro}: a esa escala puede no ver la quebrada que el muro cierra. Antes de decidir, medí el sitio con nivel.':
    'The terrain measures every {paso} m and this wall is {muro}: at that scale it may not see the ravine the wall closes. Before deciding, measure the site with a level.',
  'el muro no retiene ese nivel': 'the wall does not hold that level',
  '{nombre} se archivó con más agua de la que retiene su muro: según el relieve, a los {hasta} m ya se va. Acá entra con el volumen archivado, así que bajalo a mano o recalculala con un nivel que aguante.':
    '{nombre} was archived with more water than its wall holds: according to the terrain, at {hasta} m it already escapes. It comes in here with the archived volume, so lower it by hand or recalculate it with a level that holds.',

  // ── La entrada de la línea, y las siglas del balance ────────────────────────
  'Entrada de la línea': 'Line inlet',
  'ETP': 'PET',
  'ETR': 'AET',
  'P − ETP': 'P − PET',
};
