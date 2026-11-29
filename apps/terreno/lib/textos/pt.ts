import type { Catalogo } from '@arteytierra/i18n/catalogo';

/**
 * acequia en portugués de Brasil.
 *
 * La clave es la oración en castellano del componente; el porqué está en
 * `packages/i18n/src/catalogo.ts` y el alcance en `./index.ts`.
 *
 * **Lo que no se traduce y no es un olvido:** los nombres de plan —`Semilla`,
 * `Personal`, `Profesional`, `Estudio`— son el catálogo de
 * `packages/config/src/acequia.ts` y una sola fuente; `Mercado Pago`,
 * `PayPal`, `Supabase Auth` y `Google` son nombres propios; y `Ley 24.240`
 * es la ley argentina que rige el contrato, así que se nombra como se llama.
 * Lo que sí se traduce es la oración que la cita, porque es información para
 * quien compra, no el texto legal: el contrato está en `/terminos` y sigue
 * en castellano a propósito.
 *
 * El tratamiento es «você» de corrido. El castellano de la casa es voseo
 * rioplatense y el imperativo de segunda persona —«Ingresá», «Marcá»— no
 * tiene equivalente natural: en portugués de Brasil la forma viva del
 * imperativo es la de tercera persona («Entre», «Marque»).
 */
export const pt: Catalogo = {
  // ── Ingreso ──────────────────────────────────────────────────────────────
  'Ingresá para acceder a la herramienta': 'Entre para acessar a ferramenta',
  'Botón de arrepentimiento': 'Botão de arrependimento',
  'Términos': 'Termos',
  'Privacidad': 'Privacidade',
  'Tu sesión terminó por seguridad. Volvé a ingresar para continuar.':
    'Sua sessão terminou por segurança. Entre novamente para continuar.',
  'El enlace venció o ya fue utilizado. Solicitá uno nuevo si necesitás recuperar el acceso.':
    'O link venceu ou já foi utilizado. Peça um novo se precisar recuperar o acesso.',
  'El enlace no es válido. Ingresá nuevamente desde esta pantalla.':
    'O link não é válido. Entre novamente a partir desta tela.',
  'La contraseña se actualizó. Ya podés ingresar con la nueva clave.':
    'A senha foi atualizada. Já pode entrar com a senha nova.',
  'Ingresá para completar los datos que faltan en tu cuenta.':
    'Entre para completar os dados que faltam na sua conta.',
  'Email o contraseña incorrectos.': 'E-mail ou senha incorretos.',
  'No pudimos abrir el acceso con Google. Probá nuevamente.':
    'Não conseguimos abrir o acesso com o Google. Tente novamente.',
  'Esperá unos minutos antes de solicitar otro correo.':
    'Espere alguns minutos antes de pedir outro e-mail.',
  'Si existe una cuenta con ese correo, vas a recibir un enlace seguro para cambiar la contraseña.':
    'Se existir uma conta com esse e-mail, você vai receber um link seguro para trocar a senha.',
  'Recuperar acceso': 'Recuperar acesso',
  'Te enviaremos un enlace seguro al correo de tu cuenta.':
    'Vamos enviar um link seguro para o e-mail da sua conta.',
  'Email': 'E-mail',
  'Enviando…': 'Enviando…',
  'Enviar enlace': 'Enviar link',
  'Volver a ingresar': 'Voltar a entrar',
  'Redirigiendo…': 'Redirecionando…',
  'Continuar con Google': 'Continuar com o Google',
  'o': 'ou',
  'Contraseña': 'Senha',
  'Olvidé mi contraseña': 'Esqueci minha senha',
  'Ingresando…': 'Entrando…',
  'Ingresar': 'Entrar',
  '¿No tenés cuenta?': 'Ainda não tem conta?',
  'Creá una gratis': 'Crie uma de graça',

  // ── Registro ─────────────────────────────────────────────────────────────
  'Creá tu cuenta': 'Crie sua conta',
  'Ingresá para continuar con Acequia': 'Entre para continuar com a acequia',
  'La prueba comercial ofrece {dias} días de acceso completo al plan Personal con un medio de pago autorizado. Si cancelás antes del primer cobro, continuás en Semilla con acceso limitado. Profesional y Estudio se cobran desde el primer día.':
    'O teste comercial oferece {dias} dias de acesso completo ao plano Personal com um meio de pagamento autorizado. Se você cancelar antes da primeira cobrança, continua no Semilla com acesso limitado. Profesional e Estudio são cobrados desde o primeiro dia.',
  'Crear la cuenta es gratis. Empezás en Semilla, con un proyecto y sin ningún cobro asociado; los planes pagos se contratan después, desde tu cuenta.':
    'Criar a conta é de graça. Você começa no Semilla, com um projeto e sem nenhuma cobrança; os planos pagos são contratados depois, pela sua conta.',
  'La contraseña necesita al menos 8 caracteres.': 'A senha precisa de pelo menos 8 caracteres.',
  'Ese email ya tiene cuenta. Probá ingresar.': 'Esse e-mail já tem conta. Tente entrar.',
  'No pudimos crear la cuenta. Revisá los datos e intentá de nuevo.':
    'Não conseguimos criar a conta. Confira os dados e tente de novo.',
  'Te enviamos un email para confirmar tu cuenta. Revisá tu bandeja (y el spam).':
    'Enviamos um e-mail para confirmar sua conta. Confira sua caixa de entrada (e o spam).',
  'No pudimos abrir el registro con Google. Probá nuevamente.':
    'Não conseguimos abrir o cadastro com o Google. Tente novamente.',
  'Ir a ingresar': 'Ir para entrar',
  'Crear cuenta con Google': 'Criar conta com o Google',
  'Nombre': 'Nome',
  'Cómo te llamás': 'Como você se chama',
  'Mínimo 8 caracteres': 'Mínimo de 8 caracteres',
  'Creando cuenta…': 'Criando conta…',
  'Crear cuenta': 'Criar conta',
  'Al crear tu cuenta aceptás los': 'Ao criar sua conta você aceita os',
  'Términos de Servicio': 'Termos de Serviço',
  'y la': 'e a',
  'Política de Privacidad': 'Política de Privacidade',
  '¿Ya tenés cuenta?': 'Já tem conta?',
  'Ingresá': 'Entre',

  // ── Nueva contraseña ─────────────────────────────────────────────────────
  'Seguridad de la cuenta': 'Segurança da conta',
  'Elegí una nueva contraseña.': 'Escolha uma senha nova.',
  'Nueva contraseña': 'Senha nova',
  'Repetir contraseña': 'Repetir a senha',
  'Usá al menos 8 caracteres.': 'Use pelo menos 8 caracteres.',
  'Las contraseñas no coinciden.': 'As senhas não coincidem.',
  'El enlace venció o no pudimos actualizar la contraseña. Solicitá uno nuevo.':
    'O link venceu ou não conseguimos atualizar a senha. Peça um novo.',
  'Guardando…': 'Salvando…',
  'Guardar contraseña': 'Salvar senha',

  // ── Bienvenida ───────────────────────────────────────────────────────────
  'Ubicá el predio': 'Localize a propriedade',
  'Buscá una localidad, dirección o coordenada y acercate hasta reconocer el lugar.':
    'Procure uma cidade, endereço ou coordenada e aproxime até reconhecer o lugar.',
  'Marcá sus límites': 'Marque os limites',
  'Cargá al menos tres mojones. La superficie y el perímetro se actualizan mientras trazás.':
    'Marque pelo menos três pontos. A área e o perímetro se atualizam enquanto você traça.',
  'Empezá por las raíces': 'Comece pelas raízes',
  'Leé primero clima y relieve; después sumá agua, suelo, cobertura y contexto.':
    'Leia primeiro clima e relevo; depois some água, solo, cobertura e contexto.',
  'Contrastá lo remoto': 'Confronte o dado remoto',
  'Usá la fuente, escala y confianza para decidir qué verificar en campo.':
    'Use a fonte, a escala e a confiança para decidir o que verificar em campo.',
  'Diseñá una alternativa': 'Desenhe uma alternativa',
  'Trazá una hipótesis, guardala y comparala con otra antes de intervenir.':
    'Trace uma hipótese, salve e compare com outra antes de intervir.',
  'Mi cuenta': 'Minha conta',
  'Tu cuenta está casi lista.': 'Sua conta está quase pronta.',
  'Completá tu nombre para personalizar la experiencia.':
    'Complete seu nome para personalizar a experiência.',
  'Completar cuenta': 'Completar conta',
  'Bienvenida': 'Boas-vindas',
  'Bienvenida, {nombre}': 'Boas-vindas, {nombre}',
  'Leé el territorio antes de intervenirlo.': 'Leia o território antes de intervir nele.',
  'Este recorrido te lleva de un mapa vacío a una primera hipótesis territorial. No hace falta usar todas las herramientas en la primera sesión.':
    'Este percurso leva você de um mapa vazio a uma primeira hipótese territorial. Não é preciso usar todas as ferramentas na primeira sessão.',
  'Prepará una pregunta concreta.': 'Prepare uma pergunta concreta.',
  'Por ejemplo: por dónde captar agua, dónde ubicar un acceso o qué sector conviene observar con más detalle.':
    'Por exemplo: por onde captar água, onde colocar um acesso ou que setor vale observar com mais detalhe.',
  'Empezar en el mapa': 'Começar no mapa',
  'Abrir la guía de uso': 'Abrir o guia de uso',
  'La guía explica fuentes, cruces, escala y limitaciones.':
    'O guia explica fontes, cruzamentos, escala e limitações.',

  // ── Cuenta ───────────────────────────────────────────────────────────────
  'Sin cargo': 'Sem cobrança',
  'El plan Semilla no tiene ningún cobro asociado.':
    'O plano Semilla não tem nenhuma cobrança associada.',
  'En prueba': 'Em teste',
  'El detalle y la baja están más abajo.': 'O detalhe e o cancelamento estão mais abaixo.',
  'Al día': 'Em dia',
  'Vencido': 'Vencido',
  'El acceso volvió a Semilla. El detalle está más abajo.':
    'O acesso voltou para o Semilla. O detalhe está mais abaixo.',
  'Diste de baja la suscripción. El detalle está más abajo.':
    'Você cancelou a assinatura. O detalhe está mais abaixo.',
  'Volver al mapa': 'Voltar ao mapa',
  'Cuenta': 'Conta',
  'Tu plan, tus datos y tus decisiones.': 'Seu plano, seus dados e suas decisões.',
  'El plan que ves acá es el que el servidor usa para habilitar las herramientas.':
    'O plano que você vê aqui é o que o servidor usa para liberar as ferramentas.',
  'Plan actual': 'Plano atual',
  'Acceso efectivo calculado en el servidor.': 'Acesso efetivo calculado no servidor.',
  'Sesión protegida con Supabase Auth.': 'Sessão protegida com Supabase Auth.',
  'Cobro': 'Cobrança',
  'Falta completar tu nombre.': 'Falta completar seu nome.',
  'La cuenta funciona, pero la bienvenida y los mensajes no pueden personalizarse todavía.':
    'A conta funciona, mas as boas-vindas e as mensagens ainda não podem ser personalizadas.',
  'Estás en Semilla, sin ningún cobro': 'Você está no Semilla, sem nenhuma cobrança',
  'Semilla incluye un proyecto. Los planes pagos amplían el límite y las herramientas, y se dan de baja desde acá mismo, en un clic.':
    'O Semilla inclui um projeto. Os planos pagos ampliam o limite e as ferramentas, e são cancelados aqui mesmo, em um clique.',
  'Ver planes': 'Ver planos',
  'Guía de uso y fuentes': 'Guia de uso e fontes',

  // ── Selector de idioma ───────────────────────────────────────────────────
  'Idioma': 'Idioma',
  'La interfaz de acequia. El contenido territorial —las fichas de ecorregión, el informe y la guía— todavía sale en castellano.':
    'A interface da acequia. O conteúdo territorial —as fichas de ecorregião, o relatório e o guia— ainda sai em espanhol.',
  'Guardar idioma': 'Salvar idioma',
  'Listo. La interfaz queda en este idioma en todos tus navegadores.':
    'Pronto. A interface fica neste idioma em todos os seus navegadores.',
  'No pudimos guardar el idioma. Probá de nuevo.':
    'Não conseguimos salvar o idioma. Tente de novo.',

  // ── Completar cuenta ─────────────────────────────────────────────────────
  'Volver a mi cuenta': 'Voltar para minha conta',
  'Cuenta incompleta': 'Conta incompleta',
  'Terminemos de preparar tu acceso.': 'Vamos terminar de preparar seu acesso.',
  'Tu sesión está activa y tus proyectos están seguros. Sólo falta cómo querés que te llamemos.':
    'Sua sessão está ativa e seus projetos estão seguros. Só falta como você quer ser chamado.',
  'Nombre completo': 'Nome completo',
  'Cómo querés que te llamemos': 'Como você quer ser chamado',
  'Lo usamos para personalizar la bienvenida y las comunicaciones de la cuenta. No modifica el correo con el que ingresás.':
    'Usamos para personalizar as boas-vindas e as comunicações da conta. Não muda o e-mail com que você entra.',
  'No pudimos guardar los cambios.': 'Não conseguimos salvar as alterações.',
  'Guardar y continuar': 'Salvar e continuar',

  // ── Canje de invitación ──────────────────────────────────────────────────
  'acequia · Invitación': 'acequia · Convite',
  'Activá tu prueba': 'Ative seu teste',
  'Ingresá tu código y desbloqueá el plan por unos días, sin tarjeta.':
    'Informe seu código e libere o plano por alguns dias, sem cartão.',
  'No pudimos activar el código.': 'Não conseguimos ativar o código.',
  'No pudimos activar el código. Probá de nuevo.':
    'Não conseguimos ativar o código. Tente de novo.',
  '¡Listo! Tu prueba de {dias} días está activa.':
    'Pronto! Seu teste de {dias} dias está ativo.',
  'Te llevamos al mapa…': 'Levando você ao mapa…',
  'Código de invitación': 'Código de convite',
  'Activando…': 'Ativando…',
  'Activar mi prueba': 'Ativar meu teste',
  'Ir al mapa': 'Ir ao mapa',

  // ── Suscripción ──────────────────────────────────────────────────────────
  'Suscripción': 'Assinatura',
  'Listo. Cancelaste durante la prueba, así que no se te cobró nada.':
    'Pronto. Você cancelou durante o teste, então não foi cobrado nada.',
  'Listo. No se renueva más, y tenés acceso hasta el {fecha}.':
    'Pronto. Não renova mais, e você tem acesso até {fecha}.',
  'Listo. La suscripción quedó dada de baja.': 'Pronto. A assinatura foi cancelada.',
  'No pudimos dar de baja la suscripción.': 'Não conseguimos cancelar a assinatura.',
  'Estás en la prueba de {dias} días': 'Você está no teste de {dias} dias',
  'Tu suscripción': 'Sua assinatura',
  'Estado': 'Estado',
  'Primer cobro': 'Primeira cobrança',
  'Próximo cobro': 'Próxima cobrança',
  'No hay más cobros': 'Não há mais cobranças',
  'Sin cobro programado': 'Sem cobrança programada',
  'Medio de pago': 'Meio de pagamento',
  'Sin cobro': 'Sem cobrança',
  'Si das de baja antes del {fecha}, no se te cobra nada.':
    'Se cancelar antes de {fecha}, não é cobrado nada.',
  '¿Te queda chico?': 'Ficou pequeno?',
  '¿Necesitás más?': 'Precisa de mais?',
  'Podés pasar a': 'Você pode passar para',
  '{plan} (el alta la hacemos nosotros: escribinos)':
    '{plan} (a ativação fazemos nós: fale com a gente)',
  'Cerramos esta prueba sin cobrarte y arranca el plan nuevo.':
    'Encerramos este teste sem cobrar nada e o plano novo começa.',
  'Cerramos esta suscripción y arranca la nueva.':
    'Encerramos esta assinatura e a nova começa.',
  'Este acceso fue otorgado a mano y no tiene ningún cobro asociado, así que no hay nada que dar de baja. Si querés cerrarlo, escribinos.':
    'Este acesso foi concedido manualmente e não tem nenhuma cobrança associada, então não há nada para cancelar. Se quiser encerrá-lo, fale com a gente.',
  'Dar de baja la suscripción': 'Cancelar a assinatura',
  '¿Damos de baja? No se te va a cobrar nada.': 'Cancelamos? Não vai ser cobrado nada.',
  '¿Damos de baja la renovación?': 'Cancelamos a renovação?',
  'Perdés el acceso al plan y volvés a Semilla.':
    'Você perde o acesso ao plano e volta para o Semilla.',
  'No se cobra más. Conservás el acceso hasta que termine el período que ya pagaste.':
    'Não se cobra mais. Você mantém o acesso até terminar o período que já pagou.',
  'Dando de baja…': 'Cancelando…',
  'Sí, dar de baja': 'Sim, cancelar',
  'Mejor no': 'Melhor não',
  'Podés arrepentirte dentro de los 10 días de contratado y pedir el reintegro, según el artículo 34 de la Ley 24.240.':
    'Você pode se arrepender dentro de 10 dias da contratação e pedir o reembolso, conforme o artigo 34 da Ley 24.240.',

  // Los rótulos de estado salen de `lib/suscripcionEstado.ts`, que devuelve
  // castellano y se traduce en el borde: `t(rotuloEstado(...))`. Es la ventaja
  // de que la clave sea el castellano —no hay que tocar el motor—.
  'Activa, sin renovación': 'Ativa, sem renovação',
  'Activa': 'Ativa',
  'Vencida': 'Vencida',
  'Dada de baja': 'Cancelada',

  // ─── /mapa · el riel de navegación ────────────────────────────────────────
  // Los `label` de TAB_DEFS y GRUPOS_RIEL son castellano y se traducen donde se
  // dibujan (ver `components/mapa/riel.tsx`): los `id` no se tocan nunca porque
  // los usan entitlements, snapshots y la paleta de Ctrl+K.
  'Tu terreno': 'Seu terreno',
  'Lugar': 'Lugar',
  '1 · Clima y contexto': '1 · Clima e contexto',
  '1 Clima': '1 Clima',
  '2 · Relieve y suelo': '2 · Relevo e solo',
  '2 Relieve': '2 Relevo',
  '3 · Agua': '3 · Água',
  '3 Agua': '3 Água',
  '4 · Zonas, sectores e infraestructuras': '4 · Zonas, setores e infraestruturas',
  '4 Zonas': '4 Zonas',
  '5 · Sistemas productivos': '5 · Sistemas produtivos',
  '5 Prod.': '5 Prod.',

  'Mojones': 'Marcos',
  'Topografía': 'Topografia',
  'Suelo': 'Solo',
  'Cobertura': 'Cobertura',
  'Aptitud': 'Aptidão',
  'Análisis': 'Análise',
  'Clima': 'Clima',
  'Calendario': 'Calendário',
  'Cuenca': 'Bacia',
  'Represas': 'Barragens',
  'Red de servicios': 'Rede de serviços',
  'Riego': 'Irrigação',
  'Swales': 'Swales',
  'Captación': 'Captação',
  'Balance de agua': 'Balanço de água',
  'Solar': 'Solar',
  'Sombras': 'Sombras',
  'Visibilidad': 'Visibilidade',
  'Contexto': 'Contexto',
  'Entorno': 'Entorno',
  'Carbono': 'Carbono',
  'Zonas': 'Zonas',
  'Master plan': 'Master plan',
  'Sectores': 'Setores',
  'Caminos': 'Caminhos',
  'Cortinas': 'Quebra-ventos',
  'Cortafuegos': 'Aceiros',
  'Infraestructuras': 'Infraestruturas',
  'Elementos': 'Elementos',
  'Pastoreo': 'Pastoreio',
  'Silvopastura': 'Silvipastoril',
  'Keyline': 'Keyline',
  'Producción': 'Produção',
  'Economía': 'Economia',
  'Proyectos': 'Projetos',

  '{grupo} — abre {herramienta}': '{grupo} — abre {herramienta}',
  '{herramienta} · plan pago': '{herramienta} · plano pago',
  'Mostrar menos': 'Mostrar menos',
  'Más herramientas ({cantidad})': 'Mais ferramentas ({cantidad})',
  'Menos': 'Menos',
  'Más': 'Mais',
  'Presupuesto — economía del proyecto': 'Orçamento — economia do projeto',
  'Presup.': 'Orçam.',
  'Archivo — guardar, importar y exportar': 'Arquivo — salvar, importar e exportar',
  'Archivo': 'Arquivo',
  'Ajustes': 'Ajustes',
  'Dibujando… terminá el trazo para volver': 'Desenhando… termine o traço para voltar',

  // ─── /mapa · la barra superior ────────────────────────────────────────────
  'Mostrar/ocultar panel': 'Mostrar/ocultar painel',
  'Proyecto sin guardar': 'Projeto não salvo',
  'Capturar mapa · plan pago': 'Capturar mapa · plano pago',
  'Capturar mapa — editor de plano (rótulo + leyenda)':
    'Capturar mapa — editor de prancha (legenda + selo)',
  'Capturar': 'Capturar',
  'Guardar PNG del mapa · plan pago': 'Salvar PNG do mapa · plano pago',
  'Guardar PNG del mapa': 'Salvar PNG do mapa',
  'Deshacer (Ctrl+Z)': 'Desfazer (Ctrl+Z)',
  'Rehacer (Ctrl+Shift+Z)': 'Refazer (Ctrl+Shift+Z)',

  // El estado del guardado en la nube.
  'Guardando en la nube': 'Salvando na nuvem',
  'Guardado': 'Salvo',
  'Guardado en la nube': 'Salvo na nuvem',
  'En la nube': 'Na nuvem',
  'Proyecto: {nombre}': 'Projeto: {nombre}',
  'Sin guardar': 'Não salvo',
  'El trabajo todavía no está en la nube': 'O trabalho ainda não está na nuvem',

  // ─── /mapa · la paleta de comandos (Ctrl+K) ───────────────────────────────
  // Las `keywords` no son texto de pantalla: son lo que alguien tipea para
  // encontrar el comando. Se traducen igual —quien busca «relevo» no encuentra
  // «relieve»— y en cada idioma pueden ser los sinónimos que convengan,
  // incluidos los castellanos, que acá se dejan a propósito.
  'Ir a': 'Ir para',
  'pestaña panel': 'aba painel pestaña',
  'Herramienta': 'Ferramenta',
  'dibujar dibujo': 'desenhar desenho dibujar',
  'Acción': 'Ação',
  'Guardar en la nube': 'Salvar na nuvem',
  'supabase proyecto': 'supabase projeto salvar nuvem',
  'Deshacer': 'Desfazer',
  'Rehacer': 'Refazer',
  'Exportar': 'Exportar',
  'Informe PDF': 'Relatório PDF',
  'reporte imprimir': 'relatorio imprimir informe',
  'Imagen PNG del plano': 'Imagem PNG da prancha',
  'captura foto': 'captura foto imagem',
  'GeoTIFF de elevación': 'GeoTIFF de elevação',
  'mde dem relieve raster qgis': 'mdt dem relevo raster qgis mde',
  'MDE (puntos XYZ)': 'MDT (pontos XYZ)',
  'dem relieve cotas nube': 'dem relevo cotas nuvem mdt',
  'Calcular topografía': 'Calcular topografia',
  'elevación shader': 'elevacao relevo shader',
  'Capas': 'Camadas',
  'Plantilla: Escala de permanencia (Keyline)': 'Modelo: Escala de permanência (Keyline)',
  'yeomans capas': 'yeomans camadas',
  'Activar / desactivar SNAP': 'Ativar / desativar SNAP',
  'f3 imán': 'f3 ima',
  'Activar / desactivar ORTO': 'Ativar / desativar ORTO',
  'Vista': 'Exibição',
  'Mostrar panel de Capas': 'Mostrar painel de Camadas',
  'Mostrar / ocultar panel lateral': 'Mostrar / ocultar painel lateral',
  'Ver atajos de teclado': 'Ver atalhos do teclado',
  'help shortcuts': 'ajuda atalhos help shortcuts',
  'ayuda manual tutorial cómo funciona': 'ajuda manual tutorial como funciona',

  // ─── /mapa · Archivo y Ajustes ────────────────────────────────────────────
  'Proyecto': 'Projeto',
  'Guardar como…': 'Salvar como…',
  'Mis proyectos': 'Meus projetos',
  'Importar': 'Importar',
  'Imagen (PNG/JPG)': 'Imagem (PNG/JPG)',
  'GeoTIFF (dron / IGN)': 'GeoTIFF (drone / oficial)',
  'MDE propio (relieve)': 'MDT próprio (relevo)',
  'Enviar devolución del piloto': 'Enviar devolutiva do piloto',
  'Atajos de teclado': 'Atalhos do teclado',
  // El tema es el discriminante usado como rótulo, en minúscula y con
  // `capitalize` del CSS: las claves son las palabras tal cual se muestran.
  'Tema': 'Tema',
  'claro': 'claro',
  'oscuro': 'escuro',
  'sepia': 'sépia',
  'Datos del profesional…': 'Dados do profissional…',
  'Mi cuenta · {plan}': 'Minha conta · {plan}',
  'Sesión: {usuario}': 'Sessão: {usuario}',
  'Cerrar sesión': 'Sair da conta',

  // ─── /mapa · el panel lateral ─────────────────────────────────────────────
  'Ocultar panel': 'Ocultar painel',
  'Ubicar el predio': 'Localizar a propriedade',
  'Limpiar': 'Limpar',
  '⚠ El polígono tiene lados que se cruzan.': '⚠ O polígono tem lados que se cruzam.',
  'Ordenar auto': 'Ordenar auto',
  'Empecemos por tu tierra 🌱': 'Vamos começar pela sua terra 🌱',
  'Marcá tu terreno': 'Marque seu terreno',
  'Dibujá los mojones en el mapa, cargá coordenadas o importá un archivo.':
    'Desenhe os marcos no mapa, insira coordenadas ou importe um arquivo.',
  'Escuchá lo que dice': 'Escute o que ele diz',
  'Subí la Escala de Permanencia desde el riel: 1 Clima, 2 Relieve, 3 Agua. El terreno te cuenta lo esencial antes de dibujar nada.':
    'Suba a Escala de Permanência pela barra lateral: 1 Clima, 2 Relevo, 3 Água. O terreno conta o essencial antes de você desenhar nada.',
  'Diseñá encima': 'Desenhe em cima',
  'Zonas y sistemas productivos (4 y 5). Al final, el Presupuesto y tu informe, listos para compartir.':
    'Zonas e sistemas produtivos (4 e 5). No fim, o Orçamento e o seu relatório, prontos para compartilhar.',
  'Cargar terreno de ejemplo': 'Carregar terreno de exemplo',
  '…o agregá tus mojones abajo o haciendo clic en el mapa.':
    '…ou adicione seus marcos abaixo ou clicando no mapa.',

  'Hacé clic en el mapa…': 'Clique no mapa…',
  'Agregar pin': 'Adicionar pino',
  'Cancelar': 'Cancelar',
  'Ícono': 'Ícone',
  'Color del marcador': 'Cor do marcador',

  'Elegí un símbolo y hacé clic en el mapa para colocar infraestructuras y elementos. Aparecen como pines editables (en Mojones · Puntos de referencia).':
    'Escolha um símbolo e clique no mapa para colocar infraestruturas e elementos. Aparecem como pinos editáveis (em Marcos · Pontos de referência).',
  'Hacé clic en el mapa: {simbolo}': 'Clique no mapa: {simbolo}',
  'Ningún símbolo seleccionado.': 'Nenhum símbolo selecionado.',
  'Con qué técnica de tierra o de paja se puede construir acá sale de la serie climática mensual. *Traela desde Clima* y vuelve.':
    'Com qual técnica de terra ou de palha se pode construir aqui sai da série climática mensal. *Traga ela em Clima* e volte.',

  'Elegí un elemento y colocalo *a escala real* sobre el mapa. Los redondos y los vehículos se estampan con un clic (el sello queda activo para poner varios); los *canteros y masas* se dibujan a mano (clic en cada vértice, Enter para cerrar). Se ven también en la vista 3D.':
    'Escolha um elemento e coloque ele *em escala real* sobre o mapa. Os redondos e os veículos são estampados com um clique (o carimbo fica ativo para colocar vários); os *canteiros e maciços* se desenham à mão (clique em cada vértice, Enter para fechar). Aparecem também na vista 3D.',
  'Dibujá el contorno de {elemento}': 'Desenhe o contorno de {elemento}',
  '· Enter para cerrar': '· Enter para fechar',
  'Colocá en el mapa: {elemento}': 'Coloque no mapa: {elemento}',
  'Ningún elemento seleccionado.': 'Nenhum elemento selecionado.',

  'Visibilidad (viewshed)': 'Visibilidade (viewshed)',
  'Calculá primero la *topografía* (grilla densa) para analizar la visibilidad del terreno.':
    'Calcule primeiro a *topografia* (grade densa) para analisar a visibilidade do terreno.',
  'Altura del observador (m)': 'Altura do observador (m)',
  'Persona ≈ 1,7 m · vivienda ≈ 3–6 m · torre/molino ≈ 10–20 m.':
    'Pessoa ≈ 1,7 m · casa ≈ 3–6 m · torre/moinho ≈ 10–20 m.',
  'Elegir otro punto': 'Escolher outro ponto',
  'Elegir punto de observación': 'Escolher ponto de observação',
  'Área visible': 'Área visível',

  // ─── /mapa · la barra de estado y el banner del modo ──────────────────────
  'Listo': 'Pronto',
  'Midiendo': 'Medindo',
  'Seleccionar': 'Selecionar',
  'Elemento seleccionado': 'Elemento selecionado',
  'Dibujando {herramienta}': 'Desenhando {herramienta}',
  'Dibujando': 'Desenhando',
  'Dibujando zona': 'Desenhando zona',
  'Dibujando sector': 'Desenhando setor',
  'Trazando cortina': 'Traçando quebra-vento',
  'Trazando camino': 'Traçando caminho',
  'Colocando pin': 'Colocando pino',
  'Colocando elemento': 'Colocando elemento',
  'Colocando árbol': 'Colocando árvore',
  'Marcá el punto de cierre': 'Marque o ponto de fechamento',
  'Marcá el punto de observación': 'Marque o ponto de observação',
  'Marcá la casa': 'Marque a casa',
  'Marcá la tranquera': 'Marque a porteira',
  'Agregando mojones': 'Adicionando marcos',

  'Enter finaliza · Esc cancela': 'Enter finaliza · Esc cancela',
  'falta 1 punto para cerrar · Esc cancela': 'falta 1 ponto para fechar · Esc cancela',
  'faltan {cuantos} puntos para cerrar · Esc cancela':
    'faltam {cuantos} pontos para fechar · Esc cancela',
  'Dibujando {forma} — 1 punto · {cola}': 'Desenhando {forma} — 1 ponto · {cola}',
  'Dibujando {forma} — {puntos} puntos · {cola}':
    'Desenhando {forma} — {puntos} pontos · {cola}',
  'Dibujando zona — {vertices} vértices · Enter finaliza · Esc cancela':
    'Desenhando zona — {vertices} vértices · Enter finaliza · Esc cancela',
  'Dibujando sector — {vertices} vértices · Enter finaliza · Esc cancela':
    'Desenhando setor — {vertices} vértices · Enter finaliza · Esc cancela',
  '{trazando} — {puntos} puntos · Enter finaliza · Esc cancela':
    '{trazando} — {puntos} pontos · Enter finaliza · Esc cancela',
  'Hacé clic en el mapa para colocar el pin': 'Clique no mapa para colocar o pino',
  'Hacé clic en el mapa para plantar el árbol': 'Clique no mapa para plantar a árvore',
  'Hacé clic en el mapa para elegir el punto de observación':
    'Clique no mapa para escolher o ponto de observação',
  'Hacé clic en el mapa para elegir el punto de cierre de la cuenca':
    'Clique no mapa para escolher o ponto de fechamento da bacia',
  'Midiendo — {puntos} puntos · distancia · área · ∠ · Backspace borra · Enter/Esc limpia':
    'Medindo — {puntos} pontos · distância · área · ∠ · Backspace apaga · Enter/Esc limpa',
  'Clic en el punto final de la cota': 'Clique no ponto final da cota',
  'Clic en el punto inicial de la cota': 'Clique no ponto inicial da cota',
  'Dibujando {forma} — hacé clic para el primer punto · Esc cancela':
    'Desenhando {forma} — clique para o primeiro ponto · Esc cancela',
  'Hacé clic en el mapa para agregar un mojón': 'Clique no mapa para adicionar um marco',
  'Descartar': 'Descartar',

  '1 mojón{area}': '1 marco{area}',
  '{cuantos} mojones{area}': '{cuantos} marcos{area}',
  ' · {ha} ha': ' · {ha} ha',
  'Coordenadas del cursor': 'Coordenadas do cursor',
  'Snap a puntos (F3)': 'Snap em pontos (F3)',
  'Modo ortogonal 90° (F8)': 'Modo ortogonal 90° (F8)',
  'Escala gráfica aproximada': 'Escala gráfica aproximada',
  'Paleta de comandos (Ctrl+K)': 'Paleta de comandos (Ctrl+K)',
  'Atajos de teclado (?)': 'Atalhos do teclado (?)',
  'Escribí el largo en metros (usa la dirección del cursor) o largo<ángulo':
    'Digite o comprimento em metros (usa a direção do cursor) ou comprimento<ângulo',
  '20 · 20<90': '20 · 20<90',
  '+punto': '+ponto',

  // ─── /mapa · el popover de CAD ────────────────────────────────────────────
  'Archivo CAD / plano de referencia': 'Arquivo CAD / planta de referência',
  'Archivo CAD / plano': 'Arquivo CAD / planta',
  'Exportar dibujos a DXF (AutoCAD)': 'Exportar desenhos para DXF (AutoCAD)',
  'Importar un archivo DXF': 'Importar um arquivo DXF',
  'Pegar una imagen de plano para calcar encima':
    'Colar uma imagem de planta para decalcar em cima',
  'Pegar plano': 'Colar planta',
  'Opacidad plano': 'Opacidade planta',
  'Quitar plano': 'Remover planta',
  'Arrastrá ↙ ↗ para escalar y ✥ para mover.': 'Arraste ↙ ↗ para escalar e ✥ para mover.',
  'Importar un GeoTIFF de dron o IGN (se georreferencia solo)':
    'Importar um GeoTIFF de drone ou oficial (se georreferencia sozinho)',
  'Importar un modelo de elevación propio (dron RTK, estación total, MDE oficial). Reemplaza al satelital para las curvas de nivel.':
    'Importar um modelo de elevação próprio (drone RTK, estação total, MDT oficial). Substitui o de satélite para as curvas de nível.',
  'MDE propio': 'MDT próprio',
  'MDE propio ✓': 'MDT próprio ✓',
  'Volver al modelo satelital': 'Voltar ao modelo de satélite',

  // ─── /mapa · la barra de dibujo ───────────────────────────────────────────
  'Seleccionar / borrar': 'Selecionar / apagar',
  'Línea': 'Linha',
  'Rectángulo (2 esquinas)': 'Retângulo (2 cantos)',
  'Polígono libre': 'Polígono livre',
  'Flecha': 'Seta',
  'Círculo': 'Círculo',
  'Radio de acción': 'Raio de ação',
  'Curva suave': 'Curva suave',
  'Mano libre (polilínea orgánica)': 'Mão livre (polilinha orgânica)',
  'Punto / marcador': 'Ponto / marcador',
  'Cota (acotar distancia)': 'Cota (cotar distância)',
  'Medir distancia y área (no crea objeto)': 'Medir distância e área (não cria objeto)',
  'Texto': 'Texto',
  'Medir distancia / área': 'Medir distância / área',
  'Curva': 'Curva',
  'Polígono': 'Polígono',
  'Cota': 'Cota',
  'Punto': 'Ponto',
  'Rectángulo': 'Retângulo',
  'Mano libre': 'Mão livre',

  'Clic: centro': 'Clique: centro',
  'Clic: radio': 'Clique: raio',
  'Clic: inicio': 'Clique: início',
  'Clic: fin': 'Clique: fim',
  'Clic: esquina 1': 'Clique: canto 1',
  'Clic: esquina opuesta': 'Clique: canto oposto',
  'Clic: punta': 'Clique: ponta',
  'Clic: colocar punto': 'Clique: colocar ponto',
  '{puntos} pts': '{puntos} pts',
  '{puntos} pts / mín {minimo}': '{puntos} pts / mín {minimo}',

  'Color del elemento': 'Cor do elemento',
  'Mover atrás': 'Mover para trás',
  'Mover adelante': 'Mover para frente',
  'Sin nombre…': 'Sem nome…',
  'Elegir color de dibujo': 'Escolher cor do desenho',
  'Finalizar (Enter)': 'Finalizar (Enter)',
  'Cancelar (Esc)': 'Cancelar (Esc)',
  'Propiedades / transformar elemento': 'Propriedades / transformar elemento',
  'Eliminar seleccionado (Supr)': 'Excluir selecionado (Del)',
  'Mostrar herramientas de dibujo': 'Mostrar ferramentas de desenho',
  'Ocultar barra de herramientas': 'Ocultar barra de ferramentas',
  'Factor de escala': 'Fator de escala',
  'Ángulo (° antihorario)': 'Ângulo (° anti-horário)',
  'Distancia de desfase (m). Negativo = lado opuesto':
    'Distância de deslocamento (m). Negativo = lado oposto',
  'Desfasar / offset': 'Deslocar / offset',
  'Radio de redondeo (m)': 'Raio de arredondamento (m)',
  'Redondear esquinas (fillet)': 'Arredondar cantos (fillet)',
  'Chaflán': 'Chanfro',
  'Distancia de chaflán (m)': 'Distância do chanfro (m)',
  'Achaflanar esquinas (chamfer)': 'Chanfrar cantos (chamfer)',
  'Espejo horizontal': 'Espelho horizontal',
  'Espejo vertical': 'Espelho vertical',
  'Paso (m)': 'Passo (m)',
  'Matriz rectangular': 'Matriz retangular',
  'Ángulo total (°)': 'Ângulo total (°)',
  'Matriz polar': 'Matriz polar',

  // ─── /mapa · lo que la app contesta ───────────────────────────────────────
  'Modelo de elevación cargado: {px} px, paso ≈ {paso}, cotas {min}–{max} m{epsg}. Ahora {derivados} salen de este archivo.':
    'Modelo de elevação carregado: {px} px, passo ≈ {paso}, cotas {min}–{max} m{epsg}. Agora {derivados} saem deste arquivo.',
  'las curvas de nivel': 'as curvas de nível',
  'las curvas de nivel, el sombreado de pendientes y los análisis':
    'as curvas de nível, o sombreamento de declividades e as análises',
  'No se pudo leer el modelo de elevación.': 'Não foi possível ler o modelo de elevação.',
  'Se colocaron {cuantos} swales en el plano (pestaña Caminos). Podés editarlos o exportarlos.':
    'Foram colocados {cuantos} swales na prancha (aba Caminhos). Você pode editar ou exportar.',
  'Primero calculá la topografía (Topografía → Calcular).':
    'Calcule primeiro a topografia (Topografia → Calcular).',
  'No se detectaron líneas de cresta claras en el predio.':
    'Não foram detectadas linhas de crista claras na propriedade.',
  'Se colocaron {cuantos} cortafuegos en el plano (pestaña Caminos).':
    'Foram colocados {cuantos} aceiros na prancha (aba Caminhos).',
  'Cargá el terreno (al menos 3 mojones) primero.':
    'Carregue o terreno (ao menos 3 marcos) primeiro.',
  'No se pudo ubicar la cortina en el predio.':
    'Não foi possível posicionar o quebra-vento na propriedade.',
  'Cortina colocada en el plano ({largo} m de largo, protege {protegidos} m a sotavento). Queda como dibujo editable.':
    'Quebra-vento colocado na prancha ({largo} m de comprimento, protege {protegidos} m a sotavento). Fica como desenho editável.',
  'No se pudieron trazar hileras con esos valores (poco desnivel o separación muy grande).':
    'Não foi possível traçar as fileiras com esses valores (pouco desnível ou espaçamento muito grande).',
  'Se colocaron {cuantos} hileras en el plano (pestaña Caminos). Los árboles quedan como referencia en la capa Silvopastura.':
    'Foram colocadas {cuantos} fileiras na prancha (aba Caminhos). As árvores ficam como referência na camada Silvipastoril.',
  '¿Eliminar los {cuantos} mojones y reiniciar el mapa?':
    'Excluir os {cuantos} marcos e reiniciar o mapa?',
  'Escribí el texto a mostrar en el mapa:': 'Digite o texto que vai aparecer no mapa:',
  'Texto…': 'Texto…',
  'No se pudo construir la cortina (trazá el eje dentro del predio).':
    'Não foi possível construir o quebra-vento (trace o eixo dentro da propriedade).',
  'Se importaron {cuantos} elemento(s) del DXF.': 'Foram importados {cuantos} elemento(s) do DXF.',
  'No se encontraron entidades compatibles en el DXF.':
    'Não foram encontradas entidades compatíveis no DXF.',
  'No se pudo leer el archivo DXF.': 'Não foi possível ler o arquivo DXF.',
  'Trazá al menos un mojón antes de guardar.': 'Marque ao menos um marco antes de salvar.',
  'No se pudo guardar en la nube: {motivo}': 'Não foi possível salvar na nuvem: {motivo}',
  'Todavía no hay relieve. Marcá el terreno (o cargá un MDE propio) para generar el modelo de elevación.':
    'Ainda não há relevo. Marque o terreno (ou carregue um MDT próprio) para gerar o modelo de elevação.',
  'GeoTIFF cargado y georreferenciado ({px} px, 1 banda{epsg}). Ajustá la opacidad desde el panel CAD.':
    'GeoTIFF carregado e georreferenciado ({px} px, 1 banda{epsg}). Ajuste a opacidade no painel CAD.',
  'GeoTIFF cargado y georreferenciado ({px} px, {bandas} bandas{epsg}). Ajustá la opacidad desde el panel CAD.':
    'GeoTIFF carregado e georreferenciado ({px} px, {bandas} bandas{epsg}). Ajuste a opacidade no painel CAD.',
  'No se pudo leer el GeoTIFF.': 'Não foi possível ler o GeoTIFF.',
  'Primero calculá la topografía (panel Capas → Calcular topografía) para poder ubicar los elementos.':
    'Calcule primeiro a topografia (painel Camadas → Calcular topografia) para poder posicionar os elementos.',
  'Marcá la zona 0 (casa) y el punto de acceso al terreno para generar el master plan.':
    'Marque a zona 0 (casa) e o ponto de acesso ao terreno para gerar o master plan.',
  'Cargá el terreno primero.': 'Carregue o terreno primeiro.',
  'No hay bebederos que conectar.': 'Não há bebedouros para conectar.',
  'No se pudieron trazar los caminos (relieve insuficiente).':
    'Não foi possível traçar os caminhos (relevo insuficiente).',
  '{caminos} camino(s) por lomas · {km} km en total{cruces}. Se guardaron en Caminos.':
    '{caminos} caminho(s) pelos espigões · {km} km no total{cruces}. Foram salvos em Caminhos.',
  ' · {cuantos} cruce(s) marcados': ' · {cuantos} travessia(s) marcadas',
  'Nombre de la nueva carpeta:': 'Nome da nova pasta:',
  'Ej: Propuesta casa…': 'Ex.: Proposta casa…',
  'Falta la dirección del viento: calculá el clima (pestaña Clima) o elegí en el panel el rumbo del que entra.':
    'Falta a direção do vento: calcule o clima (aba Clima) ou escolha no painel o rumo de onde ele entra.',

  // ─── El candado de las features pagas ─────────────────────────────────────
  // Es el texto que alguien lee justo antes de decidir si paga, así que se
  // traduce entero. Los nombres de plan no: salen de `packages/config`.
  'Desbloqueá con {plan}': 'Desbloqueie com {plan}',
  'Tu plan actual es {plan}.': 'Seu plano atual é {plan}.',
  '{beneficio}\n\nEsta descarga está incluida en el plan {necesario}. Tu plan actual es {actual}.\n\n¿Querés ver los planes?':
    '{beneficio}\n\nEste download está incluído no plano {necesario}. Seu plano atual é {actual}.\n\nQuer ver os planos?',
  'Rumbos y replanteo de mojones, con precisión de campo profesional.':
    'Azimutes e locação de marcos, com precisão de campo profissional.',
  'Pendientes, orientaciones, curvas de nivel y relieve de tu predio.':
    'Declividades, orientações, curvas de nível e relevo da sua propriedade.',
  'La topografía de un predio de cualquier tamaño, sin el tope de la muestra.':
    'A topografia de uma propriedade de qualquer tamanho, sem o limite da amostra.',
  'Lluvia, temperatura, heladas y extremos climáticos del lugar.':
    'Chuva, temperatura, geadas e extremos climáticos do lugar.',
  'El bioma, los saberes locales y análogos climáticos de tu territorio.':
    'O bioma, os saberes locais e análogos climáticos do seu território.',
  'Biodiversidad observada alrededor y el contexto vivo del predio.':
    'Biodiversidade observada em volta e o contexto vivo da propriedade.',
  'Perfil del suelo, agua útil y grupo hidrológico.':
    'Perfil do solo, água disponível e grupo hidrológico.',
  'La cobertura del suelo (bosque, pastura, construido) desde satélite.':
    'A cobertura do solo (floresta, pastagem, construído) por satélite.',
  'Cómo escurre el agua, dónde se capta, se infiltra y se retiene.':
    'Como a água escoa, onde se capta, se infiltra e se retém.',
  'Trayectoria solar, sombras y radiación sobre el terreno.':
    'Trajetória solar, sombras e radiação sobre o terreno.',
  'El mapa de sombras del relieve a cualquier hora y fecha.':
    'O mapa de sombras do relevo em qualquer hora e data.',
  'Qué se ve y qué no desde cualquier punto del predio.':
    'O que se vê e o que não se vê de qualquer ponto da propriedade.',
  'Receptividad ganadera y potencial productivo del predio.':
    'Capacidade de suporte animal e potencial produtivo da propriedade.',
  'Qué parte del terreno sirve para qué, según su análisis.':
    'Que parte do terreno serve para quê, segundo a análise.',
  'El potencial de captura de carbono de tu diseño.':
    'O potencial de captura de carbono do seu projeto.',
  'Diseñá la captación de agua de lluvia de techos y superficies.':
    'Projete a captação de água de chuva de telhados e superfícies.',
  'Zonificá el predio por usos e intensidad de manejo.':
    'Zoneie a propriedade por usos e intensidade de manejo.',
  'Marcá sectores según sol, viento y agua.': 'Marque setores conforme sol, vento e água.',
  'Ubicá aguadas y bebederos con su radio de cobertura.':
    'Posicione aguadas e bebedouros com o seu raio de cobertura.',
  'Trazá caminos con su perfil de elevación.': 'Trace caminhos com o seu perfil de elevação.',
  'Dimensioná la red de agua por tubería (presión y caudal).':
    'Dimensione a rede de água por tubulação (pressão e vazão).',
  'Delimitá cuencas de aporte y dimensioná represas.':
    'Delimite bacias de contribuição e dimensione barragens.',
  'Diseñá el pastoreo rotativo (PRV) con potreros y rotación.':
    'Projete o pastoreio racional (PRV) com piquetes e rotação.',
  'Calculá el riego por sector (necesidad, caudal y turno).':
    'Calcule a irrigação por setor (necessidade, vazão e turno).',
  'El diseño Keyline de líneas maestras según Yeomans.':
    'O desenho Keyline de linhas-mestras segundo Yeomans.',
  'La economía del proyecto: costos, ingresos y retorno.':
    'A economia do projeto: custos, receitas e retorno.',
  'Recomendaciones de diseño generadas del análisis del terreno.':
    'Recomendações de projeto geradas a partir da análise do terreno.',
  'Descargá el informe completo en PDF para imprimirlo o mandarlo.':
    'Baixe o relatório completo em PDF para imprimir ou enviar.',
  'Descargá el informe sin la marca de agua de acequia.':
    'Baixe o relatório sem a marca d\'água da acequia.',
  'El informe con tu propia marca, logo y matrícula.':
    'O relatório com a sua marca, logo e registro profissional.',
  'Exportá el plano en PNG, con rótulo, leyenda, norte y escala.':
    'Exporte a prancha em PNG, com selo, legenda, norte e escala.',
  'Exportá tu predio a GeoJSON, KML y GPX.':
    'Exporte a sua propriedade para GeoJSON, KML e GPX.',
  'Exportá a DXF/CAD por capas para tu estudio.':
    'Exporte para DXF/CAD por camadas para o seu escritório.',
  'Hasta 5 cuentas para tu equipo, cada una con sus proyectos.':
    'Até 5 contas para a sua equipe, cada uma com os seus projetos.',
};
