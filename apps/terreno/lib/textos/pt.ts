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
  'Escala': 'Escala',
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

  // ── 2c · El panel de capas ────────────────────────────────────────────────
  // «Capa» es camada y «carpeta» es pasta: el panel es un árbol tipo Photoshop
  // y en portugués de Brasil ese vocabulario ya está fijado por el software de
  // diseño. «Pendiente» es declividade, que es el término técnico y el que usa
  // la bibliografía agronómica brasileña; «lindero» es divisa; «replanteo» es
  // locação.
  'Cerrar capas': 'Fechar camadas',
  'Escala de permanencia (bitácora de diseño)':
    'Escala de permanência (diário de projeto)',
  'Tus capas': 'Suas camadas',
  'Terreno': 'Terreno',
  'Polígono del predio': 'Polígono da propriedade',

  // El encabezado de análisis y el aislar
  'Análisis del mapa': 'Análise do mapa',
  'Aislar': 'Isolar',
  'Aislado': 'Isolado',
  'Aislar: ver sólo el análisis (esconde tus carpetas)':
    'Isolar: ver só a análise (esconde as suas pastas)',
  'Mostrar todo de nuevo': 'Mostrar tudo novamente',
  'Aislar: ver sólo esta carpeta': 'Isolar: ver só esta pasta',
  'Mostrar todas las carpetas': 'Mostrar todas as pastas',
  'Arrastrá un análisis (escorrentías, erosión, swales…) a una de tus carpetas para archivarlo ahí.':
    'Arraste uma análise (escoamentos, erosão, swales…) para uma das suas pastas para arquivá-la ali.',

  // Topografía
  'Hipsométrico global · altitud absoluta':
    'Hipsométrico global · altitude absoluta',
  'Hipsométrico global · altitud absoluta ({min}–{max} m)':
    'Hipsométrico global · altitude absoluta ({min}–{max} m)',
  '↺ Recalcular rango desde vista actual':
    '↺ Recalcular faixa a partir da vista atual',
  'Sin topografía calculada, el rango es 0–500 m. Acercate al terreno y recalculá, o calculá la topografía primero.':
    'Sem topografia calculada, a faixa é 0–500 m. Aproxime-se do terreno e recalcule, ou calcule a topografia primeiro.',
  'Elevación del predio ({min}–{max} m)':
    'Elevação da propriedade ({min}–{max} m)',
  'Pendiente (0–{max} %)': 'Declividade (0–{max} %)',
  'Intensidad:': 'Intensidade:',
  'Paleta:': 'Paleta:',
  'Recalcular en Topo →': 'Recalcular em Topo →',
  'Ir a Topo': 'Ir para Topo',
  'El relieve (shader de altura, pendiente y curvas) se calcula desde la herramienta *Topo*.':
    'O relevo (shader de altura, declividade e curvas) é calculado a partir da ferramenta *Topo*.',

  // Las paletas del shader (`lib/shaders.ts`)
  'Viridis': 'Viridis',
  'Clásica': 'Clássica',
  'Semáforo': 'Semáforo',
  'Extrema': 'Extrema',
  'Violeta abajo, verdes al medio, amarillos arriba y rojo en los picos.':
    'Violeta embaixo, verdes no meio, amarelos em cima e vermelho nos picos.',
  'Perceptualmente uniforme: se lee igual en escala de grises y con daltonismo.':
    'Perceptualmente uniforme: lê-se igual em escala de cinza e com daltonismo.',
  'La de los mapas de relieve: verde abajo, ocres al medio, marrón y cumbres claras.':
    'A dos mapas de relevo: verde embaixo, ocres no meio, marrom e cumes claros.',
  'Verde llano, amarillo laborable, rojo empinado.':
    'Verde plano, amarelo cultivável, vermelho íngreme.',
  'Sigue después del rojo: morado y negro para lo que ya no se trabaja.':
    'Continua depois do vermelho: roxo e preto para o que já não se trabalha.',
  'Crema a marrón oscuro, como los manuales; ordena también por brillo.':
    'Creme a marrom escuro, como nos manuais; ordena também pelo brilho.',

  // El plano y las curvas de nivel
  'Plano Profesional': 'Prancha profissional',
  'Etiquetas de lindero': 'Rótulos de divisa',
  'Cotas (dimensiones)': 'Cotas (dimensões)',
  'Cotas automáticas (linderos)': 'Cotas automáticas (divisas)',
  'Medidas de figuras': 'Medidas das figuras',
  'Curvas de nivel': 'Curvas de nível',
  'Curvas de nivel (calculando…)': 'Curvas de nível (calculando…)',
  'Curvas de nivel (cada {metros} m)': 'Curvas de nível (a cada {metros} m)',
  'Cada:': 'A cada:',
  'Auto': 'Auto',
  'Otro:': 'Outro:',
  'Normal:': 'Normal:',
  'Maestra:': 'Mestra:',
  'Color curvas normales': 'Cor das curvas normais',
  'Color curvas maestras (cada 5)': 'Cor das curvas mestras (a cada 5)',
  'Calculando las curvas de nivel': 'Calculando as curvas de nível',
  'Agregá al menos 3 mojones para ver curvas de nivel.':
    'Adicione pelo menos 3 marcos para ver curvas de nível.',
  'Ese intervalo pide *{cuantas} curvas*. Se dibujan igual, pero el mapa puede tardar unos segundos y verse cargado.':
    'Esse intervalo pede *{cuantas} curvas*. São desenhadas de todo jeito, mas o mapa pode demorar alguns segundos e ficar carregado.',
  'Fuente: *{fuente}*.': 'Fonte: *{fuente}*.',
  'Fuente: *{fuente}* (paso ≈ {paso}).': 'Fonte: *{fuente}* (passo ≈ {paso}).',
  'Confiable hasta {piso}.': 'Confiável até {piso}.',
  'Por debajo de {piso} estas curvas ya no describen el terreno.':
    'Abaixo de {piso} estas curvas já não descrevem o terreno.',
  'Por debajo de {piso} estas curvas ya no describen el terreno: el relieve es {fuente}, muestreado cada ~{paso}, y a esta escala lo que se dibuja es la interpolación.':
    'Abaixo de {piso} estas curvas já não descrevem o terreno: o relevo é {fuente}, amostrado a cada ~{paso}, e nesta escala o que se desenha é a interpolação.',
  'Sirve para intuir la forma, *no para replantear*.':
    'Serve para intuir a forma, *não para locação*.',
  'Cargá un relevamiento propio desde *{menu} → {item}*.':
    'Carregue um levantamento próprio em *{menu} → {item}*.',
  'Estas curvas pueden estar corridas hasta {cuanto} en horizontal.':
    'Estas curvas podem estar deslocadas até {cuanto} na horizontal.',
  'En terreno plano estas curvas no tienen una posición definida.':
    'Em terreno plano estas curvas não têm uma posição definida.',
  'El intervalo dice cada cuántos metros de altura se dibuja una curva; esto dice cuánto puede estar corrida de lugar. Son dos cosas distintas, y bajar el intervalo no mejora esto.':
    'O intervalo diz a cada quantos metros de altura se desenha uma curva; isto diz quanto ela pode estar deslocada de lugar. São duas coisas diferentes, e diminuir o intervalo não melhora isto.',
  'La pendiente de esa cuenta es la media de las celdas del modelo, y es más grande que la «pendiente general» de Topografía: ésa mide el desnivel entre las dos puntas del predio, y las ondas del terreno se le cancelan.':
    'A declividade dessa conta é a média das células do modelo, e é maior que a «declividade geral» de Topografia: essa mede o desnível entre as duas pontas da propriedade, e as ondulações do terreno se cancelam.',

  // Hídrico y erosión
  'Análisis Hídrico': 'Análise hídrica',
  'Escorrentías': 'Escoamentos',
  'Escorrentías de agua': 'Escoamentos de água',
  'Erosión (RUSLE)': 'Erosão (RUSLE)',
  'Riesgo de erosión': 'Risco de erosão',
  'Bajo': 'Baixo',
  'Moderado': 'Moderado',
  'Alto': 'Alto',
  'Severo': 'Severo',
  '{min}–{max} t/ha/año': '{min}–{max} t/ha/ano',
  '{min}–{max} t/ha/año · {veces}× la tolerancia':
    '{min}–{max} t/ha/ano · {veces}× a tolerância',
  'Pendiente × flujo acumulado (relativo al predio).':
    'Declividade × fluxo acumulado (relativo à propriedade).',
  'Pendiente × flujo acumulado (relativo al predio) × factor C de cobertura.':
    'Declividade × fluxo acumulado (relativo à propriedade) × fator C de cobertura.',
  'La pérdida sale de la USLE completa (R·K·LS·C) con la lluvia anual y tu suelo; tolerancia de referencia {tolerancia} t/ha/año.':
    'A perda sai da USLE completa (R·K·LS·C) com a chuva anual e o seu solo; tolerância de referência {tolerancia} t/ha/ano.',
  'Orientativo — señala dónde proteger el suelo con swales y cobertura.':
    'Orientativo — indica onde proteger o solo com swales e cobertura.',

  // Los overlays de diseño
  'Zanjas de infiltración': 'Valas de infiltração',
  'Cortinas rompevientos': 'Quebra-ventos',
  'Franja + zona protegida': 'Faixa + zona protegida',
  'Fajas sobre crestas': 'Faixas nas cristas',
  'Hileras de árboles': 'Fileiras de árvores',
  'Caminos conectores': 'Caminhos conectores',
  'Análisis del predio': 'Análise da propriedade',
  'Arco solar': 'Arco solar',
  'Arco Solar': 'Arco solar',
  'Radio: {radio} m · Centro: {lat}°': 'Raio: {radio} m · Centro: {lat}°',

  // Los elementos del master plan (`lib/masterplan.ts`)
  'Casa / vivienda': 'Casa / moradia',
  'Cabaña de alquiler': 'Cabana de aluguel',
  'Galpón': 'Galpão',
  'Garage / cochera': 'Garagem',
  'Quincho / fogón': 'Quiosque / churrasqueira',
  'SUM / salón': 'Salão de festas',
  'Gallinero': 'Galinheiro',
  'Colmenas / apiario': 'Colmeias / apiário',
  'Invernadero / vivero': 'Estufa / viveiro',
  'Compostera': 'Composteira',
  'Corrales / manga': 'Currais / corredor de manejo',
  'Acopio de agua': 'Reservatório de água',
  'Otro elemento': 'Outro elemento',
  'Huerta intensiva': 'Horta intensiva',
  'Pastoreo / ganadería': 'Pastoreio / pecuária',
  'Cultivo extensivo': 'Cultivo extensivo',
  'Monte frutal': 'Pomar',

  // Las filas de una carpeta
  'Línea {n}': 'Linha {n}',
  'Polígono {n}': 'Polígono {n}',
  'Círculo {n}': 'Círculo {n}',
  'Curva {n}': 'Curva {n}',
  'Cota {n}': 'Cota {n}',
  'Dibujo {n}': 'Desenho {n}',
  '{nombre} · {area} ha': '{nombre} · {area} ha',
  'Doble clic: centrar en el mapa · arrastrar: mover de carpeta':
    'Clique duplo: centralizar no mapa · arrastar: mudar de pasta',
  'Doble clic para renombrar': 'Clique duplo para renomear',
  'Mover a otra carpeta': 'Mover para outra pasta',
  'Mover a otra carpeta o devolver al análisis':
    'Mover para outra pasta ou devolver à análise',
  'Sacar de la carpeta (vuelve al análisis)':
    'Tirar da pasta (volta para a análise)',
  'Carpeta vacía · soltá una capa o un análisis acá':
    'Pasta vazia · solte uma camada ou uma análise aqui',
  'Mostrar': 'Mostrar',
  'Ocultar': 'Ocultar',
  'Calculá esta capa primero': 'Calcule esta camada primeiro',
  '· análisis': '· análise',

  // Las carpetas: crear, ordenar, borrar
  '+ Nueva carpeta': '+ Nova pasta',
  '+ Restaurar carpetas de la Escala': '+ Restaurar pastas da Escala',
  // Los ocho nombres van en castellano adentro de la oración a propósito: son
  // los nombres con los que las carpetas quedan escritas en el proyecto, así
  // que el aviso dice cómo van a llamarse de verdad. Hay un test que lo exige.
  'Crea las 8 carpetas en orden de permanencia: Clima, Geografía, Agua, Accesos, Sistemas, Estructuras, Subdivisiones, Suelo':
    'Cria as 8 pastas em ordem de permanência: Clima, Geografía, Agua, Accesos, Sistemas, Estructuras, Subdivisiones, Suelo',
  'Mostrar grupo': 'Mostrar grupo',
  'Ocultar grupo': 'Ocultar grupo',
  'Mostrar capa': 'Mostrar camada',
  'Ocultar capa': 'Ocultar camada',
  'Capa activa (los nuevos dibujos van acá)':
    'Camada ativa (os desenhos novos vão aqui)',
  'Hacer capa activa': 'Tornar camada ativa',
  'Color de la capa (recolorea sus dibujos)':
    'Cor da camada (recolore os seus desenhos)',
  'Arrastrar para reordenar': 'Arrastar para reordenar',
  'Subir capa': 'Subir camada',
  'Bajar capa': 'Descer camada',
  'Eliminar capa (los dibujos pasan a la capa principal)':
    'Excluir camada (os desenhos passam para a camada principal)',

  // ── 2c · La cautela y la salud del cálculo ────────────────────────────────
  // El marco de los dos bloques que comparten todos los paneles. El texto de
  // cada aviso lo escribe `lib/saludCalculo.ts` y es otra rebanada.
  'por qué': 'por quê',
  'cerrar': 'fechar',
  'Salud del cálculo': 'Saúde do cálculo',
  'Confianza alta': 'Confiança alta',
  'Confianza media': 'Confiança média',
  'Confianza baja': 'Confiança baixa',
  'sin observaciones': 'sem observações',
  '1 observación': '1 observação',
  '{cuantas} observaciones': '{cuantas} observações',
  'Relieve': 'Relevo',
  '{fuente}: dato del predio': '{fuente}: dado da propriedade',
  '{fuente}: sin cargar, se asumió un valor neutro':
    '{fuente}: não carregado, assumiu-se um valor neutro',

  // ── 2c · Lo que la 2b había declarado y no estaba ────────────────────
  // Dieciocho oraciones de `MapaTerrenoApp` que la rebanada anterior dio por
  // traducidas: avisos de exportación, los dos carteles de la barra de
  // dibujo, el trazado por crestas, el onboarding y la leyenda del PNG. El
  // test de cobertura no las veía porque sólo miraba las que ya pasaban por
  // `t()`, y era lo mismo que preguntarle al catalogo si está de acuerdo
  // consigo mismo.
  'El camino necesita al menos 2 puntos (inicio y destino).':
    'O caminho precisa de pelo menos 2 pontos (início e destino).',
  'No se pudo trazar por crestas (relieve insuficiente o sin datos).':
    'Não foi possível traçar pelas cristas (relevo insuficiente ou sem dados).',
  ' · sin cruces de vertiente': ' · sem travessias de drenagem',
  ' · 1 cruce de vertiente: {tipos} (marcado con pin)':
    ' · 1 travessia de drenagem: {tipos} (marcada com pino)',
  ' · {cuantos} cruces de vertiente: {tipos} (marcados con pin)':
    ' · {cuantos} travessias de drenagem: {tipos} (marcadas com pino)',
  'DXF descargado': 'DXF baixado',
  'GeoJSON descargado': 'GeoJSON baixado',
  'KML descargado': 'KML baixado',
  'GPX descargado': 'GPX baixado',
  'GeoTIFF de elevación descargado': 'GeoTIFF de elevação baixado',
  'MDE descargado': 'MDT baixado',
  'Todavía no usaste ninguna herramienta.':
    'Você ainda não usou nenhuma ferramenta.',
  'Terminá el trazo (Enter) o cancelalo (Esc) antes de repetir la herramienta.':
    'Termine o traçado (Enter) ou cancele (Esc) antes de repetir a ferramenta.',
  'Todo el predio': 'Toda a propriedade',
  'Mapa del terreno': 'Mapa do terreno',
  'Solsticio de verano (21 dic)': 'Solstício de verão (21 dez)',
  'Equinoccios (21 mar / 23 sep)': 'Equinócios (21 mar / 23 set)',
  'Solsticio de invierno (21 jun)': 'Solstício de inverno (21 jun)',
  // Las seis del onboarding no van acá: ya estaban en el catálogo desde la
  // 2b. Estaban traducidas y nadie las llamaba, que es la otra cara del
  // mismo agujero: el test de huérfanas veía la clave escrita en el
  // archivo y daba por hecho que alguien la usaba.
  'Caminos y accesos': 'Caminhos e acessos',

  // Nueve mas, que encontro la red nueva de la 2c: dos textos de carga, dos
  // avisos del borrador, dos encabezados y los dos de la barra de dibujo.
  'Cargando mapa…': 'Carregando o mapa…',
  'Cargando el contexto del predio…': 'Carregando o contexto da propriedade…',
  'Arrastrá para cambiar el ancho': 'Arraste para mudar a largura',
  'Puntos de referencia': 'Pontos de referência',
  'Cota del punto': 'Cota do ponto',
  'Tenés trabajo sin guardar de una sesión anterior':
    'Você tem trabalho não salvo de uma sessão anterior',
  'Borrador sin guardar': 'Rascunho não salvo',
  'Seleccioná un dibujo en el mapa para rotar, escalar, desfasar y más.':
    'Selecione um desenho no mapa para rotacionar, escalar, deslocar e mais.',
  'Copiar / Matriz': 'Copiar / Matriz',

  // ── 2d · El clima del terreno ──────────────────────────────────────────────
  //
  // El escalón 1 de la Escala de Permanencia. Lo técnico de acá no es
  // adorno: «declividade» es el término del campo en portugués y
  // «chuva de projeto» es como se llama la tormenta de diseño en la
  // ingeniería brasileña. Los nombres de fuente y de método no aparecen en
  // esta lista porque no se traducen: son citas.
  'No se pudieron calcular los extremos.': 'Não foi possível calcular os extremos.',
  'No se pudo obtener los datos climáticos.': 'Não foi possível obter os dados climáticos.',
  'Trazá al menos 3 mojones para consultar el clima del centroide del terreno.':
    'Marque ao menos 3 marcos para consultar o clima do centroide do terreno.',
  'Clima del terreno': 'Clima do terreno',
  'Cargando…': 'Carregando…',
  'Actualizar': 'Atualizar',
  'Cargar': 'Carregar',

  // El banner de la clase climática.
  'Clasificación climática': 'Classificação climática',
  // La cita queda igual en los dos idiomas; está declarada en
  // IGUALES_A_PROPOSITO.
  'Mapa de 1 km (Beck et al., 1991–2020)': 'Mapa de 1 km (Beck et al., 1991–2020)',
  'Calculado con las medias mensuales del predio':
    'Calculado com as médias mensais da propriedade',
  '· con las medias daría {codigo}: estás sobre un límite':
    '· com as médias daria {codigo}: você está sobre um limite',
  '· el mapa de 1 km dice {codigo}: estás sobre un límite y tu lluvia lo cruza':
    '· o mapa de 1 km diz {codigo}: você está sobre um limite e a sua chuva o cruza',
  'Sin proyección a futuro: {motivo}. La clase de arriba es la calculada; volvé a actualizar el clima en un rato.':
    'Sem projeção para o futuro: {motivo}. A classe acima é a calculada; atualize o clima de novo mais tarde.',
  'Aridez': 'Aridez',

  // Cómo se mueve el clima entre los tres períodos.
  'Cómo se mueve este clima': 'Como este clima se move',
  'hoy': 'hoje',
  'Lo que se mueve es {que}.': 'O que se move é {que}.',
  'Un monte tarda treinta años en ser monte: la especie conviene elegirla para ese clima, no para el de hoy.':
    'Uma mata leva trinta anos para ser mata: a espécie convém escolher para aquele clima, não para o de hoje.',
  'El salto ya ocurrió: lo que anduvo históricamente acá puede no ser lo que ande ahora.':
    'O salto já aconteceu: o que funcionou historicamente aqui pode não ser o que funciona agora.',
  'La clase es la misma en los tres períodos: el tipo de clima del predio no cambia. Adentro de una clase igual se mueven los números —una clase abarca un rango ancho—, pero el régimen de fondo se mantiene.':
    'A classe é a mesma nos três períodos: o tipo de clima da propriedade não muda. Dentro de uma mesma classe os números se movem —uma classe abrange uma faixa larga—, mas o regime de fundo se mantém.',
  'Era {periodo}': 'Era {periodo}',
  'Va a ser {periodo}': 'Vai ser {periodo}',
  'Escenario intermedio (SSP2-4.5), el que se usa de referencia para planificar. Es una proyección, no un pronóstico.':
    'Cenário intermediário (SSP2-4.5), o que se usa de referência para planejar. É uma projeção, não uma previsão.',

  // El resumen anual.
  'Precipitación': 'Precipitação',
  'anual · afinando…': 'anual · refinando…',
  'anual': 'anual',
  'Temperatura': 'Temperatura',
  'media anual': 'média anual',
  'Humedad rel.': 'Umidade rel.',
  'anual Hargreaves': 'anual Hargreaves',
  'Radiación': 'Radiação',
  'kWh/m²/día': 'kWh/m²/dia',
  'Viento ppal.': 'Vento princ.',
  '{ms} m/s medio': '{ms} m/s médio',
  'dirección': 'direção',
  'La rosa del viento está partida (concentración *{valor}* de 1): el viento no entra siempre por el mismo lado, así que «{rumbo}» es un promedio de direcciones distintas. Mirá la columna de dirección mes a mes, y para orientar una cortina usá la pestaña Cortinas, que lee el trimestre más frío.':
    'A rosa dos ventos está partida (concentração *{valor}* de 1): o vento não entra sempre pelo mesmo lado, então «{rumbo}» é uma média de direções diferentes. Veja a coluna de direção mês a mês, e para orientar um quebra-vento use a aba Quebra-ventos, que lê o trimestre mais frio.',

  // La corrección por altura y los indicadores agronómicos.
  'Temperatura corregida por altura': 'Temperatura corrigida pela altitude',
  'La lluvia no se corrige así: cambia con la altura pero no con un gradiente, y eso lo resuelve la calibración de abajo.':
    'A chuva não se corrige assim: muda com a altitude, mas não por um gradiente, e isso se resolve na calibração abaixo.',
  'base 10°C': 'base 10°C',
  'Amplitud': 'Amplitude',
  'térmica': 'térmica',
  'Racha máx.': 'Rajada máx.',
  'Con qué técnica de tierra o de paja se puede construir con este clima se ve en *{donde}*, que es donde se decide.':
    'Com que técnica de terra ou de palha se pode construir neste clima aparece em *{donde}*, que é onde isso se decide.',
  'ETP por Hargreaves y Köppen-Geiger (Peel et al. 2007) — orientativos.':
    'ETP por Hargreaves e Köppen-Geiger (Peel et al. 2007) — orientativos.',
  'Ver en Weather Spark': 'Ver no Weather Spark',

  // Extremos y clima de riesgo.
  'Extremos y clima de riesgo': 'Extremos e clima de risco',
  'Serie diaria (ERA5, 1991–2025): tormenta de diseño, heladas con percentiles, rachas secas y variabilidad — para dimensionar represas, vertederos y swales con criterio.':
    'Série diária (ERA5, 1991–2025): chuva de projeto, geadas com percentis, períodos secos e variabilidade — para dimensionar barragens, vertedouros e swales com critério.',
  'Calculando 35 años…': 'Calculando 35 anos…',
  'Calcular extremos y riesgo': 'Calcular extremos e risco',
  'Extremos y riesgo': 'Extremos e risco',
  '{n} años': '{n} anos',
  '*Esta serie está escalada al dato local.* De {antes} a {despues} mm/año{con} (×{factor}{modo}). Lo escalado son las acumulaciones: el balance hídrico y los totales del año. *La tormenta de diseño de acá abajo no.*':
    '*Esta série está escalada ao dado local.* De {antes} para {despues} mm/ano{con} (×{factor}{modo}). O que foi escalado são as acumulações: o balanço hídrico e os totais do ano. *A chuva de projeto logo abaixo, não.*',
  ' con {fuente}': ' com {fuente}',
  ', mes por mes': ', mês a mês',
  'Por qué la tormenta queda sin calibrar.': 'Por que a chuva de projeto fica sem calibrar.',
  'Tormenta de diseño (P24h)': 'Chuva de projeto (P24h)',
  '· sin calibrar': '· sem calibrar',
  'T {n} años': 'T {n} anos',
  'Máx. registrada {mm} mm. Base para vertederos, alcantarillas y separación de swales.':
    'Máx. registrada {mm} mm. Base para vertedouros, bueiros e espaçamento de swales.',

  // Las heladas, en los dos bloques que las muestran.
  'Heladas (tmin ≤ 0 °C)': 'Geadas (tmin ≤ 0 °C)',
  'Última (fin invierno):': 'Última (fim do inverno):',
  'Primera (otoño):': 'Primeira (outono):',
  'Período libre de heladas:': 'Período livre de geadas:',
  '{n} días': '{n} dias',
  '{n} días de helada/año promedio.': '{n} dias de geada/ano em média.',
  'El reanálisis (~10 km) suele subestimar heladas en valles y hondonadas — verificá con registros locales.':
    'A reanálise (~10 km) costuma subestimar geadas em vales e baixadas — confira com registros locais.',
  'Sin heladas registradas en el período (zona libre de heladas según ERA5).':
    'Sem geadas registradas no período (zona livre de geadas segundo o ERA5).',
  'Heladas (estimación)': 'Geadas (estimativa)',
  'Riesgo estimado a partir de la temperatura mínima media mensual (azul intenso = mínima media ≤ 0 °C). Orientativo.':
    'Risco estimado a partir da temperatura mínima média mensal (azul intenso = mínima média ≤ 0 °C). Orientativo.',

  // Sequía, variabilidad y calor.
  'Racha seca': 'Dias secos',
  'máx {n}d': 'máx {n}d',
  'Lluvia CV': 'Chuva CV',
  'Calor': 'Calor',
  '≥35°C/año': '≥35°C/ano',
  'Tormenta: {metodo}. Precip. media de esta serie {precip} mm/año, ET0 {et0} mm/año. Orientativo — verificar con estaciones locales.':
    'Chuva de projeto: {metodo}. Precip. média desta série {precip} mm/ano, ET0 {et0} mm/ano. Orientativo — conferir com estações locais.',

  // Los gráficos mensuales.
  'Precipitación vs ETP mensual': 'Precipitação vs ETP mensal',
  'Precip.': 'Precip.',
  'Viento predominante por mes': 'Vento predominante por mês',
  'máx': 'máx',
  'La flecha indica la dirección desde la que sopla el viento (procedencia). Intensidad de color ∝ velocidad media (m/s).':
    'A flecha indica a direção de onde o vento sopra (procedência). Intensidade da cor ∝ velocidade média (m/s).',
  'Lluvia menos demanda mensual (P − ETP)': 'Chuva menos demanda mensal (P − ETP)',
  'Llueve más que la demanda': 'Chove mais do que a demanda',
  'La demanda supera la lluvia': 'A demanda supera a chuva',
  'Mes': 'Mês',
  'Balance': 'Balanço',
  'T med.': 'T méd.',
  'HR': 'UR',

  // Calibrar la lluvia.
  'Calibrar precipitación': 'Calibrar precipitação',
  'Buscando la lluvia de CHIRPS (~5 km) para este punto…':
    'Buscando a chuva do CHIRPS (~5 km) para este ponto…',
  'Afinada a {mm} mm/año': 'Refinada para {mm} mm/ano',
  'Calibrada a {mm} mm/año': 'Calibrada para {mm} mm/ano',
  '· la grilla de ~50 km daba {mm} mm': '· a grade de ~50 km dava {mm} mm',
  'Fuente: {fuente}': 'Fonte: {fuente}',
  'Dato satelital de ~5 km, mucho más fino que el de POWER. Si tenés el de una estación cercana, cargalo abajo y tiene prioridad.':
    'Dado de satélite de ~5 km, muito mais fino que o do POWER. Se você tiver o de uma estação próxima, carregue abaixo e ele tem prioridade.',
  'Volver al dato crudo (~50 km)': 'Voltar ao dado bruto (~50 km)',
  'Quitar calibración': 'Remover calibração',
  'Un dato medido en el campo siempre gana. Si tenés el de una estación cercana o tu propio pluviómetro, cargalo acá y reemplaza al satelital.':
    'Um dado medido no campo sempre ganha. Se você tiver o de uma estação próxima ou do seu próprio pluviômetro, carregue aqui e ele substitui o de satélite.',
  'El dato satelital es de grilla gruesa (~50 km) y suele *subestimar la lluvia* en terreno quebrado. Si conocés el valor de una estación cercana, cargalo y se re-escala la curva mensual.':
    'O dado de satélite é de grade grossa (~50 km) e costuma *subestimar a chuva* em terreno acidentado. Se você souber o valor de uma estação próxima, carregue e a curva mensal é reescalada.',
  'Pendiente media {pct} %: terreno quebrado, conviene calibrar.':
    'Declividade média {pct} %: terreno acidentado, convém calibrar.',
  'Lluvia anual conocida (mm)': 'Chuva anual conhecida (mm)',
  'Aplicar': 'Aplicar',
  'Fuente del dato (opcional)': 'Fonte do dado (opcional)',
  // El ejemplo nombra al servicio meteorológico del país: en castellano el
  // INTA, en portugués el INMET. Es un placeholder, no una cita.
  'Estación INTA, vecino, pluviómetro propio…':
    'Estação do INMET, vizinho, pluviômetro próprio…',
  '− Ocultar': '− Ocultar',
  '+ Cargar los 12 meses': '+ Carregar os 12 meses',
  '(más preciso)': '(mais preciso)',
  'Aplicar los 12 meses': 'Aplicar os 12 meses',
  'Sólo cambia la lluvia. La ETP no se toca, y el balance, la aridez y el Köppen se recalculan.':
    'Só muda a chuva. A ETP não se toca, e o balanço, a aridez e o Köppen são recalculados.',

  // ── 2d · Las tablas que se traducen en el borde ────────────────────────────
  //
  // Las 31 clases de Köppen, los doce meses, las seis clases de aridez y las
  // cuatro oraciones de la deriva. Viven en `lib/` porque además de rótulo
  // son dato —el mes se guarda en el proyecto, la clase de aridez elige la
  // banda de una tabla de diseño de represas— así que la traducción pasa en
  // el borde: el panel envuelve con `t()` lo que muestra.

  // Los cinco grupos y los 31 rótulos de clase.
  'Tropical': 'Tropical',
  'Selva tropical lluviosa': 'Floresta tropical chuvosa',
  'Monzónico tropical': 'Tropical de monção',
  'Sabana tropical (invierno seco)': 'Savana tropical (inverno seco)',
  'Sabana tropical (verano seco)': 'Savana tropical (verão seco)',
  'Árido': 'Árido',
  'Desierto cálido': 'Deserto quente',
  'Desierto frío': 'Deserto frio',
  'Estepa cálida (semiárido cálido)': 'Estepe quente (semiárido quente)',
  'Estepa fría (semiárido frío)': 'Estepe fria (semiárido frio)',
  'Templado': 'Temperado',
  'Mediterráneo de verano cálido': 'Mediterrâneo de verão quente',
  'Mediterráneo de verano templado': 'Mediterrâneo de verão ameno',
  'Mediterráneo de verano fresco': 'Mediterrâneo de verão fresco',
  'Subtropical húmedo de invierno seco': 'Subtropical úmido de inverno seco',
  'Subtropical de altura, invierno seco': 'Subtropical de altitude, inverno seco',
  'Templado frío de invierno seco': 'Temperado frio de inverno seco',
  'Subtropical húmedo sin estación seca': 'Subtropical úmido sem estação seca',
  'Oceánico templado': 'Oceânico temperado',
  'Oceánico subpolar': 'Oceânico subpolar',
  'Continental': 'Continental',
  'Continental, verano seco y cálido': 'Continental, verão seco e quente',
  'Continental, verano seco y templado': 'Continental, verão seco e ameno',
  'Continental, verano seco y fresco': 'Continental, verão seco e fresco',
  'Continental, verano seco e invierno extremo': 'Continental, verão seco e inverno extremo',
  'Continental, invierno seco y verano cálido': 'Continental, inverno seco e verão quente',
  'Continental, invierno seco y verano templado': 'Continental, inverno seco e verão ameno',
  'Continental, invierno seco y verano fresco': 'Continental, inverno seco e verão fresco',
  'Continental, invierno seco y extremo': 'Continental, inverno seco e extremo',
  'Continental húmedo, verano cálido': 'Continental úmido, verão quente',
  'Continental húmedo, verano templado': 'Continental úmido, verão ameno',
  'Subártico (taiga)': 'Subártico (taiga)',
  'Subártico de invierno extremo': 'Subártico de inverno extremo',
  'Polar': 'Polar',
  'Tundra / altoandino': 'Tundra / altoandino',
  'Hielo permanente': 'Gelo permanente',

  // Una oración por letra del código, con el umbral que la define. Los
  // números son la definición de la clase y no se tocan.
  'Clima tropical: el mes más frío promedia 18 °C o más, así que no hay invierno térmico y ningún mes frena el crecimiento por frío.':
    'Clima tropical: o mês mais frio tem média de 18 °C ou mais, então não há inverno térmico e nenhum mês freia o crescimento por frio.',
  'Clima árido: lo que llueve en el año no alcanza para lo que ese calor evapora. El umbral con el que Köppen lo decide sube con la temperatura media y con la estación en que cae la lluvia, así que los mismos milímetros pueden ser sequía acá y suficiencia doscientos kilómetros más al sur.':
    'Clima árido: o que chove no ano não dá conta do que aquele calor evapora. O limiar com que Köppen decide isso sobe com a temperatura média e com a estação em que a chuva cai, então os mesmos milímetros podem ser seca aqui e suficiência duzentos quilômetros mais ao sul.',
  'Clima templado: el mes más frío promedia entre 0 y 18 °C. Hiela, pero el invierno no llega a congelar el suelo de manera sostenida.':
    'Clima temperado: o mês mais frio tem média entre 0 e 18 °C. Geia, mas o inverno não chega a congelar o solo de forma sustentada.',
  'Clima continental: el mes más frío promedia 0 °C o menos y el más cálido pasa de 10 °C. Invierno con el suelo congelado y verano de crecimiento, con la amplitud que eso supone.':
    'Clima continental: o mês mais frio tem média de 0 °C ou menos e o mais quente passa de 10 °C. Inverno com o solo congelado e verão de crescimento, com a amplitude que isso implica.',
  'Clima polar o de altura: ningún mes llega a 10 °C de media, que es el umbral por debajo del cual Köppen ya no reconoce bosque.':
    'Clima polar ou de altitude: nenhum mês chega a 10 °C de média, que é o limiar abaixo do qual Köppen já não reconhece floresta.',
  'Llueve todo el año: hasta el mes más seco pasa los 60 mm.':
    'Chove todo o ano: até o mês mais seco passa dos 60 mm.',
  'Monzónico: hay una estación seca corta —el mes más seco baja de 60 mm—, pero el total del año es tan alto que la compensa y el suelo no llega a secarse del todo.':
    'De monção: há uma estação seca curta —o mês mais seco fica abaixo de 60 mm—, mas o total do ano é tão alto que a compensa e o solo não chega a secar por completo.',
  'Con invierno seco: la estación seca cae en los meses frescos y la lluvia se junta en los cálidos.':
    'Com inverno seco: a estação seca cai nos meses frescos e a chuva se junta nos quentes.',
  'Con verano seco: la estación seca cae en los meses cálidos, que en el trópico es la combinación rara.':
    'Com verão seco: a estação seca cai nos meses quentes, que no trópico é a combinação rara.',
  'Desierto: la lluvia del año no llega ni a la mitad de ese umbral.':
    'Deserto: a chuva do ano não chega nem à metade desse limiar.',
  'Estepa: la lluvia queda entre la mitad y el total del umbral — seco, pero con una estación en que alcanza para el pasto.':
    'Estepe: a chuva fica entre a metade e o total do limiar — seco, mas com uma estação em que dá para o pasto.',
  'Cálido: la media anual es de 18 °C o más, así que a la falta de agua no se le suma el frío.':
    'Quente: a média anual é de 18 °C ou mais, então à falta de água não se soma o frio.',
  'Frío: la media anual no llega a 18 °C. El invierno puede ser duro y el problema del agua sigue estando igual.':
    'Frio: a média anual não chega a 18 °C. O inverno pode ser duro e o problema da água continua o mesmo.',
  'Verano seco: el mes más seco del verano baja de 40 mm y recibe menos de un tercio de lo que cae en el mes más lluvioso del invierno. Es el régimen mediterráneo: el agua llega cuando hace frío y falta cuando hace calor.':
    'Verão seco: o mês mais seco do verão fica abaixo de 40 mm e recebe menos de um terço do que cai no mês mais chuvoso do inverno. É o regime mediterrâneo: a água chega quando faz frio e falta quando faz calor.',
  'Invierno seco: el mes más seco del invierno recibe menos de la décima parte de lo que cae en el mes más lluvioso del verano. El agua del año llega junto con el calor.':
    'Inverno seco: o mês mais seco do inverno recebe menos de um décimo do que cai no mês mais chuvoso do verão. A água do ano chega junto com o calor.',
  'Sin estación seca: la lluvia se reparte entre las cuatro estaciones y ningún mes se descuelga del resto.':
    'Sem estação seca: a chuva se distribui pelas quatro estações e nenhum mês se descola dos outros.',
  'Verano caluroso: el mes más cálido supera los 22 °C de media.':
    'Verão quente: o mês mais quente passa dos 22 °C de média.',
  'Verano templado: ningún mes llega a 22 °C de media, pero hay cuatro o más por encima de 10 °C.':
    'Verão ameno: nenhum mês chega a 22 °C de média, mas há quatro ou mais acima de 10 °C.',
  'Verano corto: entre uno y tres meses superan los 10 °C de media.':
    'Verão curto: entre um e três meses passam dos 10 °C de média.',
  'Verano corto e invierno extremo: entre uno y tres meses pasan de 10 °C, y el mes más frío promedia menos de −38 °C.':
    'Verão curto e inverno extremo: entre um e três meses passam dos 10 °C, e o mês mais frio tem média abaixo de −38 °C.',
  'Tundra: el mes más cálido queda entre 0 y 10 °C. Hay estación de crecimiento, y es corta.':
    'Tundra: o mês mais quente fica entre 0 e 10 °C. Há estação de crescimento, e é curta.',
  'Hielo permanente: ningún mes llega a 0 °C de media.':
    'Gelo permanente: nenhum mês chega a 0 °C de média.',

  // Los doce meses. Seis de los doce se escriben distinto, y por eso la
  // inicial del eje de los gráficos sale del nombre traducido y no del
  // castellano.
  'Ene': 'Jan',
  'Feb': 'Fev',
  'Mar': 'Mar',
  'Abr': 'Abr',
  'May': 'Mai',
  'Jun': 'Jun',
  'Jul': 'Jul',
  'Ago': 'Ago',
  'Sep': 'Set',
  'Oct': 'Out',
  'Nov': 'Nov',
  'Dic': 'Dez',

  // Las seis clases de aridez del PNUMA. «Árido» ya está arriba: es también
  // uno de los cinco grupos de Köppen, y la misma clave sirve a los dos.
  'Hiperárido': 'Hiperárido',
  'Semiárido': 'Semiárido',
  'Seco subhúmedo': 'Seco subúmido',
  'Subhúmedo': 'Subúmido',
  'Húmedo': 'Úmido',

  // Qué se mueve cuando la clase cambia entre dos períodos.
  'el tipo de clima: cambia el régimen de fondo, no un matiz':
    'o tipo de clima: muda o regime de fundo, não um detalhe',
  'la estación de las lluvias: el calendario de siembra se corre':
    'a estação das chuvas: o calendário de plantio se desloca',
  'el rigor térmico: cambia qué especies aguantan el verano o el invierno':
    'o rigor térmico: muda quais espécies aguentam o verão ou o inverno',
  'la clase, dentro del mismo grupo': 'a classe, dentro do mesmo grupo',
};
