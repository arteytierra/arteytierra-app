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
  'Ingresá para continuar con Acequia': 'Entre para continuar com acequia',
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
  'Bitácora de campo': 'Caderno de campo',

  // ── Selector de idioma ───────────────────────────────────────────────────
  'Idioma': 'Idioma',
  'La interfaz de acequia. El contenido territorial —las fichas de ecorregión, el informe y la guía— todavía sale en castellano.':
    'A interface de acequia. O conteúdo territorial —as fichas de ecorregião, o relatório e o guia— ainda sai em espanhol.',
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
  'Las cuentas que invitaste siguen con el plan hasta esa misma fecha y después vuelven al suyo. No se borra ningún proyecto.':
    'As contas que você convidou seguem com o plano até essa mesma data e depois voltam para o delas. Nenhum projeto é apagado.',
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
  'Abrir la bitácora de campo': 'Abrir o caderno de campo',
  'foto observación tormenta registro': 'foto observação tempestade registro',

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
    'Baixe o relatório sem a marca d\'água de acequia.',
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
  // Los ocho nombres, como los muestra `nombreDeCapa` en el panel. Hay un test
  // que lo exige.
  'Crea las 8 carpetas en orden de permanencia: Clima, Geografía, Agua, Accesos, Sistemas, Estructuras, Subdivisiones, Suelo':
    'Cria as 8 pastas em ordem de permanência: Clima, Geografia, Água, Acessos, Sistemas, Estruturas, Subdivisões, Solo',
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

  // Las mismas seis, como abren una oración: «Clima semiárido: …». La tabla
  // está en `clima.ts`, al lado de las clases. En portugués el adjetivo de
  // clima también va en minúscula, así que las seis son la clase en
  // minúscula; que lo sean no es lo que las hace existir, sino que estén
  // escritas en vez de fabricadas con `toLowerCase()`.
  'hiperárido':     'hiperárido',
  'árido':          'árido',
  'semiárido':      'semiárido',
  'seco subhúmedo': 'seco subúmido',
  'subhúmedo':      'subúmido',
  'húmedo':         'úmido',

  // Qué se mueve cuando la clase cambia entre dos períodos.
  'el tipo de clima: cambia el régimen de fondo, no un matiz':
    'o tipo de clima: muda o regime de fundo, não um detalhe',
  'la estación de las lluvias: el calendario de siembra se corre':
    'a estação das chuvas: o calendário de plantio se desloca',
  'el rigor térmico: cambia qué especies aguantan el verano o el invierno':
    'o rigor térmico: muda quais espécies aguentam o verão ou o inverno',
  'la clase, dentro del mismo grupo': 'a classe, dentro do mesmo grupo',
  // ── 2d-2 · El balance hídrico del suelo ──────────────────────────────────
  //
  // La terminología es la del balance de Thornthwaite-Mather como se publica
  // en portugués: DEF es «deficiência» y no «déficit», EXC es «excedente»,
  // ARM es «armazenamento» y la capacidad de agua útil es «água disponível».
  // Traducir «déficit» por «déficit» habría sido entendible y ajeno.
  'Balance hídrico y variabilidad entre años': 'Balanço hídrico e variabilidade entre anos',
  'Calculá primero los extremos (el botón de arriba): el balance se corre año por año sobre esa misma serie diaria, porque el balance del año promedio no es el promedio de los balances.':
    'Calcule primeiro os extremos (o botão de cima): o balanço roda ano por ano sobre essa mesma série diária, porque o balanço do ano médio não é a média dos balanços.',
  'Esta serie se descargó antes de que el balance existiera y no trae los datos por década. Volvé a calcular los extremos para que aparezca.':
    'Esta série foi baixada antes de o balanço existir e não traz os dados por década. Calcule os extremos novamente para que apareça.',
  'Balance hídrico del suelo': 'Balanço hídrico do solo',
  '{anios} años': '{anios} anos',

  // El aviso de que lo de abajo corre sobre otra lluvia.
  'Esto corre sobre otra lluvia que el panel de arriba.': 'Isto roda sobre outra chuva que o painel de cima.',
  'La climatología del predio da *{clim} mm/año* y la serie diaria de este balance, *{serie} mm/año*: *{dif} % de diferencia*. Son dos fuentes para el mismo punto. La aridez, la receptividad y la captación usan la primera; el período de crecimiento y las lluvias dependientes de acá, la segunda.':
    'A climatologia da propriedade dá *{clim} mm/ano* e a série diária deste balanço, *{serie} mm/ano*: *{dif} % de diferença*. São duas fontes para o mesmo ponto. A aridez, a capacidade de suporte e a captação usam a primeira; o período de crescimento e as chuvas dependentes daqui, a segunda.',

  // El año que no es el promedio.
  'Déficit y excedente: el año promedio contra los años': 'Deficiência e excedente: o ano médio contra os anos',
  'Déficit': 'Deficiência',
  '{p10}–{p90} entre el año de cada diez': '{p10}–{p90} entre o ano de cada dez',
  'El año promedio dice *{promedio}*': 'O ano médio diz *{promedio}*',
  'esconde *{brecha} mm*': 'esconde *{brecha} mm*',
  'Mismo clima y misma lluvia media: {serie} mm/año contra {promedio} del año promedio. Lo que cambia es que acá los años existen de a uno. El año arranca en {mes} y no en enero, para que la temporada seca entre entera en un año.':
    'Mesmo clima e mesma chuva média: {serie} mm/ano contra {promedio} do ano médio. O que muda é que aqui os anos existem um por um. O ano começa em {mes} e não em janeiro, para que a estação seca entre inteira em um ano.',

  // La forma del año, el gráfico y su leyenda.
  'La forma del año promedio (mm por mes)': 'A forma do ano médio (mm por mês)',
  '{mes}: ETR {etr} · déficit {deficit} · excedente {excedente} · reserva {reserva} mm':
    '{mes}: ETR {etr} · deficiência {deficit} · excedente {excedente} · reserva {reserva} mm',
  'Lo que se evaporó de verdad': 'O que realmente evaporou',
  'Déficit (ETP − ETR)': 'Deficiência (ETP − ETR)',
  'Excedente': 'Excedente',
  'Reserva del suelo al cierre de cada mes, en mm:': 'Reserva do solo no fim de cada mês, em mm:',
  'Convergió en 1 vuelta al año.': 'Convergiu em 1 volta ao ano.',
  'Convergió en {ciclos} vueltas al año.': 'Convergiu em {ciclos} voltas ao ano.',

  // El período de crecimiento.
  'Cuándo se puede sembrar': 'Quando se pode semear',
  '{dias} días': '{dias} dias',
  'Sin período de crecimiento de secano: la lluvia nunca llega a la mitad de la demanda.':
    'Sem período de crescimento de sequeiro: a chuva nunca chega à metade da demanda.',
  // Las cuatro variantes del mismo contraste: singular y plural, más tarde y
  // más temprano. Son cuatro oraciones enteras porque el plural y la
  // dirección caen en lugares distintos según el idioma.
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea 1 década más tarde que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'O critério de 1983 (chuva ≥ metade da ETP) começaria em {fecha}, ou seja 1 década mais tarde que o vigente. São dois critérios publicados da FAO sobre esta mesma série.',
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea 1 década más temprano que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'O critério de 1983 (chuva ≥ metade da ETP) começaria em {fecha}, ou seja 1 década mais cedo que o vigente. São dois critérios publicados da FAO sobre esta mesma série.',
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea {cuantas} décadas más tarde que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'O critério de 1983 (chuva ≥ metade da ETP) começaria em {fecha}, ou seja {cuantas} décadas mais tarde que o vigente. São dois critérios publicados da FAO sobre esta mesma série.',
  'El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea {cuantas} décadas más temprano que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.':
    'O critério de 1983 (chuva ≥ metade da ETP) começaria em {fecha}, ou seja {cuantas} décadas mais cedo que o vigente. São dois critérios publicados da FAO sobre esta mesma série.',
  'Con el suelo de referencia de los mapas globales ({ref} mm) serían *{dias} días* y régimen {regimen}. La diferencia es el suelo de este predio, que el mapa no conoce.':
    'Com o solo de referência dos mapas globais ({ref} mm) seriam *{dias} dias* e regime {regimen}. A diferença é o solo desta propriedade, que o mapa não conhece.',

  // La lluvia con chance de ocurrencia.
  'Con qué lluvia conviene dimensionar': 'Com que chuva convém dimensionar',
  '{pct} % chance': '{pct} % de chance',
  'El 80 % de chance es un número *chico*: es la lluvia que se iguala o supera en cuatro años de cada cinco. La media anual ({media} mm) se supera en menos de la mitad de los años, así que dimensionar con la media deja el proyecto corto la mitad del tiempo.':
    'Os 80 % de chance são um número *pequeno*: é a chuva que se iguala ou supera em quatro anos de cada cinco. A média anual ({media} mm) é superada em menos da metade dos anos, portanto dimensionar com a média deixa o projeto curto na metade do tempo.',
  'nueve años de cada diez — cultivo de alto valor, o lo que no puede fallar':
    'nove anos de cada dez — cultivo de alto valor, ou o que não pode falhar',
  'cuatro de cada cinco — el nivel habitual de diseño de riego':
    'quatro de cada cinco — o nível habitual de projeto de irrigação',
  'un año de cada dos — la mediana, que no es la media':
    'um ano de cada dois — a mediana, que não é a média',
  'un año de cada cinco — el año húmedo, para dimensionar desagües':
    'um ano de cada cinco — o ano úmido, para dimensionar drenagens',

  // Las dos reglas publicadas.
  'Las dos reglas publicadas': 'As duas regras publicadas',
  '{mm} mm de déficit': '{mm} mm de deficiência',
  '{mm} mm de excedente': '{mm} mm de excedente',
  'Difieren por un factor *{factor}*.': 'Diferem por um fator *{factor}*.',
  'Acá las dos casi coinciden.': 'Aqui as duas quase coincidem.',

  // El agua útil del suelo, que es el número que más mueve el resultado.
  'Agua útil del suelo': 'Água disponível do solo',
  'editado a mano': 'editado à mão',
  'del panel de suelo, 0–100 cm': 'do painel de solo, 0–100 cm',
  'valor por defecto del USGS ({mm} mm)': 'valor padrão do USGS ({mm} mm)',
  '{origen}. Es el número que más mueve el resultado: con un suelo más profundo el déficit baja, el excedente baja y la temporada se estira.':
    '{origen}. É o número que mais move o resultado: com um solo mais profundo a deficiência cai, o excedente cai e a estação se alonga.',
  'Volver al {mm} mm del panel de suelo': 'Voltar aos {mm} mm do painel de solo',

  // El «por qué estos números».
  'Por qué estos números': 'Por que estes números',
  'El suelo que se regala.': 'O solo que se dá de graça.',
  'El balance se itera hasta que la reserva deja de moverse de un año al siguiente. Corrido una sola vez desde capacidad de campo —que es lo que sale de no iterar— inventaría *{fantasma} mm* de evapotranspiración por año y daría un déficit de {sinIterar} mm en vez de {conIterar}.':
    'O balanço é iterado até que a reserva pare de se mover de um ano para o seguinte. Rodado uma única vez a partir da capacidade de campo —que é o que sai de não iterar— inventaria *{fantasma} mm* de evapotranspiração por ano e daria uma deficiência de {sinIterar} mm em vez de {conIterar}.',
  'Las dos ETP de la app.': 'As duas ETP do app.',
  'El panel de clima usa Hargreaves (FAO-56 ec. 52): *{hargreaves} mm/año*. Esta serie trae Penman-Monteith, que usa además viento, humedad y radiación: *{penman} mm/año*. Difieren *{dif} %*. El balance de acá usa la segunda.':
    'O painel de clima usa Hargreaves (FAO-56 eq. 52): *{hargreaves} mm/ano*. Esta série traz Penman-Monteith, que usa além disso vento, umidade e radiação: *{penman} mm/ano*. Diferem *{dif} %*. O balanço daqui usa a segunda.',
  'Acá el sesgo medido va para el otro lado que el anticipado.': 'Aqui o viés medido vai para o lado contrário ao previsto.',
  'La columna «P − ETP» del gráfico de arriba no es esto.': 'A coluna «P − ETP» do gráfico de cima não é isto.',
  'Es lluvia menos demanda, el primer paso del procedimiento. El déficit es ETP menos lo que el agua del suelo alcanzó a satisfacer, y el excedente es lo que pasó la capacidad del suelo. Un mes con P − ETP muy negativo sobre un suelo lleno puede no tener déficit.':
    'É chuva menos demanda, o primeiro passo do procedimento. A deficiência é a ETP menos o que a água do solo conseguiu satisfazer, e o excedente é o que passou da capacidade do solo. Um mês com P − ETP muito negativo sobre um solo cheio pode não ter deficiência.',
  'Fuentes': 'Fontes',

  // ── 2d-2 · Lo que el motor del balance tiene para decir ──────────────────
  //
  // Son plantillas y no oraciones terminadas: el motor devuelve cuál usar y
  // con qué valores, y la pantalla la cierra. Las marcas tienen que estar
  // todas, porque lo que va en ellas es un número, una cita o el nombre de un
  // mes, y sin la marca no sale.
  'El almacenaje del suelo no se estabilizó en {ciclos} vueltas al año. El balance que se muestra es el de la última vuelta y puede arrastrar el arranque.':
    'O armazenamento do solo não se estabilizou em {ciclos} voltas ao ano. O balanço mostrado é o da última volta e pode arrastar o início.',
  'Capacidad de agua útil cero o desconocida: el suelo no guarda nada, así que cada mes vive de su propia lluvia. Es el caso más seco posible, no el del predio.':
    'Capacidade de água disponível zero ou desconhecida: o solo não guarda nada, portanto cada mês vive da sua própria chuva. É o caso mais seco possível, não o da propriedade.',
  'Acá las dos reglas dan casi lo mismo, y eso tiene explicación: el suelo se vacía de todos modos, así que toda el agua útil termina saliendo y el total anual no puede diferir. La regla sólo cambia en qué mes sale.':
    'Aqui as duas regras dão quase o mesmo, e isso tem explicação: o solo se esvazia de todo modo, portanto toda a água disponível acaba saindo e o total anual não pode diferir. A regra só muda em que mês sai.',
  'Acá las dos reglas se separan porque el suelo nunca se vacía: FAO-56 no descuenta nada mientras el agotamiento no pase {p} % del agua útil, y Thornthwaite descuenta desde el primer milímetro. Cuanto más profundo el suelo y más suave el déficit, más se abre la banda.':
    'Aqui as duas regras se separam porque o solo nunca se esvazia: a FAO-56 não desconta nada enquanto o esgotamento não passar de {p} % da água disponível, e Thornthwaite desconta desde o primeiro milímetro. Quanto mais profundo o solo e mais suave a deficiência, mais se abre a banda.',
  'Las dos reglas son publicadas y ninguna es «la correcta»: Thornthwaite-Mather (1957) con la exponencial desde el arranque, y FAO-56 (ec. 84) con la meseta hasta p·TAW. acequia muestra las dos porque el déficit es lo que decide si hace falta riego, y elegir una sin decirlo es elegir un punto de la banda a escondidas.':
    'As duas regras são publicadas e nenhuma é «a correta»: Thornthwaite-Mather (1957) com a exponencial desde o início, e FAO-56 (eq. 84) com o patamar até p·TAW. acequia mostra as duas porque a deficiência é o que decide se é preciso irrigar, e escolher uma sem dizer é escolher um ponto da banda às escondidas.',
  'El balance del año promedio no es el promedio de los balances. El excedente sólo existe cuando el suelo se llena y el déficit sólo cuando se vacía, así que promediar la lluvia antes de correr el balance recorta las dos colas a la vez: esconde el déficit de los años secos y el excedente de los húmedos. Por eso acá se corre año por año, como pide FAO ({fuente}).':
    'O balanço do ano médio não é a média dos balanços. O excedente só existe quando o solo se enche e a deficiência só quando se esvazia, portanto fazer a média da chuva antes de rodar o balanço corta as duas caudas ao mesmo tempo: esconde a deficiência dos anos secos e o excedente dos úmidos. Por isso aqui se roda ano por ano, como pede a FAO ({fuente}).',
  'El año se corta en {mes} y no en enero: es el mes siguiente al que el suelo está más lleno, así que la temporada seca entra entera en un año y no partida en dos.':
    'O ano se corta em {mes} e não em janeiro: é o mês seguinte ao que o solo está mais cheio, portanto a estação seca entra inteira em um ano e não partida em dois.',
  'Son {anios} años. Con menos de veinte, los extremos de la banda (el año de cada diez) descansan en uno o dos años y se mueven mucho si se agrega uno más.':
    'São {anios} anos. Com menos de vinte, os extremos da banda (o ano de cada dez) se apoiam em um ou dois anos e se movem muito se mais um for acrescentado.',
  'Falta un año en el medio de la serie. La contabilidad del suelo se encadena de un año al siguiente, así que en ese empalme la reserva viene del año equivocado.':
    'Falta um ano no meio da série. A contabilidade do solo se encadeia de um ano para o seguinte, portanto nessa emenda a reserva vem do ano errado.',
  'Faltan {cuantos} años en el medio de la serie. La contabilidad del suelo se encadena de un año al siguiente, así que en esos empalmes la reserva viene del año equivocado.':
    'Faltam {cuantos} anos no meio da série. A contabilidade do solo se encadeia de um ano para o seguinte, portanto nessas emendas a reserva vem do ano errado.',
  'El largo sale con el criterio vigente de FAO ({gaez}): ETa ≥ 0,4 ETm con Kc = 1. El criterio de 1983 ({fao52}) pregunta otra cosa —P ≥ 0,5 ETP— y por eso puede dar otra fecha de arranque. Las dos salen de esta misma serie.':
    'O comprimento sai com o critério vigente da FAO ({gaez}): ETa ≥ 0,4 ETm com Kc = 1. O critério de 1983 ({fao52}) pergunta outra coisa —P ≥ 0,5 ETP— e por isso pode dar outra data de início. Os dois saem desta mesma série.',
  'El cálculo va en décadas de diez días, que es la resolución de FAO Soils Bulletin 52. GAEZ v4 trabaja en días, así que las fechas de acá tienen la incertidumbre de una década.':
    'O cálculo vai em décadas de dez dias, que é a resolução do FAO Soils Bulletin 52. O GAEZ v4 trabalha em dias, portanto as datas daqui têm a incerteza de uma década.',
  'Hay {cuantos} períodos de crecimiento separados y no uno. GAEZ v4 lo contempla —«may occur as two or more discontinuous growing periods»— y el total de días es la suma: no significa que se pueda hacer un cultivo de ese largo.':
    'Há {cuantos} períodos de crescimento separados e não um. O GAEZ v4 contempla isso —«may occur as two or more discontinuous growing periods»— e o total de dias é a soma: não significa que se possa fazer um cultivo desse comprimento.',
  'En {cuantas} décadas el agua alcanza y la temperatura no (media bajo {tmin} °C). Esas décadas no cuentan, y es por frío y no por sequía.':
    'Em {cuantas} décadas a água alcança e a temperatura não (média abaixo de {tmin} °C). Essas décadas não contam, e é por frio e não por seca.',
  'Sin capacidad de agua útil el período sale más corto de lo real: no hay reserva que estire la temporada.':
    'Sem capacidade de água disponível o período sai mais curto do que o real: não há reserva que alongue a estação.',
  'Con viento medio de {viento} m/s —arriba de los {umbral} m/s que marca FAO-56— la ecuación 52 tiende a quedarse corta.':
    'Com vento médio de {viento} m/s —acima dos {umbral} m/s que a FAO-56 marca— a equação 52 tende a ficar curta.',
  'Con humedad relativa media de {rh} % FAO-56 anticipa que la ecuación 52 se pase para arriba.':
    'Com umidade relativa média de {rh} % a FAO-56 prevê que a equação 52 passe para cima.',
  'El panel de clima calcula la ETP con Hargreaves (FAO-56 ec. 52), que sólo necesita temperaturas, y la serie diaria trae Penman-Monteith, que usa además viento, humedad y radiación. FAO-56 presenta la 52 como alternativa cuando faltan esos datos, no como equivalente, y pide verificarla contra Penman-Monteith en cada región nueva. Esto es esa verificación, para este punto.':
    'O painel de clima calcula a ETP com Hargreaves (FAO-56 eq. 52), que só precisa de temperaturas, e a série diária traz Penman-Monteith, que usa além disso vento, umidade e radiação. A FAO-56 apresenta a 52 como alternativa quando faltam esses dados, não como equivalente, e pede que seja verificada contra Penman-Monteith em cada região nova. Isto é essa verificação, para este ponto.',
  'Las dos ETP difieren {pct} %. El balance de esta pantalla usa la de la serie diaria, que es la que tiene las cuatro variables; el déficit del panel de clima sale de la otra, y por eso los dos números no van a coincidir.':
    'As duas ETP diferem {pct} %. O balanço desta tela usa a da série diária, que é a que tem as quatro variáveis; a deficiência do painel de clima sai da outra, e por isso os dois números não vão coincidir.',
  'El panel de clima trae la lluvia de una climatología mensual calibrada con pluviómetros, y este balance corre sobre la serie diaria del reanálisis. Son dos fuentes distintas para el mismo punto: que no coincidan es lo esperable; cuánto y para qué lado es el dato.':
    'O painel de clima traz a chuva de uma climatologia mensal calibrada com pluviômetros, e este balanço roda sobre a série diária da reanálise. São duas fontes distintas para o mesmo ponto: que não coincidam é o esperado; quanto e para que lado é o dado.',
  'El panel de clima trae la lluvia de una climatología mensual sin calibrar, y este balance corre sobre la serie diaria del reanálisis. Son dos fuentes distintas para el mismo punto: que no coincidan es lo esperable; cuánto y para qué lado es el dato.':
    'O painel de clima traz a chuva de uma climatologia mensal sem calibrar, e este balanço roda sobre a série diária da reanálise. São duas fontes distintas para o mesmo ponto: que não coincidam é o esperado; quanto e para que lado é o dado.',
  'Las dos lluvias difieren {pct} % ({climatologia} mm contra {serie} mm). No es un redondeo: la aridez, la receptividad, el escurrimiento y la captación se calculan con la primera, y el período de crecimiento y las lluvias dependientes de esta pantalla, con la segunda.':
    'As duas chuvas diferem {pct} % ({climatologia} mm contra {serie} mm). Não é um arredondamento: a aridez, a capacidade de suporte, o escoamento e a captação são calculados com a primeira, e o período de crescimento e as chuvas dependentes desta tela, com a segunda.',
  'Para el total anual pesa más la climatología: está anclada a pluviómetros, y el reanálisis no asimila observaciones de lluvia —su precipitación sale del pronóstico del modelo—. La serie diaria sigue siendo la que vale para lo que la climatología no tiene: la variabilidad entre años, las rachas secas y las tormentas de diseño.':
    'Para o total anual pesa mais a climatologia: está ancorada em pluviômetros, e a reanálise não assimila observações de chuva —sua precipitação sai da previsão do modelo—. A série diária continua sendo a que vale para o que a climatologia não tem: a variabilidade entre anos, os dias secos e as chuvas de projeto.',
  'Ninguna de las dos está anclada a pluviómetros acá, así que la diferencia no tiene un lado preferido. Cargá el total de una estación cercana y la app recalibra la climatología con ese número.':
    'Nenhuma das duas está ancorada em pluviômetros aqui, portanto a diferença não tem um lado preferido. Carregue o total de uma estação próxima e o app recalibra a climatologia com esse número.',
  'Mientras tanto, de qué lado conviene equivocarse depende de qué se esté dimensionando: para saber si el agua ALCANZA —reserva, receptividad, riego— la hipótesis prudente es la lluvia menor; para dimensionar lo que tiene que AGUANTAR el agua —vertedero, alcantarilla, desagües— es la mayor.':
    'Enquanto isso, de que lado convém errar depende do que se esteja dimensionando: para saber se a água ALCANÇA —reserva, capacidade de suporte, irrigação— a hipótese prudente é a chuva menor; para dimensionar o que tem que AGUENTAR a água —vertedouro, bueiro, drenagens— é a maior.',
  'El excedente es agua que el suelo ya no retiene, no agua que llegó a la napa ni al arroyo. El reparto entre escorrentía y percolación lo decide la infiltración y la pendiente, y lo calculan los motores de escorrentía de la app, con paso de tormenta y no mensual.':
    'O excedente é água que o solo já não retém, não água que chegou ao lençol freático nem ao córrego. A repartição entre escoamento e percolação é decidida pela infiltração e pela declividade, e é calculada pelos motores de escoamento do app, com passo de tempestade e não mensal.',

  // Los doce meses enteros y en minúscula, que son los que van adentro de una
  // oración. Los abreviados —«Ene», «Feb»— están más arriba y son otra tabla:
  // la de `lib/clima.ts`, que alimenta los gráficos del panel de clima.
  'enero': 'janeiro',
  'febrero': 'fevereiro',
  'marzo': 'março',
  'abril': 'abril',
  'mayo': 'maio',
  'junio': 'junho',
  'julio': 'julho',
  'agosto': 'agosto',
  'septiembre': 'setembro',
  'octubre': 'outubro',
  'noviembre': 'novembro',
  'diciembre': 'dezembro',

  // Los regímenes de humedad de la tabla 3-5 de GAEZ v4 que no son también
  // una clase de aridez del PNUMA. Los otros cuatro ya están arriba.
  'Semiárido seco': 'Semiárido seco',
  'Semiárido húmedo': 'Semiárido úmido',
  'Perhúmedo': 'Perúmido',

  // ── 2d-3 · El sol: el recurso y el control solar de las aberturas ────────
  //
  // Terminología: el alero es «beiral»; la celosía, «brise» —el término que
  // usa la arquitectura brasileña, del brise-soleil—; el ojo de buey,
  // «óculo»; el huso horario, «fuso horário»; el corrimiento del mediodía
  // solar, «defasagem». Y «estufa» por invernadero, que es como se dice en
  // Brasil.
  'Análisis solar': 'Análise solar',
  'Agregá mojones al terreno para calcular el recurso solar.':
    'Adicione marcos ao terreno para calcular o recurso solar.',
  'Potencial solar: {nivel}': 'Potencial solar: {nivel}',
  'Inclinación de panel estimada': 'Inclinação de painel estimada',
  'desde la horizontal, para el año': 'desde a horizontal, para o ano',
  'desde la horizontal, para el año · piso de 10° para que la lave la lluvia':
    'desde a horizontal, para o ano · piso de 10° para que a chuva o lave',
  'Orientación óptima': 'Orientação ótima',
  'paneles, ventanas, invernáculos': 'painéis, janelas, estufas',
  'Horas de luz máx.': 'Horas de luz máx.',
  'Horas de luz mín.': 'Horas de luz mín.',
  '{mes} (solsticio de verano)': '{mes} (solstício de verão)',
  '{mes} (solsticio de invierno)': '{mes} (solstício de inverno)',
  'Horas de luz diaria por mes': 'Horas de luz diária por mês',
  '{mes}: {horas} h': '{mes}: {horas} h',
  'Datos solares mensuales': 'Dados solares mensais',
  'Hs luz': 'Hs luz',
  'El. mediodia': 'El. meio-dia',
  'Amanecer': 'Nascer do sol',
  'Usos óptimos del recurso solar': 'Usos ótimos do recurso solar',
  'Arco solar en el mapa': 'Arco solar no mapa',
  'Trayectoria del sol para solsticios y equinoccios, proyectada sobre el terreno. Mostrá cuándo y dónde entra luz a cada punto del predio en distintas épocas del año.':
    'Trajetória do sol para solstícios e equinócios, projetada sobre o terreno. Mostra quando e onde entra luz em cada ponto da propriedade em diferentes épocas do ano.',
  'Visible en el mapa ✓': 'Visível no mapa ✓',
  'Ver en el mapa': 'Ver no mapa',
  'Cálculo astronómico puro basado en latitud ({lat}°). Radiación extraterrestre — no incluye nubosidad local.':
    'Cálculo astronômico puro baseado na latitude ({lat}°). Radiação extraterrestre — não inclui nebulosidade local.',

  // El potencial y lo que se puede hacer con él. `Alto` y `Bajo` ya están
  // arriba, con las clases de aridez.
  'Muy alto': 'Muito alto',
  'Medio': 'Médio',
  'Zona de altísimo recurso solar. Condiciones excelentes para tecnologías solares.':
    'Zona de altíssimo recurso solar. Condições excelentes para tecnologias solares.',
  'Buen recurso solar todo el año. Viable para paneles FV y calentadores solares.':
    'Bom recurso solar todo o ano. Viável para painéis FV e aquecedores solares.',
  'Recurso solar moderado. Inviernos con menor disponibilidad.':
    'Recurso solar moderado. Invernos com menor disponibilidade.',
  'Recurso solar limitado. Evaluar otras fuentes energéticas.':
    'Recurso solar limitado. Avaliar outras fontes energéticas.',
  'Secado solar de alimentos y semillas': 'Secagem solar de alimentos e sementes',
  'Calentador solar de agua (termotanque)': 'Aquecedor solar de água (boiler)',
  'Paneles fotovoltaicos para autoconsumo': 'Painéis fotovoltaicos para autoconsumo',
  'Invernadero solar pasivo con orientación N': 'Estufa solar passiva com orientação N',
  'Diseño de espacios con ventanas al norte': 'Projeto de espaços com janelas ao norte',
  'Paneles FV con seguidor o ángulo optimizado': 'Painéis FV com rastreador ou ângulo otimizado',
  'Cría de aves con aprovechamiento solar (pollos pastoriles)':
    'Criação de aves com aproveitamento solar (frangos de pasto)',

  // ── Las estaciones y los solsticios ──────────────────────────────────────
  //
  // Las seis oraciones del solsticio. Hasta la 2d-3 se armaban con una
  // concatenación y sólo estaban las tres del hemisferio sur: las otras tres
  // —las que ve alguien en Manaos o en Ciudad de México— no existían como
  // clave hasta que el código corría, así que nadie las podía pedir. Ver el
  // docblock de `lib/estaciones.ts`.
  'Solsticio de invierno (21 dic)': 'Solstício de inverno (21 dez)',
  'Solsticio de verano (21 jun)': 'Solstício de verão (21 jun)',
  'Solsticio de diciembre (21 dic)': 'Solstício de dezembro (21 dez)',
  'Solsticio de junio (21 jun)': 'Solstício de junho (21 jun)',
  'Verano': 'Verão',
  'Invierno': 'Inverno',
  'Otoño': 'Outono',
  'Primavera': 'Primavera',
  'Equinoccio': 'Equinócio',
  'Diciembre': 'Dezembro',
  'Junio': 'Junho',
  'Dic · Ene · Feb': 'Dez · Jan · Fev',
  'Mar · Abr · May': 'Mar · Abr · Mai',
  'Jun · Jul · Ago': 'Jun · Jul · Ago',
  'Sep · Oct · Nov': 'Set · Out · Nov',
  'Dic–Feb': 'Dez–Fev',
  'Mar–May': 'Mar–Mai',
  'Jun–Ago': 'Jun–Ago',
  'Sep–Nov': 'Set–Nov',

  // ── La rosa de los vientos, nombre largo ─────────────────────────────────
  //
  // Son los nombres de la rosa portuguesa, y confirman por qué la sigla es
  // dato y no rótulo: ENE se llama «Lés-nordeste», cuya sigla sería LNE, y
  // `azimutDeRumbo` parsea ENE. Si la sigla se tradujera, una cortina
  // quedaría orientada al norte. Ver `lib/alero.ts`.
  'Nornordeste': 'Nor-nordeste',
  'Noreste': 'Nordeste',
  'Estenordeste': 'Lés-nordeste',
  'Este': 'Leste',
  'Estesudeste': 'Lés-sudeste',
  'Sudeste': 'Sudeste',
  'Sudsudeste': 'Su-sudeste',
  'Sudsudoeste': 'Su-sudoeste',
  'Sudoeste': 'Sudoeste',
  'Oestesudoeste': 'Oés-sudoeste',
  'Oeste': 'Oeste',
  'Oestenoroeste': 'Oés-noroeste',
  'Noroeste': 'Noroeste',
  'Nornoroeste': 'Nor-noroeste',

  // ── El alero ─────────────────────────────────────────────────────────────
  'Aleros y control solar': 'Beirais e controle solar',
  'Calculá primero el clima del predio. El alero no se dimensiona con el solsticio sino con los meses que realmente se calientan acá, y eso sale de la serie de temperaturas.':
    'Calcule primeiro o clima da propriedade. O beiral não se dimensiona com o solstício, e sim com os meses que de fato esquentam aqui, e isso sai da série de temperaturas.',
  'Meses que piden sombra': 'Meses que pedem sombra',
  'Ninguno. Acá el alero no está para tapar calor sino para no tapar el sol de invierno, y el criterio se da vuelta: conviene el alero más corto que igual proteja la lluvia.':
    'Nenhum. Aqui o beiral não está para barrar calor, e sim para não barrar o sol de inverno, e o critério se inverte: convém o beiral mais curto que ainda proteja da chuva.',
  'máxima media {tmax} °C · techo de confort {limite} °C':
    'máxima média {tmax} °C · teto de conforto {limite} °C',
  'Un mes pide sombra cuando su máxima media pasa el techo de confort adaptativo, que sube con el clima del lugar. En {mes} el techo está en {limite} °C y la máxima media en {tmax} °C.':
    'Um mês pede sombra quando sua máxima média passa o teto de conforto adaptativo, que sobe com o clima do lugar. Em {mes} o teto está em {limite} °C e a máxima média em {tmax} °C.',
  'Dimensionar para los doce meses en vez de para estos pediría un alero *{factor} veces más profundo*, porque el año entero incluye el sol rasante del invierno, que es justamente el que se quiere dejar entrar.':
    'Dimensionar para os doze meses em vez de para estes pediria um beiral *{factor} vezes mais profundo*, porque o ano inteiro inclui o sol rasante do inverno, que é justamente o que se quer deixar entrar.',
  'Alero para la pared al {rumbo}': 'Beiral para a parede ao {rumbo}',
  'corte {grados}°': 'corte {grados}°',
  '{pf} × el alto': '{pf} × a altura',
  'Alto a sombrear, del borde del alero al piso de la abertura':
    'Altura a sombrear, da borda do beiral ao piso da abertura',
  'Lo decide el sol del mediodía de {mes}, a {elev}° sobre el horizonte. Es el único caso en el que la latitud y la altura del mediodía alcanzan para dimensionar.':
    'Quem decide é o sol do meio-dia de {mes}, a {elev}° sobre o horizonte. É o único caso em que a latitude e a altura do meio-dia bastam para dimensionar.',
  'Lo decide el sol de las {hora} de {mes}, a {hsa}° del eje de la pared y {elev}° sobre el horizonte. La altura del mediodía no ve ese rato.':
    'Quem decide é o sol das {hora} de {mes}, a {hsa}° do eixo da parede e {elev}° sobre o horizonte. A altura do meio-dia não vê esse momento.',
  'El alero sale más profundo que el alto de la abertura. La fuente resuelve estos casos con celosías u ojos de buey, que mantienen el mismo ángulo de corte repartido en piezas chicas.':
    'O beiral sai mais profundo que a altura da abertura. A fonte resolve esses casos com brises ou óculos, que mantêm o mesmo ângulo de corte repartido em peças pequenas.',
  'Lo que pide cada rumbo de pared': 'O que pede cada rumo de parede',
  'El peor rumbo pide *{factor} veces* más alero que el mejor en este mismo predio: {peor} contra {mejor}. La pared que mira al ecuador no es la que manda.':
    'O pior rumo pede *{factor} vezes* mais beiral que o melhor nesta mesma propriedade: {peor} contra {mejor}. A parede que olha para o equador não é a que manda.',
  'decide {mes} {hora}': 'decide {mes} {hora}',
  'Lo que ningún alero fijo puede hacer': 'O que nenhum beiral fixo pode fazer',
  'No se arregla con más profundidad: la geometría del sol es simétrica alrededor del solsticio y el clima no. Se arregla con una parte móvil, con una parra de hoja caduca, o aceptando el costo a sabiendas.':
    'Não se resolve com mais profundidade: a geometria do sol é simétrica em torno do solstício e o clima não. Resolve-se com uma parte móvel, com uma videira de folha caduca, ou aceitando o custo de olhos abertos.',
  'Las dos paredes, no una': 'As duas paredes, não uma',
  '¿Y el alero que ya tengo?': 'E o beiral que já tenho?',
  'Profundidad medida': 'Profundidade medida',
  'Tapa el *{pct} %* del sol directo del período sobre esa pared.':
    'Barra *{pct} %* do sol direto do período sobre essa parede.',
  'Inclinación de panel': 'Inclinação de painel',
  '*{grados}°* desde la horizontal, mirando al {lado}, para el máximo anual.':
    '*{grados}°* desde a horizontal, olhando para o {lado}, para o máximo anual.',
  'La app mostraba antes {grados}°, de una regla sin fuente que optimiza el invierno y no el año. El valor de acá sale del ajuste publicado sobre PVWatts, y sigue siendo una estimación por latitud: dos ciudades a la misma latitud pueden diferir once grados según la nubosidad.':
    'O app mostrava antes {grados}°, de uma regra sem fonte que otimiza o inverno e não o ano. O valor daqui sai do ajuste publicado sobre o PVWatts, e continua sendo uma estimativa por latitude: duas cidades na mesma latitude podem diferir onze graus conforme a nebulosidade.',
  'Por qué sale este número': 'Por que sai este número',
  'Lo que tapa un alero horizontal no es la altura del sol sino el *ángulo de sombra vertical*: la altura proyectada sobre el plano perpendicular a la pared. Son dos números distintos en cuanto la pared no mira exactamente al ecuador, y por eso la tabla de arriba tiene dieciséis filas y no una.':
    'O que um beiral horizontal barra não é a altura do sol, e sim o *ângulo de sombra vertical*: a altura projetada sobre o plano perpendicular à parede. São dois números distintos tão logo a parede não olhe exatamente para o equador, e por isso a tabela de cima tem dezesseis linhas e não uma.',
  'La hora es hora solar, no de reloj': 'A hora é hora solar, não de relógio',
  'El mediodía solar de este punto cae a las *{hora}* del reloj de {huso}: {minutos} minutos de corrimiento. La ventana de sombra va de 9 a 16 de reloj, así que no está centrada en el sol, y eso cambia qué pared manda.':
    'O meio-dia solar deste ponto cai às *{hora}* do relógio de {huso}: {minutos} minutos de defasagem. A janela de sombra vai das 9 às 16 de relógio, então não está centrada no sol, e isso muda qual parede manda.',
  'Huso horario del predio (UTC)': 'Fuso horário da propriedade (UTC)',
  'Por defecto se usa el huso nominal de la longitud. Varios países usan otro por ley —la Argentina entre ellos, con el huso de 45° O para un territorio que llega a 73° O—, y ahí el mediodía solar puede caer pasadas las 13:30. Con hora solar el mediodía estaría a las {hora} del huso nominal.':
    'Por padrão se usa o fuso nominal da longitude. Vários países usam outro por lei —a Argentina entre eles, com o fuso de 45° O para um território que chega a 73° O—, e aí o meio-dia solar pode cair depois das 13:30. Com hora solar o meio-dia estaria às {hora} do fuso nominal.',
  'Lo que este cálculo no mira': 'O que este cálculo não olha',
  'Es sombra geométrica del sol directo: sin radiación difusa, sin reflejo del piso ni de una pared vecina, y sin obstrucción del horizonte. Si hay monte alto al {lado}, el alero puede sobrar y eso lo ve la cuenca visual, no esto. También supone que el alero sobresale a los costados de la abertura: si no, el sol entra de flanco.':
    'É sombra geométrica do sol direto: sem radiação difusa, sem reflexo do piso nem de uma parede vizinha, e sem obstrução do horizonte. Se houver mata alta ao {lado}, o beiral pode sobrar, e isso quem vê é a bacia visual, não isto. Também supõe que o beiral se projeta para os lados da abertura: se não, o sol entra de flanco.',

  // ── 2d-3 · Lo que el motor del alero tiene para decir ────────────────────
  'El modelo adaptativo está calibrado con medias mensuales exteriores de {min} a {max} °C, y un mes del predio queda afuera ({meses}). Ahí el umbral es una extrapolación.':
    'O modelo adaptativo está calibrado com médias mensais exteriores de {min} a {max} °C, e um mês da propriedade fica fora ({meses}). Ali o limiar é uma extrapolação.',
  'El modelo adaptativo está calibrado con medias mensuales exteriores de {min} a {max} °C, y {cuantos} meses del predio quedan afuera ({meses}). Ahí el umbral es una extrapolación.':
    'O modelo adaptativo está calibrado com médias mensais exteriores de {min} a {max} °C, e {cuantos} meses da propriedade ficam fora ({meses}). Ali o limiar é uma extrapolação.',
  'Ningún mes supera el techo de confort: en este predio el alero no está para tapar calor sino para no tapar el sol de invierno, y el criterio de dimensionamiento es el opuesto.':
    'Nenhum mês supera o teto de conforto: nesta propriedade o beiral não está para barrar calor, e sim para não barrar o sol de inverno, e o critério de dimensionamento é o oposto.',
  'Los doce meses piden sombra, así que no hay un sol de invierno que convenga dejar entrar y el alero puede ser todo lo profundo que haga falta.':
    'Os doze meses pedem sombra, então não há um sol de inverno que convenha deixar entrar e o beiral pode ser tão profundo quanto for preciso.',
  'El corte no lo decide el mediodía sino el sol de las {hora}, a {hsa}° del eje de la pared, que trae el {frente} % de la intensidad que tendría de frente. Un alero dimensionado con la altura del mediodía no cubre ese rato.':
    'O corte não é decidido pelo meio-dia, e sim pelo sol das {hora}, a {hsa}° do eixo da parede, que traz {frente} % da intensidade que teria de frente. Um beiral dimensionado com a altura do meio-dia não cobre esse momento.',
  'El alero sale más profundo que el alto de la abertura. La fuente resuelve estos casos con celosías u ojos de buey que mantienen el mismo ángulo de corte en varias piezas chicas, en vez de una sola pieza voladiza.':
    'O beiral sai mais profundo que a altura da abertura. A fonte resolve esses casos com brises ou óculos que mantêm o mesmo ângulo de corte em várias peças pequenas, em vez de uma única peça em balanço.',
  'El sol repite el recorrido del medio de {mes} el {dia} de {mesGemelo}, así que el alero da la misma sombra los dos días. En {mes} la máxima media es de {tmaxMes} °C y en {gemelo} de {tmaxGemelo} °C: {dif} °C que el alero no puede distinguir.':
    'O sol repete o percurso do meio de {mes} no dia {dia} de {mesGemelo}, então o beiral dá a mesma sombra nos dois dias. Em {mes} a máxima média é de {tmaxMes} °C e em {gemelo} de {tmaxGemelo} °C: {dif} °C que o beiral não consegue distinguir.',
  'El sol del mediodía queda {dias} días del año del lado del {ladoPolo}, así que la pared que mira al {ladoPolo} también recibe sol alto y también necesita alero.':
    'O sol do meio-dia fica {dias} dias do ano do lado do {ladoPolo}, então a parede que olha para o {ladoPolo} também recebe sol alto e também precisa de beiral.',
  'El sol del mediodía queda siempre del lado del {ladoEcuador}: la pared del {ladoPolo} nunca lo recibe al mediodía, pero sí de mañana y de tarde.':
    'O sol do meio-dia fica sempre do lado do {ladoEcuador}: a parede do {ladoPolo} nunca o recebe ao meio-dia, mas recebe de manhã e de tarde.',
  'Pesando por la intensidad con que llega el sol, este alero bloquea el {pesado} % del sol directo del período. Sin pesar, la cuenta da {crudo} %: la diferencia es el sol rasante, que tapa fácil y calienta poco.':
    'Ponderando pela intensidade com que o sol chega, este beiral bloqueia {pesado} % do sol direto do período. Sem ponderar, a conta dá {crudo} %: a diferença é o sol rasante, que se barra fácil e esquenta pouco.',
  'El óptimo anual cae en {grados}°, casi plano. Se lleva a {piso}° porque un panel más acostado no se lava con la lluvia y el polvo cuesta más que los grados.':
    'O ótimo anual cai em {grados}°, quase plano. Sobe-se a {piso}° porque um painel mais deitado não é lavado pela chuva, e a poeira custa mais que os graus.',
  'Es una estimación por latitud. Dos ciudades a la misma latitud pueden tener óptimos separados por once grados según la nubosidad: Calgary 45° y Beek 34°, los dos a 51° N. Para una instalación conviene correr el cálculo del sitio.':
    'É uma estimativa por latitude. Duas cidades na mesma latitude podem ter ótimos separados por onze graus conforme a nebulosidade: Calgary 45° e Beek 34°, as duas a 51° N. Para uma instalação, convém rodar o cálculo do sítio.',
  'Por encima de 65° de latitud el ajuste publicado tiene pocos puntos y el óptimo depende más del clima que de la geometría.':
    'Acima de 65° de latitude o ajuste publicado tem poucos pontos e o ótimo depende mais do clima que da geometria.',
  'El mediodía solar cae a las {hora} del reloj nominal del huso: {minutos} minutos de corrimiento. La ventana de 9 a 16 no está centrada en el sol, y eso mueve qué pared manda.':
    'O meio-dia solar cai às {hora} do relógio nominal do fuso: {minutos} minutos de defasagem. A janela das 9 às 16 não está centrada no sol, e isso muda qual parede manda.',
  'El meridiano del huso se asume el nominal de la longitud. Varios países usan otro por ley —la Argentina entre ellos—, y en ese caso hay que pasarlo a mano.':
    'Assume-se o meridiano nominal da longitude como o do fuso. Vários países usam outro por lei —a Argentina entre eles—, e nesse caso é preciso informá-lo à mão.',

  // Los dos rumbos a los que puede mirar un panel o una pared, en las dos
  // formas en que salen en pantalla: con mayúscula cuando son el rótulo de
  // un campo y en minúscula cuando van adentro de una oración. Las dos
  // minúsculas el guardia no las ve —una palabra sin acento en minúscula es
  // indistinguible de un `id` para su filtro de prosa— y por eso están
  // nombradas en `tests/unit/clima/aleroIdioma.test.ts`.
  'Norte': 'Norte',
  'Sur': 'Sul',
  'norte': 'norte',
  'sur': 'sul',

  // ── 2d-4 · Lo que el guardia no podía ver ───────────────────────────────
  //
  // Veintitrés oraciones y rótulos que estaban en castellano **en archivos
  // declarados traducidos desde la 2b**, y que ninguna red podía acusar
  // porque el guardia sólo veía una oración de dos palabras o más sin
  // ningún valor adentro. Ver el encabezado de
  // `tests/unit/estetica/textos.test.ts`.
  'Trabajo sin guardar del {fecha}': 'Trabalho não salvo de {fecha}',
  'Restaurar': 'Restaurar',
  'Trazado por crestas: {largo} · pend. media {media}% (máx {maxima}%) · {cresta}% por cresta{cruces}':
    'Traçado por cristas: {largo} · decliv. média {media}% (máx {maxima}%) · {cresta}% por crista{cruces}',
  // La leyenda del PNG. «Pendiente (0–{max} %)», «Curvas de nivel» y
  // «Elevación del predio» ya estaban arriba, traducidas para el panel de
  // capas: la leyenda repetía las mismas oraciones en literales de
  // plantilla, al lado de las claves que ya existían.
  'Predio': 'Propriedade',
  'Hipsométrico global ({min}–{max} m)': 'Hipsométrico global ({min}–{max} m)',
  // El tooltip de cada barra del gráfico de ETP mensual. El mes ya pasaba por
  // `t()` adentro de la plantilla; el marco que lo rodeaba, no.
  'ETP {mes}: {mm} mm': 'ETP {mes}: {mm} mm',
  // La barra de dibujo y los controles del mapa: rótulos de una palabra
  // escritos sueltos entre dos etiquetas, que es el único lugar donde una
  // palabra sola no puede ser un `id`.
  'Orden': 'Ordem',
  '← Atrás': '← Recuar',
  'Adelante →': 'Avançar →',
  'Capa': 'Camada',
  'Dibujo': 'Desenho',
  'Elemento': 'Elemento',
  'Transformar': 'Transformar',
  'Redond.': 'Arred.',
  'Espejo': 'Espelho',
  'Rectangular': 'Retangular',
  'Notas': 'Notas',
  'Coordenadas': 'Coordenadas',
  // Las cuatro sub-pestañas del panel de represas (`SUBS_REPRESA`), que
  // vivían en un bloque que nadie había declarado.
  'Sugerencias': 'Sugestões',
  'Embalse': 'Reservatório',
  'Año': 'Ano',
  // ── 2d-4 · El contexto del predio ───────────────────────────────────────
  //
  // Es el único panel donde la cáscara y el contenido se tocan en la misma
  // pantalla. Lo que está acá abajo es la cáscara: los rótulos, las
  // preguntas que contesta cada ficha y —la parte más larga— las siete
  // tarjetas de censos nacionales, que son prosa nuestra sobre lo que cada
  // fuente dice y lo que no.
  //
  // Lo que NO está acá y no es un olvido: los nombres propios (ningún pueblo,
  // ninguna provincia, ningún organismo), las citas (la pregunta que hizo
  // cada censo, su universo, cada licencia) y el contenido de las fichas de
  // ecorregión, que va marcado con «ES» en pantalla. Ver el encabezado de
  // `components/ContextoPanel.tsx`.

  // Las tres salidas tempranas y el banner del bioma.
  'Trazá al menos 3 mojones para identificar el ecosistema y los saberes de la región.':
    'Trace ao menos 3 marcos para identificar o ecossistema e os saberes da região.',
  'El contexto se deriva de la clasificación climática. Cargá primero los datos de clima.':
    'O contexto se deriva da classificação climática. Carregue primeiro os dados de clima.',
  'Ir a Clima': 'Ir para Clima',
  'Ecosistema de base': 'Ecossistema de base',
  'Identificando la ecorregión…': 'Identificando a ecorregião…',
  'El ecosistema del predio sale de su ecorregión, no del clima. Un segundo.':
    'O ecossistema da propriedade sai da sua ecorregião, não do clima. Um segundo.',
  'Ecorregión {id} · {nombre}': 'Ecorregião {id} · {nombre}',

  // Las cuatro fichas.
  'Ecosistema': 'Ecossistema',
  'Saberes': 'Saberes',
  'Pueblos': 'Povos',
  'Análogos': 'Análogos',

  // La ficha de la ecorregión. Los títulos de sección se traducen; lo que
  // cuelga de ellos es contenido y lleva la marca «ES».
  'Ecosistema natural': 'Ecossistema natural',
  'Vegetación': 'Vegetação',
  'Fauna': 'Fauna',
  'Suelos': 'Solos',
  'Especies nativas clave': 'Espécies nativas chave',
  'Prácticas documentadas en el territorio': 'Práticas documentadas no território',
  'En uso': 'Em uso',
  'En retroceso': 'Em retrocesso',
  'Documentada': 'Documentada',
  'Van fechadas y sin atribuir: lo que una excavación data es la obra, no quién la hizo, y a escala de ecorregión —que abarca muchos pueblos y ninguno la ocupa entera— ponerle un nombre sería inventarlo. Donde la fuente sí lo dice, está en el texto.':
    'Vão datadas e sem atribuição: o que uma escavação data é a obra, não quem a fez, e na escala de uma ecorregião —que abrange muitos povos e nenhum a ocupa inteira— pôr um nome seria inventá-lo. Onde a fonte diz, está no texto.',
  'Saberes ancestrales y tradicionales': 'Saberes ancestrais e tradicionais',
  'Para profundizar': 'Para aprofundar',

  // ── Pueblos originarios ─────────────────────────────────────────────────
  'Pueblos originarios': 'Povos originários',

  // Argentina: el registro del INAI.
  'Comunidades registradas · INAI': 'Comunidades registradas · INAI',
  'En {jurisdiccion} el registro del INAI no tiene comunidades inscriptas ni relevadas, y es la única jurisdicción del país en esa situación. Es un dato del registro, no del territorio: dice que ninguna comunidad hizo ahí el trámite. El censo, más abajo, cuenta la gente que igual está.':
    'Em {jurisdiccion} o registro do INAI não tem comunidades inscritas nem levantadas, e é a única jurisdição do país nessa situação. É um dado do registro, não do território: diz que nenhuma comunidade fez ali o trâmite. O censo, mais abaixo, conta as pessoas que estão ali de todo modo.',
  'Una comunidad registrada, de un pueblo:': 'Uma comunidade registrada, de um povo:',
  'Una comunidad registrada, de estos pueblos:': 'Uma comunidade registrada, destes povos:',
  '{cuantas} comunidades registradas, de un pueblo:': '{cuantas} comunidades registradas, de um povo:',
  '{cuantas} comunidades registradas, de estos pueblos:': '{cuantas} comunidades registradas, destes povos:',
  'El departamento que devolvió el geocodificador no coincide con ninguno del registro, así que la respuesta es provincial. Preferimos eso a elegir un departamento parecido.':
    'O departamento que o geocodificador devolveu não coincide com nenhum do registro, então a resposta é provincial. Preferimos isso a escolher um departamento parecido.',
  'En toda la provincia de {provincia}': 'Em toda a província de {provincia}',
  '{comunidades} comunidades registradas, {conPersoneria} con personería jurídica inscripta, y estos pueblos:':
    '{comunidades} comunidades registradas, {conPersoneria} com personalidade jurídica inscrita, e estes povos:',
  'Relevamiento territorial (Ley 26.160)': 'Levantamento territorial (Lei 26.160)',
  '{culminado} culminado · {enCurso} en curso · {sinRelevar} sin relevar':
    '{culminado} concluído · {enCurso} em curso · {sinRelevar} sem levantamento',
  ' · {sinDato} sin dato': ' · {sinDato} sem dado',
  'Es una lista, no un mapa.': 'É uma lista, não um mapa.',
  'No decimos dónde está cada comunidad. Los pueblos van escritos como los escribe el registro, con sus variantes, porque decidir cómo se llama un pueblo no es trabajo de una app. Y los números cuentan comunidades en las que el registro anota a ese pueblo, así que la columna puede sumar más que el total: hay comunidades anotadas con más de un pueblo.':
    'Não dizemos onde fica cada comunidade. Os povos vão escritos como o registro os escreve, com suas variantes, porque decidir como se chama um povo não é trabalho de um aplicativo. E os números contam comunidades nas quais o registro anota aquele povo, então a coluna pode somar mais que o total: há comunidades anotadas com mais de um povo.',
  'Un departamento que no figura no es un territorio sin pueblos originarios:':
    'Um departamento que não aparece não é um território sem povos originários:',
  'es un territorio sin comunidades *registradas*. El registro depende de que una comunidad haya iniciado y sostenido un trámite ante el Estado, así que su ausencia habla del trámite y no de la gente.':
    'é um território sem comunidades *registradas*. O registro depende de que uma comunidade tenha iniciado e sustentado um trâmite junto ao Estado, então a sua ausência fala do trâmite e não das pessoas.',
  'Foto del registro al {fecha} · {licencia}. El registro se mueve; esta tabla no.':
    'Retrato do registro em {fecha} · {licencia}. O registro se move; esta tabela não.',

  // Argentina: el Censo 2022.
  'Personas que se reconocen indígenas · Censo 2022': 'Pessoas que se reconhecem indígenas · Censo 2022',
  'Una persona se reconoce indígena o descendiente de pueblos originarios: el {porcentaje}% de las {poblacion} que viven ahí en viviendas particulares.':
    'Uma pessoa se reconhece indígena ou descendente de povos originários: {porcentaje}% das {poblacion} que vivem ali em domicílios particulares.',
  '{personas} personas se reconocen indígenas o descendientes de pueblos originarios: el {porcentaje}% de las {poblacion} que viven ahí en viviendas particulares.':
    '{personas} pessoas se reconhecem indígenas ou descendentes de povos originários: {porcentaje}% das {poblacion} que vivem ali em domicílios particulares.',
  'El departamento que devolvió el geocodificador no coincide con ninguno de los que publica el censo, así que la respuesta es provincial.':
    'O departamento que o geocodificador devolveu não coincide com nenhum dos que o censo publica, então a resposta é provincial.',
  'En toda la provincia son {personas} personas, el {porcentaje}% de la población en viviendas particulares. En todo el país el promedio es {pais}%.':
    'Em toda a província são {personas} pessoas, {porcentaje}% da população em domicílios particulares. Em todo o país a média é {pais}%.',
  'Pueblos declarados en {provincia}': 'Povos declarados em {provincia}',
  'Y {pueblos} pueblos más, {personas} personas entre todos.': 'E mais {pueblos} povos, {personas} pessoas entre todos.',
  'Otras {personas} personas —el {porcentaje}% de las que se reconocen indígenas en la provincia— no declararon a qué pueblo pertenecen. La lista de arriba es lo que contestó quien contestó, no un padrón.':
    'Outras {personas} pessoas —{porcentaje}% das que se reconhecem indígenas na província— não declararam a que povo pertencem. A lista acima é o que respondeu quem respondeu, não um cadastro.',
  'El censo cuenta personas donde viven, no territorio.': 'O censo conta pessoas onde vivem, não território.',
  'Alguien que se reconoce parte de un pueblo del noroeste y vive en Rosario suma en Santa Fe, y eso no dice nada sobre la tierra de Santa Fe. Para saber si hay territorio en trámite al lado del predio, el dato es el del registro.':
    'Alguém que se reconhece parte de um povo do noroeste e vive em Rosário soma em Santa Fe, e isso não diz nada sobre a terra de Santa Fe. Para saber se há território em trâmite ao lado da propriedade, o dado é o do registro.',
  'Censo del 18 de mayo de 2022, resultados definitivos publicados en marzo de 2024. Cuadros 1, 8 y 10 de población indígena y cuadro 3 de estructura, por provincia.':
    'Censo de 18 de maio de 2022, resultados definitivos publicados em março de 2024. Quadros 1, 8 e 10 de população indígena e quadro 3 de estrutura, por província.',

  // Chile.
  'Pertenencia a un pueblo indígena · Censo 2024 · Chile': 'Pertencimento a um povo indígena · Censo 2024 · Chile',
  'Una persona es o se considera perteneciente a un pueblo indígena u originario: el {porcentaje}% de las {poblacion} censadas en la comuna.':
    'Uma pessoa é ou se considera pertencente a um povo indígena ou originário: {porcentaje}% das {poblacion} recenseadas na comuna.',
  '{personas} personas son o se consideran pertenecientes a un pueblo indígena u originario: el {porcentaje}% de las {poblacion} censadas en la comuna.':
    '{personas} pessoas são ou se consideram pertencentes a um povo indígena ou originário: {porcentaje}% das {poblacion} recenseadas na comuna.',
  'Provincia de {provincia} · {region}': 'Província de {provincia} · {region}',
  '{personas} personas —el {porcentaje}% de las {poblacion} censadas en sus {comunas} comunas—. La comuna exacta no se pudo fijar con lo que devolvió el geocodificador, así que la respuesta es provincial.':
    '{personas} pessoas —{porcentaje}% das {poblacion} recenseadas nas suas {comunas} comunas—. A comuna exata não pôde ser fixada com o que o geocodificador devolveu, então a resposta é provincial.',
  'No se pudo fijar ni la comuna ni la provincia con lo que devolvió el geocodificador, así que la respuesta es regional.':
    'Não foi possível fixar nem a comuna nem a província com o que o geocodificador devolveu, então a resposta é regional.',
  'En toda la región {region} son {personas} personas, el {porcentaje}% de la población censada. En todo Chile el promedio es {pais}%.':
    'Em toda a região {region} são {personas} pessoas, {porcentaje}% da população recenseada. Em todo o Chile a média é {pais}%.',
  'Pueblos declarados en {region}': 'Povos declarados em {region}',
  'Otras {personas} personas marcaron «otro pueblo», que el censo no abre. *La lista chilena es cerrada:* son las {pueblos} alternativas de la ley 19.253 y sus modificaciones, con Chango desde 2020 y Selk\'nam desde 2023. No se puede comparar con la lista argentina, que es abierta y la escribió quien respondía.':
    'Outras {personas} pessoas marcaram «outro povo», que o censo não abre. *A lista chilena é fechada:* são as {pueblos} alternativas da lei 19.253 e suas modificações, com Chango desde 2020 e Selk\'nam desde 2023. Não se pode comparar com a lista argentina, que é aberta e foi escrita por quem respondia.',
  'Y la otra fuente —el {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice si hay tierra indígena inscripta al lado del predio.':
    'E a outra fonte —o {organismo}, que é o equivalente do registro argentino— não está aqui: {motivo}. Então esta seção não diz se há terra indígena inscrita ao lado da propriedade.',
  'Censo levantado entre el 9 de marzo y el 31 de julio de 2024, tabla publicada el 30/06/2025 y actualizada el 04/12/2025 · {licencia}. El porcentaje se calcula sobre la población censada; el INE publica {pais}% para el país porque divide por las {respondieron} personas que respondieron la pregunta, y ese denominador no está publicado por comuna.':
    'Censo levantado entre 9 de março e 31 de julho de 2024, tabela publicada em 30/06/2025 e atualizada em 04/12/2025 · {licencia}. A porcentagem é calculada sobre a população recenseada; o INE publica {pais}% para o país porque divide pelas {respondieron} pessoas que responderam à pergunta, e esse denominador não está publicado por comuna.',

  // Paraguay.
  'El operativo del IV Censo Indígena 2022 no relevó comunidades en {jurisdiccion}: salió a censar catorce de los diecisiete departamentos del país, más Asunción. *Eso dice adónde fue el operativo, no que no haya gente.* De hecho, las {porCarnet} personas que el Censo Nacional contó aparte, por declarar que tienen carnet indígena, no están abiertas por departamento en ningún cuadro.':
    'A operação do IV Censo Indígena 2022 não levantou comunidades em {jurisdiccion}: saiu a recensear catorze dos dezessete departamentos do país, mais Assunção. *Isso diz para onde foi a operação, não que não haja gente.* De fato, as {porCarnet} pessoas que o Censo Nacional contou à parte, por declararem ter carteira indígena, não estão abertas por departamento em nenhum quadro.',
  'Población indígena · IV Censo Indígena 2022 · Paraguay': 'População indígena · IV Censo Indígena 2022 · Paraguai',
  'Distrito de {distrito} · {departamento}': 'Distrito de {distrito} · {departamento}',
  '{personas} personas censadas en una comunidad.': '{personas} pessoas recenseadas em uma comunidade.',
  '{personas} personas censadas en {localidades} comunidades, aldeas, barrios o núcleos de familias.':
    '{personas} pessoas recenseadas em {localidades} comunidades, aldeias, bairros ou núcleos de famílias.',
  'urbana': 'urbana',
  'rural': 'rural',
  'y personas que el censo cuenta como no indígenas': 'e pessoas que o censo conta como não indígenas',
  'Y {localidades} más, con {personas} personas entre todas.': 'E mais {localidades}, com {personas} pessoas entre todas.',
  'El distrito no se pudo fijar con lo que devolvió el geocodificador, así que la respuesta es departamental.':
    'O distrito não pôde ser fixado com o que o geocodificador devolveu, então a resposta é departamental.',
  'En todo {departamento}, el operativo censó {personas} personas indígenas en un distrito.':
    'Em todo {departamento}, a operação recenseou {personas} pessoas indígenas em um distrito.',
  'En todo {departamento}, el operativo censó {personas} personas indígenas en {distritos} distritos.':
    'Em todo {departamento}, a operação recenseou {personas} pessoas indígenas em {distritos} distritos.',
  'Otras {personas} personas viven en esas mismas comunidades y el censo las cuenta como no indígenas.':
    'Outras {personas} pessoas vivem nessas mesmas comunidades e o censo as conta como não indígenas.',
  '*Acá no va ningún porcentaje*, y no es un olvido: este censo es un operativo aparte del censo nacional, así que el único denominador disponible mediría otra cosa que el numerador.':
    '*Aqui não vai nenhuma porcentagem*, e não é um esquecimento: este censo é uma operação separada do censo nacional, então o único denominador disponível mediria outra coisa que o numerador.',
  'Pueblos censados en {departamento}': 'Povos recenseados em {departamento}',
  'Y {pueblos} pueblos más, con {personas} personas entre todos.': 'E mais {pueblos} povos, com {personas} pessoas entre todos.',
  'Los nombres con barra son un pueblo, no dos.': 'Os nomes com barra são um povo, não dois.',
  'El INE conserva las dos formas porque el pueblo se cambió el nombre y quiere no perder la comparación con los censos anteriores: las comunidades de Casanillo y Pesempo\'o se autodenominaron Toba Enenlhet en este censo, y la Organización Pueblo Guaraní acordó en julio de 2022 llamarse Pueblo Guaraní en todas sus comunidades. El censo es por declaración.':
    'O INE conserva as duas formas porque o povo mudou de nome e não quer perder a comparação com os censos anteriores: as comunidades de Casanillo e Pesempo\'o se autodenominaram Toba Enenlhet neste censo, e a Organización Pueblo Guaraní acordou em julho de 2022 chamar-se Pueblo Guaraní em todas as suas comunidades. O censo é por declaração.',
  'Y la otra fuente —el {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice si hay personería, liderazgo reconocido ni tierra titulada al lado del predio.':
    'E a outra fonte —o {organismo}, que é o equivalente do registro argentino— não está aqui: {motivo}. Então esta seção não diz se há personalidade jurídica, liderança reconhecida nem terra titulada ao lado da propriedade.',
  'Relevado desde el 9 de noviembre de 2022, durante quince días · {licencia}. El total oficial del país es {total} personas —el {porcentaje}% de {poblacion}—: las {operativo} de estas tablas más {porCarnet} que el Censo Nacional captó aparte, por declarar que tienen carnet indígena, y que ningún cuadro abre por departamento. Los nombres van como los escribe el cuadro: los archivos que publica el INE no traen tildes, aunque su propia publicación escriba Nivaclé, Angaité, Guaraní y Tavyterã.':
    'Levantado a partir de 9 de novembro de 2022, durante quinze dias · {licencia}. O total oficial do país é {total} pessoas —{porcentaje}% de {poblacion}—: as {operativo} destas tabelas mais {porCarnet} que o Censo Nacional captou à parte, por declararem ter carteira indígena, e que nenhum quadro abre por departamento. Os nomes vão como o quadro os escreve: os arquivos que o INE publica não trazem acentos, embora a sua própria publicação escreva Nivaclé, Angaité, Guaraní e Tavyterã.',

  // Perú.
  'Población indígena u originaria · Censo 2017 · Perú': 'População indígena ou originária · Censo 2017 · Peru',
  '{personas} personas se declararon indígenas u originarias, sobre {censadas} censadas *de 12 y más años*: el {porcentaje}%.':
    '{personas} pessoas se declararam indígenas ou originárias, sobre {censadas} recenseadas *de 12 anos ou mais*: {porcentaje}%.',
  'De los Andes {andes} · de la Amazonía {amazonia}. El INEI las publica separadas y acá van igual: el total no es una fila de ningún cuadro, es esta suma.':
    'Dos Andes {andes} · da Amazônia {amazonia}. O INEI as publica separadas e aqui vão assim mesmo: o total não é uma linha de nenhum quadro, é esta soma.',
  'La edad del universo no es un detalle.': 'A idade do universo não é um detalhe.',
  'La pregunta por la autoidentificación se le hizo sólo a las personas de 12 y más años, así que el porcentaje es sobre ellas. Dividir por la población total del departamento daría un número más chico que no mide lo mismo.':
    'A pergunta pela autoidentificação foi feita só às pessoas de 12 anos ou mais, então a porcentagem é sobre elas. Dividir pela população total do departamento daria um número menor que não mede a mesma coisa.',
  'Lengua materna de esa población': 'Língua materna dessa população',
  'Castellano': 'Castelhano',
  'La lengua materna no es el pueblo.': 'A língua materna não é o povo.',
  'Es la que aprendió en la niñez, y en todo el país {castellano} de los {andes} indígenas de los Andes declaran castellano. Está acá porque el censo no publica un conteo comparable para cada uno de los 55 pueblos que reconoce el Ministerio de Cultura, y esto es lo más cerca que llega. Las barras —Awajún/Aguaruna, Shipibo/Konibo— son dos nombres de una lengua, no dos lenguas.':
    'É a que aprendeu na infância, e em todo o país {castellano} dos {andes} indígenas dos Andes declaram castelhano. Está aqui porque o censo não publica uma contagem comparável para cada um dos 55 povos que o Ministério da Cultura reconhece, e isto é o mais perto que chega. As barras —Awajún/Aguaruna, Shipibo/Konibo— são dois nomes de uma língua, não duas línguas.',
  'Esta respuesta es departamental y no baja.': 'Esta resposta é departamental e não desce mais.',
  'Los anexos del INEI abren por edad, por sexo y por área urbana o rural, pero no por provincia ni por distrito. Y la otra fuente —la {organismo}, que es el equivalente del registro argentino— no está acá: {motivo}. Así que esta sección no dice qué comunidades hay al lado del predio ni si están tituladas.':
    'Os anexos do INEI abrem por idade, por sexo e por área urbana ou rural, mas não por província nem por distrito. E a outra fonte —a {organismo}, que é o equivalente do registro argentino— não está aqui: {motivo}. Então esta seção não diz que comunidades há ao lado da propriedade nem se estão tituladas.',
  'Momento censal del 22 de octubre de 2017 · {licencia}. En todo el país son {personas} personas —el {porcentaje}% de {censadas} censadas de 12 y más años—. Los números son los de la publicación final, que recodifica las respuestas: dan 5.179.774 quechuas donde los primeros perfiles difundidos daban 5.176.809.':
    'Momento censal de 22 de outubro de 2017 · {licencia}. Em todo o país são {personas} pessoas —{porcentaje}% de {censadas} recenseadas de 12 anos ou mais—. Os números são os da publicação final, que recodifica as respostas: dão 5.179.774 quéchuas onde os primeiros perfis divulgados davam 5.176.809.',

  // Brasil. La clave castellana del encabezado ya está en portugués: nombra
  // el cuadro del IBGE con el título que el IBGE le puso, y por eso los dos
  // lados coinciden. No es un descuido.
  'População indígena · Censo 2022 · Brasil': 'População indígena · Censo 2022 · Brasil',
  '{personas} personas indígenas sobre {poblacion} habitantes del municipio: el {porcentaje}%.':
    '{personas} pessoas indígenas sobre {poblacion} habitantes do município: {porcentaje}%.',
  'En todo {estado} son {personas} sobre {poblacion} —el {porcentaje}%—. El municipio brasileño incluye la ciudad y toda su zona rural, así que es la escala que le corresponde a un campo.':
    'Em todo {estado} são {personas} sobre {poblacion} —{porcentaje}%—. O município brasileiro inclui a cidade e toda a sua zona rural, então é a escala que corresponde a uma propriedade rural.',
  '{personas} personas indígenas sobre {poblacion} habitantes del estado: el {porcentaje}%.':
    '{personas} pessoas indígenas sobre {poblacion} habitantes do estado: {porcentaje}%.',
  'Esta respuesta es del estado entero, no del municipio.': 'Esta resposta é do estado inteiro, não do município.',
  'El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {estado} —suele pasar en zona rural, donde contesta con el nombre de un paraje—.':
    'O geocodificador devolveu «{localidad}», que não é nenhum dos {municipios} municípios de {estado} —costuma acontecer em zona rural, onde responde com o nome de um lugarejo—.',
  'El geocodificador no devolvió localidad para este punto.': 'O geocodificador não devolveu localidade para este ponto.',
  'A escala de estado el número dice poco: Brasil es grande y la población indígena está muy concentrada.':
    'Na escala do estado o número diz pouco: o Brasil é grande e a população indígena está muito concentrada.',
  'El total son dos preguntas, no una.': 'O total são duas perguntas, não uma.',
  'De los {total} del país, {corRaca} declararon «cor ou raça indígena» en la pregunta general y {seConsidera} no la declararon pero dijeron considerarse indígenas. Esa segunda pregunta sólo se hizo dentro de tierras y localidades indígenas, así que está concentrada donde hay tierras demarcadas y no se puede leer como si fuera comparable entre estados.':
    'Dos {total} do país, {corRaca} declararam «cor ou raça indígena» na pergunta geral e {seConsidera} não a declararam mas disseram considerar-se indígenas. Essa segunda pergunta só foi feita dentro de terras e localidades indígenas, então está concentrada onde há terras demarcadas e não se pode ler como se fosse comparável entre estados.',
  'Cero también es un dato.': 'Zero também é um dado.',
  'El censo no contó ninguna persona indígena en este municipio, y son {sinIndigenas} de los {municipios} del país. No dice que nunca haya habido nadie: dice qué contó este censo, en 2022, con estas preguntas.':
    'O censo não contou nenhuma pessoa indígena neste município, e são {sinIndigenas} dos {municipios} do país. Não diz que nunca houve ninguém: diz o que este censo contou, em 2022, com estas perguntas.',
  'Municipios con más población indígena en {uf}': 'Municípios com mais população indígena em {uf}',
  'Esto no dice dónde están las tierras indígenas.': 'Isto não diz onde estão as terras indígenas.',
  'Las demarca y publica la {organismo}, y no está acá: {motivo}. Así que esta sección no dice si el predio linda con una tierra demarcada ni en qué etapa está.':
    'Quem as demarca e publica é a {organismo}, e não está aqui: {motivo}. Então esta seção não diz se a propriedade faz limite com uma terra demarcada nem em que etapa está.',
  '{licencia}. En todo el país son {personas} personas —el {porcentaje}% de {poblacion} habitantes—, en {municipios} municipios.':
    '{licencia}. Em todo o país são {personas} pessoas —{porcentaje}% de {poblacion} habitantes—, em {municipios} municípios.',

  // México.
  'Hablantes de lengua indígena · Censo 2020 · México': 'Falantes de língua indígena · Censo 2020 · México',
  '{personas} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio: el {porcentaje}%.':
    '{personas} pessoas de 3 anos ou mais falam uma língua indígena, sobre {tresYMas} dessa idade no município: {porcentaje}%.',
  'De esas, {monolingues} no hablan español. Es el dato que decide en qué lengua se habla una reunión, y si hace falta traducción para que el proyecto se discuta de verdad.':
    'Dessas, {monolingues} não falam espanhol. É o dado que decide em que língua se faz uma reunião, e se é necessária tradução para que o projeto seja discutido de verdade.',
  'En todo {entidad} son {personas} sobre {tresYMas} —el {porcentaje}%—.':
    'Em todo {entidad} são {personas} sobre {tresYMas} —{porcentaje}%—.',
  '{personas} personas de 3 años y más hablan una lengua indígena en {entidad}, sobre {tresYMas} de esa edad: el {porcentaje}%.':
    '{personas} pessoas de 3 anos ou mais falam uma língua indígena em {entidad}, sobre {tresYMas} dessa idade: {porcentaje}%.',
  '*Hay {cuantos} municipios que se llaman «{nombre}» y no sabemos en cuál está el predio.* El censo escribe el nombre sin el distrito que los distingue, y entre esos {cuantos} la proporción de hablantes va del 4 % al 95 %: contestar uno al azar sería errarle por mucho. Así que esta respuesta es de la entidad entera.':
    '*Há {cuantos} municípios que se chamam «{nombre}» e não sabemos em qual está a propriedade.* O censo escreve o nome sem o distrito que os distingue, e entre esses {cuantos} a proporção de falantes vai de 4 % a 95 %: responder um ao acaso seria errar por muito. Então esta resposta é da entidade inteira.',
  '{personas} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en la entidad: el {porcentaje}%.':
    '{personas} pessoas de 3 anos ou mais falam uma língua indígena, sobre {tresYMas} dessa idade na entidade: {porcentaje}%.',
  'Esta respuesta es de la entidad, no del municipio.': 'Esta resposta é da entidade, não do município.',
  'El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {entidad} —suele pasar en zona rural, donde contesta con el nombre de un paraje—.':
    'O geocodificador devolveu «{localidad}», que não é nenhum dos {municipios} municípios de {entidad} —costuma acontecer em zona rural, onde responde com o nome de um lugarejo—.',
  'El geocodificador no devolvió ni municipio ni localidad para este punto.':
    'O geocodificador não devolveu nem município nem localidade para este ponto.',
  'A escala de entidad el número dice poco: en Oaxaca hay municipios del 4 % y municipios del 99 %.':
    'Na escala da entidade o número diz pouco: em Oaxaca há municípios de 4 % e municípios de 99 %.',
  'Esto cuenta lengua, no identidad.': 'Isto conta língua, não identidade.',
  'El cuestionario que se le hizo a toda la población pregunta si la persona habla una lengua indígena, y son {hablantes} en el país. La pregunta por considerarse indígena se hizo aparte, en el cuestionario ampliado —que es una muestra— y da alrededor de {aproximado}: cerca de tres veces más gente. Esa cifra no está acá porque {porQue}. Así que este número deja afuera a la mayoría de las personas indígenas de México, y no es un error del censo: es otra pregunta.':
    'O questionário aplicado a toda a população pergunta se a pessoa fala uma língua indígena, e são {hablantes} no país. A pergunta por considerar-se indígena foi feita à parte, no questionário ampliado —que é uma amostra— e dá por volta de {aproximado}: cerca de três vezes mais gente. Essa cifra não está aqui porque {porQue}. Então este número deixa de fora a maioria das pessoas indígenas do México, e não é um erro do censo: é outra pergunta.',
  'En 2020 nadie declaró hablar una lengua indígena en este municipio, y son {sinHablantes} de los {municipios} del país. No dice que no haya pueblos originarios: dice que nadie declaró hablar la lengua.':
    'Em 2020 ninguém declarou falar uma língua indígena neste município, e são {sinHablantes} dos {municipios} do país. Não diz que não haja povos originários: diz que ninguém declarou falar a língua.',
  'Otra pregunta, otra población.': 'Outra pergunta, outra população.',
  '{personas} personas del municipio se consideran afromexicanas o afrodescendientes. No es población indígena y no se suma con la de arriba: son {pais} en todo el país y el censo las cuenta con su propia pregunta.':
    '{personas} pessoas do município se consideram afro-mexicanas ou afrodescendentes. Não é população indígena e não se soma com a de cima: são {pais} em todo o país e o censo as conta com a sua própria pergunta.',
  'Municipios con más hablantes en {entidad}': 'Municípios com mais falantes em {entidad}',
  'Esto no dice qué pueblos son.': 'Isto não diz que povos são.',
  'El censo no desagrega por pueblo, y la lista de los 71 pueblos la publica el {organismo}: no está acá porque {motivo}.':
    'O censo não desagrega por povo, e a lista dos 71 povos é publicada pelo {organismo}: não está aqui porque {motivo}.',
  '{atribucion}. {licencia}. En todo el país son {personas} personas —el {porcentaje}% de {tresYMas} de 3 años y más—, en {municipios} municipios. {transformacion}.':
    '{atribucion}. {licencia}. Em todo o país são {personas} pessoas —{porcentaje}% de {tresYMas} de 3 anos ou mais—, em {municipios} municípios. {transformacion}.',

  // Guatemala.
  'Pueblo de pertenencia · Censo 2018 · Guatemala': 'Povo de pertencimento · Censo 2018 · Guatemala',
  'Sobre {poblacion} personas censadas en el municipio: *{maya} del pueblo Maya* —el {porcentaje}%—, {xinka} Xinka y {garifuna} Garífuna.':
    'Sobre {poblacion} pessoas recenseadas no município: *{maya} do povo Maya* —{porcentaje}%—, {xinka} Xinka e {garifuna} Garífuna.',
  'Sobre {poblacion} personas censadas en el departamento: *{maya} del pueblo Maya* —el {porcentaje}%—, {xinka} Xinka y {garifuna} Garífuna.':
    'Sobre {poblacion} pessoas recenseadas no departamento: *{maya} do povo Maya* —{porcentaje}%—, {xinka} Xinka e {garifuna} Garífuna.',
  'El geocodificador devolvió «{localidad}», que no es ninguno de los {municipios} municipios de {departamento}. La cifra es la del departamento entero.':
    'O geocodificador devolveu «{localidad}», que não é nenhum dos {municipios} municípios de {departamento}. A cifra é a do departamento inteiro.',
  'No se pudo identificar el municipio, así que la cifra es la del departamento entero.':
    'Não foi possível identificar o município, então a cifra é a do departamento inteiro.',
  'Acá no hay un total «indígena», y no es un olvido.': 'Aqui não há um total «indígena», e não é um esquecimento.',
  'El INE publica cada pueblo por su cuenta y no publica la suma. Sumarlos es fácil y por eso mismo no se hace: el resultado se vería igual de oficial que los otros tres números y no lo avala ningún cuadro del censo. Quien necesite el total lo suma sabiendo que lo está sumando.':
    'O INE publica cada povo por conta própria e não publica a soma. Somá-los é fácil e por isso mesmo não se faz: o resultado pareceria tão oficial quanto os outros três números e nenhum quadro do censo o avaliza. Quem precisar do total o soma sabendo que está somando.',
  'Comunidades lingüísticas mayas en {territorio}': 'Comunidades linguísticas maias em {territorio}',
  'Estas 22 están adentro del pueblo Maya.': 'Estas 22 estão dentro do povo Maya.',
  'No son pueblos que se agreguen: son la subdivisión del cuadro A6 dentro de los {maya} mayas de acá, y suman exactamente ese número. Sumarlas al pueblo Maya contaría dos veces a la misma gente.':
    'Não são povos que se somem: são a subdivisão do quadro A6 dentro dos {maya} maias de aqui, e somam exatamente esse número. Somá-las ao povo Maya contaria duas vezes a mesma gente.',
  'En 2018 nadie declaró pertenecer a un pueblo originario en este territorio. La pregunta se le hizo a toda la población censada, así que el cero es una respuesta del censo y no un dato que falte.':
    'Em 2018 ninguém declarou pertencer a um povo originário neste território. A pergunta foi feita a toda a população recenseada, então o zero é uma resposta do censo e não um dado que falte.',
  'Municipios con más población {pueblo} en {departamento}': 'Municípios com mais população {pueblo} em {departamento}',
  'Esto es una jurisdicción, no un territorio.': 'Isto é uma jurisdição, não um território.',
  'El censo baja hasta lugar poblado y trae el centroide de cada uno, y eso no se usa: un centroide censal no dibuja dónde vive un pueblo. Lo que se muestra es el municipio, que es una división administrativa y contesta cuánta gente de cada pueblo fue censada ahí.':
    'O censo desce até lugar povoado e traz o centroide de cada um, e isso não se usa: um centroide censal não desenha onde vive um povo. O que se mostra é o município, que é uma divisão administrativa e responde quanta gente de cada povo foi recenseada ali.',
  'Falta la otra fuente.': 'Falta a outra fonte.',
  'No se encontró {organismo}: {motivo}. O sea que acá hay censo y no hay registro, y las dos cosas contestan preguntas distintas.':
    'Não se encontrou {organismo}: {motivo}. Ou seja, aqui há censo e não há registro, e as duas coisas respondem perguntas diferentes.',
  '{atribucion}. {licencia}. En todo el país son {maya} personas del pueblo Maya —el {pctMaya}%—, {xinka} Xinka —el {pctXinka}%— y {garifuna} Garífuna, sobre {poblacion} personas censadas en {municipios} municipios. La pregunta se le hizo a toda la población y las categorías del cuadro suman exactamente ese total: no hay «no declarado».':
    '{atribucion}. {licencia}. Em todo o país são {maya} pessoas do povo Maya —{pctMaya}%—, {xinka} Xinka —{pctXinka}%— e {garifuna} Garífuna, sobre {poblacion} pessoas recenseadas em {municipios} municípios. A pergunta foi feita a toda a população e as categorias do quadro somam exatamente esse total: não há «não declarado».',

  // Los once países que entran sólo con la cifra nacional.
  '*{personas} personas* en todo el país.': '*{personas} pessoas* em todo o país.',
  '*{personas} personas* en todo el país: el {porcentaje}% de {base} {baseDice}.':
    '*{personas} pessoas* em todo o país: {porcentaje}% de {base} {baseDice}.',
  '*{personas} personas* en todo el país, el {porcentaje}% según {organismo}.':
    '*{personas} pessoas* em todo o país, {porcentaje}% segundo {organismo}.',
  'El {porcentaje}% de las {base} {baseDice} contestó que sí. *{organismo} no publica un total de personas*, así que acá no hay uno: sacarlo del porcentaje sería una estimación nuestra.':
    '{porcentaje}% de {base} {baseDice} respondeu que sim. *{organismo} não publica um total de pessoas*, então aqui não há um: tirá-lo da porcentagem seria uma estimativa nossa.',
  '*{organismo} no publica un total de personas*, así que acá no hay uno.':
    '*{organismo} não publica um total de pessoas*, então aqui não há um.',
  'La pregunta fue «{pregunta}» · {universo}': 'A pergunta foi «{pregunta}» · {universo}',
  'No hay dato del lugar del predio.': 'Não há dado do lugar da propriedade.',
  'Es el número de todo el país y nada más: {porQue}.': 'É o número de todo o país e nada mais: {porQue}.',

  // Saberes territoriales de la capa 2.
  'Saber territorial documentado acá': 'Saber territorial documentado aqui',
  'Portan: {quienes}': 'Portam: {quienes}',
  'Territorio según': 'Território segundo',
  'Aparece porque el predio cae dentro del territorio documentado, no por el país ni por la ecorregión. Es una descripción publicada, no una recomendación de manejo: lo que corresponda hacer se conversa con quienes portan el saber.':
    'Aparece porque a propriedade cai dentro do território documentado, não pelo país nem pela ecorregião. É uma descrição publicada, não uma recomendação de manejo: o que couber fazer se conversa com quem porta o saber.',

  // Análogos del mundo y el clima al que va el predio.
  'Análogos en el mundo · {ficha}': 'Análogos no mundo · {ficha}',
  'Regiones con clima parecido': 'Regiões com clima parecido',
  'Técnicas y sistemas análogos': 'Técnicas e sistemas análogos',
  'A dónde va este clima': 'Para onde vai este clima',
  'La clase no cambia. Eso es una buena noticia y vale escribirla: el sistema que diseñes hoy sigue siendo el que le corresponde al lugar dentro de varias décadas.':
    'A classe não muda. Isso é uma boa notícia e vale escrevê-la: o sistema que você desenhar hoje continua sendo o que corresponde ao lugar dentro de várias décadas.',
  'Lo que se mueve es *{queCambia}*.': 'O que se move é *{queCambia}*.',
  'Ese clima hoy existe en · {ficha}': 'Esse clima hoje existe em · {ficha}',
  'Y ahí se cultiva así': 'E ali se cultiva assim',

  // El pie, y la oración que explica la marca «ES».
  'Contenido curado de divulgación, derivado del clima y la ubicación. Orientativo — verificá los saberes locales con las comunidades y fuentes de tu zona, que siempre tienen el conocimiento más preciso del lugar.':
    'Conteúdo curado de divulgação, derivado do clima e da localização. Orientativo — verifique os saberes locais com as comunidades e fontes da sua região, que sempre têm o conhecimento mais preciso do lugar.',
  'Las secciones marcadas con «ES» siguen en castellano: la traducción de las fichas del territorio está en curso.':
    'As seções marcadas com «ES» seguem em castelhano: a tradução das fichas do território está em curso.',
  'Este contenido todavía está en castellano: la traducción de las fichas del territorio está en curso.':
    'Este conteúdo ainda está em castelhano: a tradução das fichas do território está em curso.',
  // ── 2d-5 · El embalse: cuánta agua guarda y cuánta tierra hay que mover ──
  //
  // El panel más largo de la app después del informe. Tiene cuatro pasos, seis
  // partidas de obra, el replanteo del muro, la cuenca de aporte, el balance
  // anual y el agua del rodeo que bebe de ahí.
  //
  // Lo que no está acá: el título del manual del NRC, que es una cita. Está
  // declarado en el guardia.
  'El lado elegido no cae sobre datos de elevación.':
    'O lado escolhido não cai sobre dados de elevação.',
  'La cuenca puede estar incompleta: la divisoria llega al límite del área analizada.':
    'A bacia pode estar incompleta: o divisor de águas chega ao limite da área analisada.',
  'No se pudo delinear la cuenca desde ese muro. Probá con otro lado.':
    'Não foi possível delinear a bacia a partir desse barramento. Tente outro lado.',
  'Error al calcular la cuenca. Reintentá.': 'Erro ao calcular a bacia. Tente de novo.',
  'Elegí un polígono cerrado.': 'Escolha um polígono fechado.',
  'Elegí de qué lado va el muro (paso 3).': 'Escolha de que lado vai o barramento (passo 3).',
  'No se pudo obtener la elevación del terreno.': 'Não foi possível obter a elevação do terreno.',
  'El polígono no contiene suficientes datos de elevación.':
    'O polígono não contém dados de elevação suficientes.',
  'Error al calcular el embalse.': 'Erro ao calcular o reservatório.',

  // Los cuatro pasos.
  'Calcular el embalse': 'Calcular o reservatório',
  'Cuánta agua guarda y cuánta tierra hay que mover: integra la elevación bajo el pelo de agua y dimensiona el muro.':
    'Quanta água guarda e quanta terra há que mover: integra a elevação sob a lâmina de água e dimensiona o barramento.',
  'Poné el espejo de agua en el mapa': 'Coloque o espelho de água no mapa',
  'Dibujar espejo de agua': 'Desenhar espelho de água',
  'Los sitios sugeridos dejan un pin donde iría el muro: dibujá el espejo alrededor de ese pin, siguiendo las curvas de nivel.':
    'Os locais sugeridos deixam um alfinete onde iria o barramento: desenhe o espelho em volta desse alfinete, seguindo as curvas de nível.',
  'Elegí cuál es': 'Escolha qual é',
  'Todavía no hay ningún polígono ni zona sobre el mapa. Cuando dibujes uno, aparece acá.':
    'Ainda não há nenhum polígono nem zona sobre o mapa. Quando você desenhar um, aparece aqui.',
  'Elegí el polígono de la represa…': 'Escolha o polígono da barragem…',
  'Elegí de qué lado va el muro': 'Escolha de que lado vai o barramento',
  'Primero elegí el polígono del espejo (paso 2).': 'Primeiro escolha o polígono do espelho (passo 2).',
  'Lado {n} · {largo} m · cota mínima {cota} m': 'Lado {n} · {largo} m · cota mínima {cota} m',
  'Lado {n} · {largo} m': 'Lado {n} · {largo} m',
  'Lado {n}': 'Lado {n}',
  'Lado {n}:': 'Lado {n}:',
  'el que más agua deja': 'o que deixa mais água',
  'el más bajo': 'o mais baixo',
  'Es el lado que vas a cerrar: el cuello de botella entre las laderas. Pasá el mouse por encima para verlo en el mapa.':
    'É o lado que você vai fechar: o gargalo entre as encostas. Passe o mouse por cima para vê-lo no mapa.',
  'Las cotas aparecen después de calcular, o si ya pasaste por Topografía.':
    'As cotas aparecem depois de calcular, ou se você já passou por Topografia.',
  '*m³/m³* es la relación de almacenamiento: agua embalsada sobre tierra movida, con el muro en los mínimos publicados y el vaso que encuentra el terreno. Es el mismo número que más abajo figura como «eficiencia del sitio», calculado antes de elegir. Por debajo de {umbral} el cierre se porta como una presa de ladera, que es la posición menos eficiente del paisaje.':
    '*m³/m³* é a relação de armazenamento: água represada sobre terra movida, com o barramento nos mínimos publicados e o vaso que o terreno oferece. É o mesmo número que mais abaixo aparece como «eficiência do local», calculado antes de escolher. Abaixo de {umbral} o fechamento se comporta como uma barragem de encosta, que é a posição menos eficiente da paisagem.',
  'Por qué algunos lados no sirven': 'Por que alguns lados não servem',
  'Primero elegí el polígono del espejo (paso 2)': 'Primeiro escolha o polígono do espelho (passo 2)',
  'Primero elegí el lado del muro (paso 3)': 'Primeiro escolha o lado do barramento (passo 3)',
  'Calculando…': 'Calculando…',
  'Calcular embalse': 'Calcular reservatório',
  'Falta el espejo (paso 1).': 'Falta o espelho (passo 1).',
  'Falta elegir el polígono (paso 2).': 'Falta escolher o polígono (passo 2).',
  'Falta elegir el lado del muro (paso 3).': 'Falta escolher o lado do barramento (passo 3).',

  // Las represas guardadas.
  'Abrir': 'Abrir',
  'Borrar': 'Apagar',
  'Ordenadas por agua embalsada sobre tierra movida: la primera es la que mejor paga el movimiento de suelo, que no siempre es la más grande. Abrir una repone sus parámetros y la vuelve a calcular.':
    'Ordenadas por água represada sobre terra movida: a primeira é a que melhor paga o movimento de solo, que não é sempre a maior. Abrir uma repõe os seus parâmetros e a calcula de novo.',

  // El resultado del embalse.
  'Nivel de agua': 'Nível de água',
  'Mostrar el agua en': 'Mostrar a água em',
  'Volumen agua': 'Volume de água',
  'Área inundada': 'Área inundada',
  'Prof. máxima': 'Prof. máxima',
  'Prof. media': 'Prof. média',
  'Lado {lado}, vértice {vertice}': 'Lado {lado}, vértice {vertice}',

  // El muro.
  'Muro / terraplén': 'Barramento / aterro',
  'Aguada / tajamar': 'Aguada / tanque',
  'Represa de ladera': 'Barragem de encosta',
  'Alto máx. / medio': 'Altura máx. / média',
  'Base máx. / media': 'Base máx. / média',
  'Áng. interno': 'Âng. interno',
  'Áng. externo': 'Âng. externo',
  'Sección máx. / media': 'Seção máx. / média',
  'Vol. terraplén': 'Vol. aterro',
  'Movimiento de suelo, por partida': 'Movimento de solo, por item',
  'Destape de la huella': 'Limpeza da área de apoio',
  'Suelo vegetal retirado bajo el muro. No va adentro del terraplén: se pudre y deja huecos. Se acopia.':
    'Solo vegetal retirado sob o barramento. Não vai dentro do aterro: apodrece e deixa vazios. Fica estocado.',
  // 'Zanja de anclaje' se escribia aca con 'Vala de ancoragem', que
  // es la traduccion literal del castellano y nombra otra cosa. La
  // entrada unica vive en la 2d-10, con el termino que la ingenieria
  // brasilena usa para el «cutoff» de AH-590.
  'Se excava bajo el eje hasta material firme, antes de empezar el muro.':
    'Escava-se sob o eixo até material firme, antes de começar o barramento.',
  'Relleno arcilloso de la zanja': 'Reenchimento argiloso da vala',
  'Arcilla compactada en capas, para que el agua no se vaya por debajo del muro.':
    'Argila compactada em camadas, para que a água não passe por baixo do barramento.',
  'Núcleo impermeable': 'Núcleo impermeável',
  'La tierra más profunda y arcillosa del préstamo, al centro de la contención.':
    'A terra mais profunda e argilosa da área de empréstimo, ao centro da contenção.',
  'Espaldones': 'Espaldas',
  'La tierra de profundidad media hace el cuerpo de los dos taludes.':
    'A terra de profundidade média faz o corpo dos dois taludes.',
  'Revestimiento del talud externo': 'Revestimento do talude externo',
  'El suelo vegetal del destape, devuelto sobre la cara de aguas abajo para que agarre pasto.':
    'O solo vegetal da limpeza, devolvido sobre a face de jusante para que pegue capim.',
  'Ancho de corona': 'Largura da crista',
  'Largo del muro (m)': 'Comprimento do barramento (m)',
  'Talud interno · lado del agua (H:1V)': 'Talude interno · lado da água (H:1V)',
  'Talud externo · lado seco (H:1V)': 'Talude externo · lado seco (H:1V)',
  'Taludes sugeridos {interno}:1 aguas arriba y {externo}:1 aguas abajo.':
    'Taludes sugeridos {interno}:1 a montante e {externo}:1 a jusante.',
  'Material según el suelo del sitio:': 'Material conforme o solo do local:',
  'Sin dato de suelo cargado: se asume una mezcla areno-arcillosa. Cargá el suelo (pestaña Suelo) para afinarlo.':
    'Sem dado de solo carregado: assume-se uma mistura areno-argilosa. Carregue o solo (aba Solo) para refinar.',
  'Volver a la geometría que sugiere el criterio': 'Voltar à geometria que o critério sugere',
  '{relacion} m³ de agua por m³ de tierra movida es la eficiencia de una presa de ladera, que es la posición menos eficiente del paisaje. Vale la pena probar otro emplazamiento antes que afinar este muro.':
    '{relacion} m³ de água por m³ de terra movida é a eficiência de uma barragem de encosta, que é a posição menos eficiente da paisagem. Vale a pena tentar outra locação antes de refinar este barramento.',
  'Balance de tierra': 'Balanço de terra',
  'Compactado en obra': 'Compactado em obra',
  'A excavar (banco)': 'A escavar (banco)',
  'Agua que gana el vaso': 'Água que o vaso ganha',
  'Baja el fondo': 'Baixa o fundo',

  // El replanteo: el papel con el que se pasa el plano al suelo.
  'Replanteo del muro': 'Locação do barramento',
  'Esto no es el plano en forma de tabla: es el papel con el que se pasa el plano al suelo. Trae dónde va cada estaca del eje del coronamiento, qué mojón de referencia la gobierna y cuánto relleno hay que levantar en cada una, medido desde ese mojón. Las estacas de talud no están: salen de la sección y de la altura de cada estación, no de la progresiva.':
    'Isto não é a planta em forma de tabela: é o papel com o qual se passa a planta para o chão. Traz onde vai cada estaca do eixo da crista, que marco de referência a governa e quanto aterro há que levantar em cada uma, medido desde esse marco. As estacas de talude não estão: saem da seção e da altura de cada estação, não da progressiva.',
  'El perfil del terreno bajo el eje tenía {huecos} de {muestras} muestras sin dato en el modelo de elevación, y alguna en un extremo del eje. Se rellenaron por interpolación para que el perfil siga alineado con el eje, pero donde el hueco toca un estribo la cota de ese estribo es supuesta.':
    'O perfil do terreno sob o eixo tinha {huecos} de {muestras} amostras sem dado no modelo de elevação, e alguma num extremo do eixo. Foram preenchidas por interpolação para que o perfil siga alinhado com o eixo, mas onde o vazio toca um encontro a cota desse encontro é suposta.',
  'El perfil del terreno bajo el eje tenía {huecos} de {muestras} muestras sin dato en el modelo de elevación. Se rellenaron por interpolación para que el perfil siga alineado con el eje.':
    'O perfil do terreno sob o eixo tinha {huecos} de {muestras} amostras sem dado no modelo de elevação. Foram preenchidas por interpolação para que o perfil siga alinhado com o eixo.',

  // La cuenca de aporte desde el muro.
  'Cuenca de aporte': 'Bacia de contribuição',
  'Muro: *lado {n}*': 'Barramento: *lado {n}*',
  '(el más bajo)': '(o mais baixo)',
  'Delineando cuenca…': 'Delineando a bacia…',
  'Calcular cuenca desde el muro': 'Calcular a bacia a partir do barramento',
  'Área de cuenca': 'Área da bacia',
  'Recorrido flujo': 'Percurso do fluxo',

  // Guardar, y la pestaña que todavía no tiene embalse.
  'Guardada como «{nombre}»': 'Salva como «{nombre}»',
  'Guardar esta represa': 'Salvar esta barragem',
  'Todavía no hay embalse calculado. Andá a *{pestana}*, dibujá el espejo de agua y calculalo: con eso se llena esta pestaña.':
    'Ainda não há reservatório calculado. Vá a *{pestana}*, desenhe o espelho de água e calcule: com isso esta aba se preenche.',
  'Cálculo de embalse': 'Cálculo de reservatório',

  // El balance anual del embalse.
  'Cobertura de la cuenca': 'Cobertura da bacia',
  'Como el predio (falta Cobertura)': 'Como a propriedade (falta Cobertura)',
  'Como el predio (satélite)': 'Como a propriedade (satélite)',
  'Cuenca aporte (ha)': 'Bacia de contribuição (ha)',
  'Coef. escorrentía': 'Coef. de escoamento',
  'Infiltr. (mm/día)': 'Infiltr. (mm/dia)',
  'Hacienda que bebe de acá': 'Rebanho que bebe daqui',
  'Es el mismo rodeo que usa Producción: lo que cambies acá se ve allá, y al revés.':
    'É o mesmo rebanho que Produção usa: o que você mudar aqui se vê lá, e ao contrário.',
  'Aguanta todo el año': 'Aguenta todo o ano',
  'No cubre la demanda': 'Não cobre a demanda',
  '{meses} mes(es) con déficit': '{meses} mês(es) com déficit',
  'déficit': 'déficit',
  'Aporte anual': 'Contribuição anual',
  'Demanda anual': 'Demanda anual',
  'Evaporación anual': 'Evaporação anual',
  'Infiltración anual': 'Infiltração anual',
  'Derrame anual': 'Vertimento anual',
  'Demanda mensual': 'Demanda mensal',
  'coeficiente de escorrentía': 'coeficiente de escoamento',
  'varía entre *0,65* mientras el agua se calienta y *1,25* cuando devuelve el calor, porque un embalse hondo en clima templado guarda la radiación de una estación para la otra.':
    'varia entre *0,65* enquanto a água se aquece e *1,25* quando devolve o calor, porque um reservatório fundo em clima temperado guarda a radiação de uma estação para a outra.',
  'acá es *{factor}* todo el año.': 'aqui é *{factor}* todo o ano.',

  // El talud explicado.
  '¿Qué es un talud «H:1V»?': 'O que é um talude «H:1V»?',
  'Metros horizontales por cada metro vertical.': 'Metros horizontais por cada metro vertical.',
  'Interno · {talud}:1': 'Interno · {talud}:1',
  'lado del agua': 'lado da água',
  'ocupa {ancho} m de ancho con {alto} m de alto':
    'ocupa {ancho} m de largura com {alto} m de altura',
  'Externo · {talud}:1': 'Externo · {talud}:1',
  'lado seco': 'lado seco',
  'El interno va siempre más tendido. Está saturado, le pega el oleaje y la condición que lo hace deslizar es el *vaciado rápido*: cuando la represa baja de golpe, el agua que quedó adentro del terraplén empuja hacia afuera y ya no está la del vaso sosteniéndola. Parar ese talud para ahorrar tierra es donde se rompen los muros.':
    'O interno vai sempre mais deitado. Está saturado, as ondas batem nele e a condição que o faz deslizar é o *rebaixamento rápido*: quando a barragem baixa de repente, a água que ficou dentro do aterro empurra para fora e já não está a do vaso a sustentá-la. Levantar esse talude para economizar terra é onde os barramentos se rompem.',

  // El agua del rodeo que bebe de la represa.
  'El agua de esta hacienda': 'A água deste rebanho',
  'Mes de más calor ({mes})': 'Mês de mais calor ({mes})',
  'Mes de menos': 'Mês de menos',
  'El consumo sale de la *temperatura media de cada mes* y no de un litraje fijo por cabeza: entre el mes más fresco y el más caluroso hay *{diferencia}* de diferencia. A {grados} °C este rodeo toma {litros} L por día.':
    'O consumo sai da *temperatura média de cada mês* e não de uma litragem fixa por cabeça: entre o mês mais fresco e o mais quente há *{diferencia}* de diferença. A {grados} °C este rebanho toma {litros} L por dia.',
  'Sin clima cargado el consumo queda en el valor declarado de cada categoría, igual todo el año. Calculá el clima del predio y pasa a salir de la temperatura de cada mes.':
    'Sem clima carregado o consumo fica no valor declarado de cada categoria, igual todo o ano. Calcule o clima da propriedade e passa a sair da temperatura de cada mês.',
  'Llegan al agua': 'Chegam à água',
  'todo junto': 'tudo junto',
  'de a poco': 'aos poucos',
  'Beben a la vez': 'Bebem ao mesmo tempo',
  'Caudal de pico': 'Vazão de pico',
  'Es el caudal que elige el diámetro del caño y el tamaño del bebedero, y *no es el consumo diario dividido 24*: así daría {cuanto}. «De a poco» vale cuando hay agua en cada potrero y ningún animal camina más de {umbral} m hasta ella; si el bebedero es uno solo y lejos, llegan juntos y se pelean el acceso.':
    'É a vazão que escolhe o diâmetro do tubo e o tamanho do bebedouro, e *não é o consumo diário dividido por 24*: assim daria {cuanto}. «Aos poucos» vale quando há água em cada piquete e nenhum animal caminha mais de {umbral} m até ela; se o bebedouro é um só e longe, chegam juntos e disputam o acesso.',
  '{veces} veces menos': '{veces} vezes menos',
  'mucho menos': 'muito menos',
  'El mes más caluroso pasa los 32 °C, que es donde termina la tabla: arriba de ahí el valor queda acotado y puede quedar corto.':
    'O mês mais quente passa dos 32 °C, que é onde a tabela termina: acima disso o valor fica limitado e pode ficar curto.',
  'de dónde salen estos números': 'de onde saem estes números',
  'Consumo:': 'Consumo:',
  'Caudal y bebedero:': 'Vazão e bebedouro:',

  // ── 2d-5 · El corte de pasto: de dónde sale el kilo de forraje ───────────
  //
  // Reemplaza una escalera por lluvia anual sin fuente por una medición del
  // campo, y despeja el techo del sitio con el balance de Wight y Hanks. Las
  // cinco preguntas del corte van abajo: cada opción se guarda por su `v` y
  // se muestra por su `t`.
  'No se pudo traer la serie diaria de este punto.':
    'Não foi possível trazer a série diária deste ponto.',
  'La serie tiene {nulos} días incompletos en esa ventana. El reanálisis llega con unos días de atraso, así que si el corte es muy reciente hay que esperar; rellenar esos días con cero convertiría un hueco en una seca.':
    'A série tem {nulos} dias incompletos nessa janela. A reanálise chega com alguns dias de atraso, então se o corte é muito recente há que esperar; preencher esses dias com zero transformaria um vazio numa seca.',
  'La serie no cubre completa la temporada que declaraste.':
    'A série não cobre inteira a temporada que você declarou.',
  'Falló el pedido de la serie diaria. Reintentá en unos segundos.':
    'O pedido da série diária falhou. Tente de novo em alguns segundos.',
  'No se pudo traer la serie completa de este punto.':
    'Não foi possível trazer a série completa deste ponto.',
  'Falló el pedido de la serie completa. Reintentá en unos segundos.':
    'O pedido da série completa falhou. Tente de novo em alguns segundos.',
  '¿Cortaste pasto en el predio? El forraje puede salir de ahí':
    'Você cortou capim na propriedade? A forragem pode sair daí',
  'Los {kg} kg MS/ha·año de arriba salen de una escalera por lluvia anual *sin fuente*, y ese número multiplica la carga, el rodeo y el agua. Un corte de pasto de este campo lo reemplaza por una medición, y además deja despejar el techo del sitio con el balance hídrico diario de Wight y Hanks.':
    'Os {kg} kg MS/ha·ano de cima saem de uma escada por chuva anual *sem fonte*, e esse número multiplica a lotação, o rebanho e a água. Um corte de capim deste campo o substitui por uma medição, e ainda permite isolar o teto do local com o balanço hídrico diário de Wight e Hanks.',
  'Hace falta el *suelo*: el balance necesita el agua útil del perfil, capa por capa.':
    'Falta o *solo*: o balanço precisa da água disponível do perfil, camada por camada.',
  'El perfil de este punto no llega a los 90 cm que el modelo reparte en tres capas, o alguna capa quedó sin agua útil. No se puede correr el balance acá.':
    'O perfil deste ponto não chega aos 90 cm que o modelo reparte em três camadas, ou alguma camada ficou sem água disponível. Não se pode rodar o balanço aqui.',

  // Cuánto se cortó.
  'Pesé aros': 'Pesei anéis',
  'Tengo kg/ha': 'Tenho kg/ha',
  'Materia seca del aro (g)': 'Matéria seca do anel (g)',
  'Superficie del aro (m²)': 'Superfície do anel (m²)',
  'Materia seca cosechada (kg/ha)': 'Matéria seca colhida (kg/ha)',
  'Son {kg} kg MS/ha. Un aro solo no alcanza: cortá varios y promedialos antes de cargar el número.':
    'São {kg} kg MS/ha. Um anel só não basta: corte vários e tire a média antes de carregar o número.',

  // Las cinco preguntas del corte, y sus opciones.
  '¿Cuándo se cortó?': 'Quando foi cortado?',
  'En madurez de las gramíneas': 'Na maturação das gramíneas',
  'Antes, todavía crecía': 'Antes, ainda crescia',
  'Después, ya estaba seco': 'Depois, já estava seco',
  'No sé': 'Não sei',
  'Cortes del paño en la temporada': 'Cortes do pano na temporada',
  'El número de arriba es…': 'O número de cima é…',
  'Un corte solo': 'Um corte só',
  'La suma de la temporada': 'A soma da temporada',
  '¿Qué corte de la temporada?': 'Qual corte da temporada?',
  '¿Qué se levantó?': 'O que foi levantado?',
  'Todo lo herbáceo': 'Tudo o que é herbáceo',
  'Sólo las forrajeras': 'Só as forrageiras',
  'Incluye ramas de arbustos': 'Inclui ramos de arbustos',
  '¿Cómo se pesó?': 'Como foi pesado?',
  'Seco en estufa': 'Seco em estufa',
  'Seco al aire': 'Seco ao ar',
  'Verde, recién cortado': 'Verde, recém cortado',
  'Remanente en pie (cm)': 'Resíduo em pé (cm)',
  '¿Qué había en el paño?': 'O que havia no pano?',
  'Pastizal natural': 'Campo nativo',
  'Pastura sembrada': 'Pastagem semeada',
  'Verdeo anual': 'Pastagem anual',
  '¿Recibió algo?': 'Recebeu algo?',
  'Nada: secano': 'Nada: sequeiro',
  'Fertilizado': 'Fertilizado',
  // «Riego» no va acá: ya está arriba, en el panel de producción. Una clave
  // repetida se queda con la última y la primera desaparece en silencio.
  'Riego y fertilizante': 'Irrigação e fertilizante',
  'Arrancó a crecer': 'Começou a crescer',
  'Día del corte': 'Dia do corte',
  'Esas dos fechas son la temporada que el balance va a correr día por día. Además se traen los {dias} días anteriores para arrancar el perfil con la lluvia real que hubo, en vez de suponer cuánta agua tenía.':
    'Essas duas datas são a temporada que o balanço vai rodar dia a dia. Além disso trazem-se os {dias} dias anteriores para começar o perfil com a chuva real que houve, em vez de supor quanta água tinha.',
  'Ese corte no es la magnitud que el modelo necesita':
    'Esse corte não é a magnitude de que o modelo precisa',
  'Qué medir:': 'O que medir:',

  // El resultado del balance.
  'Corriendo el balance día por día…': 'Rodando o balanço dia a dia…',
  'Correr el balance de esa temporada': 'Rodar o balanço dessa temporada',
  'El corte medido': 'O corte medido',
  '{dias} días, {lluvia} mm de lluvia': '{dias} dias, {lluvia} mm de chuva',
  'Sed de la temporada': 'Sede da temporada',
  'T/Tp: 1,00 es agua sin limitar': 'T/Tp: 1,00 é água sem limitação',
  '{desde} a {hasta} kg MS/ha': '{desde} a {hasta} kg MS/ha',
  'La banda salió *{ancho} veces ancha* porque la temporada fue seca: ahí el perfil no se recarga y recuerda con qué empezó, así que ningún mes extra de historia la cierra. Lo que la cierra es medir el agua del suelo cuando arranca el rebrote.':
    'A faixa saiu *{ancho} vezes larga* porque a temporada foi seca: ali o perfil não se recarrega e lembra com o que começou, então nenhum mês extra de histórico a fecha. O que a fecha é medir a água do solo quando a rebrota começa.',
  'Usar los {kg} kg/ha del corte arriba': 'Usar os {kg} kg/ha do corte acima',
  'Se ofrece el corte y no el techo: el Yp es lo que el campo daría con el agua sin limitar, y cargarlo como forraje del año dimensionaría el rodeo para un año que puede no llegar. Y un corte es una temporada: con la de otro año el número cambia.':
    'Oferece-se o corte e não o teto: o Yp é o que o campo daria com a água sem limitação, e carregá-lo como forragem do ano dimensionaria o rebanho para um ano que pode não chegar. E um corte é uma temporada: com a de outro ano o número muda.',
  '*El campo dice «por año» y esto es materia en pie*, que no es lo mismo: un pico de materia en pie es el {minima} a {maxima} % de lo que el pastizal produjo en la temporada, porque el resto murió o se cayó antes del corte. *Igual no hay que multiplicarlo*: el uso admisible que viene después está calibrado contra ensayos definidos por el forraje que dejan en pie, y corregir hacia arriba sumaría a la carga el pasto que se descompuso antes de que llegara el animal.':
    '*O campo diz «por ano» e isto é matéria em pé*, que não é a mesma coisa: um pico de matéria em pé é {minima} a {maxima} % do que o campo produziu na temporada, porque o resto morreu ou caiu antes do corte. *Mesmo assim não se deve multiplicá-lo*: o uso admissível que vem depois está calibrado contra ensaios definidos pela forragem que deixam em pé, e corrigir para cima somaria à lotação o capim que se decompôs antes de o animal chegar.',
  '*Ese corte es de un año.* El techo del sitio repartido en las temporadas que de verdad pasaron dice cuánto forraje hubo en cada una, y con eso se puede elegir para qué año dimensionar el rodeo. En el sitio donde este modelo está validado, un año bueno dio *{ancho} veces* el forraje de uno malo.':
    '*Esse corte é de um ano.* O teto do local repartido nas temporadas que de fato passaram diz quanta forragem houve em cada uma, e com isso se pode escolher para que ano dimensionar o rebanho. No local onde este modelo está validado, um ano bom deu *{ancho} vezes* a forragem de um ano ruim.',

  // El forraje año por año.
  'Corriendo el balance de sesenta temporadas…': 'Rodando o balanço de sessenta temporadas…',
  'Repartir el techo en los años que pasaron': 'Repartir o teto nos anos que passaram',
  'El corte y la serie se corrieron con dos demandas atmosféricas distintas —una con la Eo de Jensen-Haise y la otra con la ETo de FAO-56— y los dos índices no son comparables: multiplicarlos daría kilos con un 16 % de error que no se ve. Volvé a pedir las dos cosas en un rato.':
    'O corte e a série foram rodados com duas demandas atmosféricas diferentes —uma com a Eo de Jensen-Haise e a outra com a ETo da FAO-56— e os dois índices não são comparáveis: multiplicá-los daria quilos com 16 % de erro que não se vê. Peça as duas coisas de novo mais tarde.',
  'Una de las dos corridas restringió la extracción de las capas profundas por temperatura de suelo y la otra no, así que los dos índices no son comparables. Volvé a pedir las dos cosas en un rato.':
    'Uma das duas rodadas restringiu a extração das camadas profundas por temperatura de solo e a outra não, então os dois índices não são comparáveis. Peça as duas coisas de novo mais tarde.',
  'Una de las dos corridas arrancó la temporada con el agua del perfil medida y la otra con la que deja el balance de invierno, y entre las dos los kilos del año seco cambian hasta un 39 %. Volvé a pedir las dos cosas en un rato.':
    'Uma das duas rodadas começou a temporada com a água do perfil medida e a outra com a que o balanço de inverno deixa, e entre as duas os quilos do ano seco mudam até 39 %. Peça as duas coisas de novo mais tarde.',
  'Las dos corridas identificaron una clase de textura distinta para el mismo píxel, así que pasaron la humedad del reanalísis a agua útil con dos suelos distintos: entre las dos clases más parecidas el agua del mismo día cambia hasta 22 mm sobre 150. Volvé a pedir las dos cosas en un rato.':
    'As duas rodadas identificaram uma classe de textura diferente para o mesmo pixel, então converteram a umidade da reanálise em água disponível com dois solos diferentes: entre as duas classes mais parecidas a água do mesmo dia muda até 22 mm sobre 150. Peça as duas coisas de novo mais tarde.',
  'Una de las dos corridas le restó el escurrimiento a la lluvia de cada día y la otra no. El escurrimiento baja el índice y sube el Yp que se despeja dividiendo por él, así que mezclarlos se paga dos veces. Volvé a pedir las dos cosas en un rato.':
    'Uma das duas rodadas subtraiu o escoamento da chuva de cada dia e a outra não. O escoamento baixa o índice e sobe o Yp que se isola dividindo por ele, então misturá-los se paga duas vezes. Peça as duas coisas de novo mais tarde.',
  'Ninguna temporada de la serie sirve: en este punto el perfil nunca se llena, así que el agua con la que arranca cada año no se puede saber y la distribución no existe. Lo que la daría es medir el agua del suelo.':
    'Nenhuma temporada da série serve: neste ponto o perfil nunca se enche, então a água com que cada ano começa não se pode saber e a distribuição não existe. O que a daria é medir a água do solo.',
  '{n} temporadas de {desde} a {hasta} ({afuera} quedaron afuera porque todavía arrastraban el agua con la que arrancó la cadena).':
    '{n} temporadas de {desde} a {hasta} ({afuera} ficaram de fora porque ainda arrastavam a água com que a cadeia começou).',
  '{n} temporadas de {desde} a {hasta}.': '{n} temporadas de {desde} a {hasta}.',
  'El techo que se reparte son *{kg} kg/ha*, y sale de {de}: el balance continuo midió el agua que el perfil tenía cuando arrancó *tu* temporada, así que la banda se cierra en un punto.':
    'O teto que se reparte é *{kg} kg/ha*, e sai de {de}: o balanço contínuo mediu a água que o perfil tinha quando *a sua* temporada começou, então a faixa se fecha num ponto.',
  'El techo que se reparte son *{kg} kg/ha*, y sale de {de}.':
    'O teto que se reparte é *{kg} kg/ha*, e sai de {de}.',
  'Un año malo (p10)': 'Um ano ruim (p10)',
  'uno de cada diez años da esto o menos': 'um de cada dez anos dá isto ou menos',
  'La mediana': 'A mediana',
  'la mitad de los años queda por debajo': 'metade dos anos fica abaixo',
  'Un año bueno (p90)': 'Um ano bom (p90)',
  'sólo uno de cada diez lo supera': 'só um de cada dez o supera',
  '{glosa} — fue {anio}, índice {indice}': '{glosa} — foi {anio}, índice {indice}',
  '*Cuál de los tres cargar es una decisión tuya y no hay un percentil publicado para tomarla.* Lo que sí está publicado es que la carga calculada con el año promedio «{cita}» —{fuente}—, y acá medido: en el sitio de validación {bajo} de {anios} temporadas quedaron por debajo del año promedio.':
    '*Qual dos três carregar é uma decisão sua e não há um percentil publicado para tomá-la.* O que sim está publicado é que a lotação calculada com o ano médio «{cita}» —{fuente}—, e aqui medido: no local de validação {bajo} de {anios} temporadas ficaram abaixo do ano médio.',
  'Los {cuantos} supuestos de la serie completa': 'Os {cuantos} pressupostos da série completa',
  'Los {cuantos} supuestos que el balance no pudo traer':
    'Os {cuantos} pressupostos que o balanço não pôde trazer',

  // ── 2d-6 · El pastoreo rotativo ──────────────────────────────────────────
  //
  // Cuántas parcelas pide la pastura, cuánto cuesta cada opción de alambre y
  // de agua, y el fusible del año seco. Los nombres de las temporadas del
  // calendario salen de `NOMBRES_SUR`/`NOMBRES_NORTE`/`NOMBRES_TROPICO`, que
  // están declarados desde la 2d-3.
  'Pastoreo rotativo': 'Pastoreio rotativo',
  'Antes de gastar en alambre: los estudios de pastizal de larga duración encontraron que *acertarle a la carga rinde más que rotar*. La rotación resuelve otras cosas —el parejo del pastoreo y la calidad de la dieta— pero si hay plata para una sola, va a ajustar la carga.':
    'Antes de gastar em cerca: os estudos de campo nativo de longa duração encontraram que *acertar a lotação rende mais que rotacionar*. A rotação resolve outras coisas —a uniformidade do pastoreio e a qualidade da dieta— mas se há dinheiro para uma só, vai para ajustar a lotação.',
  'Eso se hace en *{donde}*.': 'Isso se faz em *{donde}*.',
  'Producción → Ganadería': 'Produção → Pecuária',
  'Qué pastura tenés': 'Que pastagem você tem',
  'Es la decisión que más mueve de esta pestaña, porque *las templadas y las tropicales piden lo contrario*: la templada necesita más descanso con calor —se frena— y la tropical menos, porque el calor es cuando crece. Un calendario copiado de un campo con una y aplicado a la otra queda exactamente al revés.':
    'É a decisão que mais pesa nesta aba, porque *as temperadas e as tropicais pedem o contrário*: a temperada precisa de mais descanso no calor —ela freia— e a tropical de menos, porque o calor é quando cresce. Um calendário copiado de um campo com uma e aplicado à outra fica exatamente ao contrário.',
  'Por el clima de este punto, acequia sugiere *{pastura}*: de los {meses} meses con lluvia suficiente para crecer, {calurosos} llegan a los 22 °C a los que las gramíneas tropicales le ganan a las templadas.':
    'Pelo clima deste ponto, acequia sugere *{pastura}*: dos {meses} meses com chuva suficiente para crescer, {calurosos} chegam aos 22 °C em que as gramíneas tropicais ganham das temperadas.',

  // El balance forrajero.
  'Superficie de pastoreo (ha)': 'Superfície de pastoreio (ha)',
  'Peso prom. (kg)': 'Peso méd. (kg)',
  'Consumo (% peso)': 'Consumo (% peso)',
  'Forraje (kg MS/ha·año)': 'Forragem (kg MS/ha·ano)',
  'Uso admisible (%)': 'Uso admissível (%)',
  'Ocupación (días)': 'Ocupação (dias)',
  'Rodeos en la secuencia': 'Lotes na sequência',
  'El uso admisible del {pct} % sale de la banda «{banda}» de este predio. La regla de cosechar la mitad vale, dice su propia fuente, sólo para pastizal húmedo y de anuales.':
    'O uso admissível de {pct} % sai da faixa «{banda}» desta propriedade. A regra de colher a metade vale, diz a sua própria fonte, só para campo úmido e de anuais.',
  'Cargá el *clima* para que el descanso, el uso admisible y el tipo de pastura salgan de este punto. Mientras, editalos a mano.':
    'Carregue o *clima* para que o descanso, o uso admissível e o tipo de pastagem saiam deste ponto. Enquanto isso, edite-os à mão.',
  'Balance forrajero': 'Balanço forrageiro',
  'Carga instantánea': 'Lotação instantânea',
  'Cada una': 'Cada uma',

  // El año de la pastura.
  'El año de esta pastura': 'O ano desta pastagem',
  'descanso': 'descanso',
  'tope {dias} d': 'limite {dias} d',
  '*Lo que nadie espera: el tope de días en la parcela es más corto cuando el pasto crece más rápido.* En plena temporada de crecimiento la planta vuelve a tener hoja a los cuatro días, y si el rodeo todavía está ahí se la come por segunda vez antes de que haya rearmado nada. Eso —comerla corta y comerle el rebrote— es lo único que la fuente llama forma segura de matar una pastura.':
    '*O que ninguém espera: o limite de dias no piquete é mais curto quando o capim cresce mais rápido.* Em plena estação de crescimento a planta volta a ter folha em quatro dias, e se o lote ainda está ali ela é comida uma segunda vez antes de ter refeito nada. Isso —comê-la rente e comer a sua rebrota— é a única coisa que a fonte chama de maneira segura de matar uma pastagem.',
  'Las parcelas se dimensionan con el descanso más largo del año ({dias} días), que es la temporada más lenta. Las temporadas en amarillo son las que pasan los 22 °C.':
    'Os piquetes são dimensionados com o descanso mais longo do ano ({dias} dias), que é a estação mais lenta. As estações em amarelo são as que passam dos 22 °C.',

  // El menú de manejos.
  'El menú: todos cumplen, cuestan distinto': 'O menu: todos cumprem, custam diferente',
  'No hay una opción correcta: todas dan el mismo descanso. Lo que cambia es cuánto alambre, cuántos puntos de agua y cuántas veces al año hay que ir a abrir un portón. Arriba del menú no hay nada: pasar el tope de rebrote no es una opción más agresiva, es daño.':
    'Não há uma opção correta: todas dão o mesmo descanso. O que muda é quanta cerca, quantos pontos de água e quantas vezes por ano há que ir abrir uma porteira. Acima do menu não há nada: passar o limite de rebrota não é uma opção mais agressiva, é dano.',
  'No hace falta hacerlo todo de una': 'Não é preciso fazer tudo de uma vez',
  '*{parcelas} parcelas* · descanso de {dias} días · {alambre} m de alambre':
    '*{parcelas} piquetes* · descanso de {dias} dias · {alambre} m de cerca',
  'todos los días': 'todos os dias',
  'cada pocos días': 'a cada poucos dias',
  'una vez por semana': 'uma vez por semana',
  '{dias} día · {parcelas} parcelas': '{dias} dia · {parcelas} piquetes',
  '{dias} días · {parcelas} parcelas': '{dias} dias · {parcelas} piquetes',

  // El fusible del año seco.
  'El fusible del año seco': 'O fusível do ano seco',
  'En la temporada de crecimiento rápido la rotación sólo necesita *{enUso} de las {total} parcelas* para cubrir un descanso de {dias} días. Las otras {sobrantes} —{ha} ha, un {pct} %— no sobran: *ésas son el heno*, y vuelven a la rotación cuando el crecimiento cae. Es el mismo potrero cumpliendo dos funciones según la época.':
    'Na estação de crescimento rápido a rotação só precisa de *{enUso} dos {total} piquetes* para cobrir um descanso de {dias} dias. Os outros {sobrantes} —{ha} ha, {pct} %— não sobram: *esses são o feno*, e voltam à rotação quando o crescimento cai. É o mesmo pasto cumprindo duas funções conforme a época.',
  'Con este manejo no sobra ninguna parcela ni en la temporada más rápida: no hay de dónde sacar heno ni con qué amortiguar un año seco. Es señal de carga ajustada.':
    'Com este manejo não sobra nenhum piquete nem na estação mais rápida: não há de onde tirar feno nem com que amortecer um ano seco. É sinal de lotação apertada.',
  'La otra mitad del fusible no es superficie, es carga, y tiene números: el uso conservador del forraje —{uso} %— resigna del {resignaDesde} al {resignaHasta} % de la ganancia en años normales y devuelve del {ganaDesde} al {ganaHasta} % más en una sequía severa. Se paga poco todos los años y se cobra mucho el año que importa.':
    'A outra metade do fusível não é superfície, é lotação, e tem números: o uso conservador da forragem —{uso} %— abre mão de {resignaDesde} a {resignaHasta} % do ganho em anos normais e devolve de {ganaDesde} a {ganaHasta} % mais numa seca severa. Paga-se pouco todos os anos e recebe-se muito no ano que importa.',

  // Las alturas, que es lo único que se mide.
  'Con qué se mide de verdad': 'Com o que se mede de verdade',
  'El descanso en días es una estimación; *la altura es una medición*. La fuente lo pone en una frase: movelo según el pasto y no según el calendario. Entrá y salí con estas alturas y el calendario se acomoda solo.':
    'O descanso em dias é uma estimativa; *a altura é uma medição*. A fonte põe isso numa frase: mova conforme o capim e não conforme o calendário. Entre e saia com estas alturas e o calendário se ajusta sozinho.',
  'La altura de salida es el fusible: comerla más abajo no ahorra superficie,':
    'A altura de saída é o fusível: comer mais rente não economiza superfície,',

  // La grilla y el dibujo.
  'Puntos de agua': 'Pontos de água',
  'La grilla más cuadrada no es sólo prolija: gasta menos alambre y se pastorea más pareja. Tanto que *dieciséis parcelas cuadradas pueden salir más baratas que doce en tiras* —un cuadrado tiene menos perímetro que un rectángulo de la misma superficie—. El agua se cuenta con un radio de {radio} m, que es el criterio del pastoreo manejado; los 1,6 km de la pestaña Producción contestan otra pregunta —si la hectárea cuenta para la carga— y por eso no se contradicen. Un bebedero en un cruce de alambres sirve a las cuatro parcelas que se tocan.':
    'A grade mais quadrada não é só caprichada: gasta menos cerca e se pastoreia mais uniforme. Tanto que *dezesseis piquetes quadrados podem sair mais baratos que doze em faixas* —um quadrado tem menos perímetro que um retângulo da mesma superfície—. A água se conta com um raio de {radio} m, que é o critério do pastoreio manejado; os 1,6 km da aba Produção respondem outra pergunta —se o hectare conta para a lotação— e por isso não se contradizem. Um bebedouro num cruzamento de cercas serve aos quatro piquetes que se tocam.',
  'Área a subdividir': 'Área a subdividir',
  'Redibujar parcelas': 'Redesenhar piquetes',
  'Dibujar parcelas en el mapa': 'Desenhar piquetes no mapa',
  'Divide el predio en {parcelas} parcelas de superficie parecida.':
    'Divide a propriedade em {parcelas} piquetes de superfície parecida.',
  'Divide la parcela elegida en {parcelas} parcelas de superficie parecida.':
    'Divide o piquete escolhido em {parcelas} piquetes de superfície parecida.',
  '*Y acá hay algo que el dibujo no puede hacer todavía:* lo que conviene igualar no es la superficie sino la comida —la parcela de bajo dulce tiene que llevar menos hectáreas que la de loma arenosa para dar lo mismo—. Para repartir así hace falta producción de forraje por ambiente, que es el número que a acequia le falta. El esquema es orientativo: corregí a ojo con lo que sabés de tu campo.':
    '*E aqui há algo que o desenho ainda não pode fazer:* o que convém igualar não é a superfície e sim a comida —o piquete de baixada fértil tem que levar menos hectares que o de coxilha arenosa para dar o mesmo—. Para repartir assim é preciso produção de forragem por ambiente, que é o número que acequia não tem. O esquema é orientativo: corrija a olho com o que você sabe do seu campo.',
  'Error al trazar los caminos.': 'Erro ao traçar os caminhos.',
  'Trazando caminos…': 'Traçando caminhos…',
  'Trazar caminos de acceso (por lomas)': 'Traçar caminhos de acesso (pelas coxilhas)',

  // Las fuentes del panel.
  'Parcelas, descanso, tope de rebrote y alturas:': 'Piquetes, descanso, limite de rebrota e alturas:',
  'El tope de {dias} días, la forma y el alambre:': 'O limite de {dias} dias, a forma e a cerca:',
  'El rodeo arma querencia a los tres días y la repite en las vueltas siguientes; la parcela larga se come por el frente; el cuadrado gasta menos alambre.':
    'O lote cria apego ao lugar em três dias e o repete nas voltas seguintes; o piquete comprido é comido pela frente; o quadrado gasta menos cerca.',
  'El trazado y la distancia al agua:': 'O traçado e a distância até a água:',
  'El agua a menos de 800 pies y las parcelas lo más cuadradas posible, entre otros doce principios.':
    'A água a menos de 800 pés e os piquetes o mais quadrados possível, entre outros doze princípios.',
  'Que la carga importa más que la rotación, y el fusible del año seco:':
    'Que a lotação importa mais que a rotação, e o fusível do ano seco:',
  'Qué pastura sugiere el clima:': 'Que pastagem o clima sugere:',
  'Un mes favorece a las gramíneas tropicales cuando su media llega a 22 °C y llueven 25 mm o más. El rango de validez —y que la temperatura de cruce se mueve con el CO2 de la atmósfera— sale de':
    'Um mês favorece as gramíneas tropicais quando a sua média chega a 22 °C e chovem 25 mm ou mais. O intervalo de validade —e que a temperatura de cruzamento se move com o CO2 da atmosfera— sai de',
  'Lo que falta y conviene saber:': 'O que falta e convém saber:',
  'la producción de forraje por hectárea es una escalera por lluvia sin fuente, y multiplica el balance de arriba. Está marcada como sugerencia editable por eso. El tope de ocupación interpolado entre los cuatro y los diez días es un puente de acequia entre dos párrafos de A3529: lo publicado son los extremos.':
    'a produção de forragem por hectare é uma escada por chuva sem fonte, e multiplica o balanço de cima. Está marcada como sugestão editável por isso. O limite de ocupação interpolado entre os quatro e os dez dias é uma ponte de acequia entre dois parágrafos do A3529: o publicado são os extremos.',

  // ─── 2d-7 · La reserva de agua del predio ────────────────────────────────
  //
  // Las nueve clases de fuente, el veredicto de autonomía en sus cuatro
  // formas, el vaciado día por día y el balance por trimestre. La palabra que
  // más se repite es «caudal», que en Brasil se publica como **vazão**, y la
  // represa es **barragem**: el tajamar no tiene palabra brasileña exacta y
  // queda como **açude**, que es lo que allá se llama a un vaso chico de
  // tierra.
  'Represa': 'Barragem',
  'Espejo al aire: evapora e infiltra todos los días, llueva o no. El volumen y el espejo salen del vaso que calcula la pestaña Represas.':
    'Espelho ao ar livre: evapora e infiltra todos os dias, chova ou não. O volume e o espelho saem do vaso que a aba Barragens calcula.',
  'Tajamar': 'Açude',
  'Igual que una represa pero más somero, así que la relación espejo/volumen es peor y pierde proporcionalmente más.':
    'Igual a uma barragem mas mais raso, então a relação espelho/volume é pior e perde proporcionalmente mais.',
  'Aguada / bebedero': 'Aguada / bebedouro',
  'Volumen chico y al aire. Casi nunca es reserva: es el punto de entrega. Si se cuenta como reserva, la autonomía sale optimista.':
    'Volume pequeno e ao ar livre. Quase nunca é reserva: é o ponto de entrega. Se for contado como reserva, a autonomia sai otimista.',
  'Cisterna tapada': 'Cisterna tampada',
  'Ecocisterna': 'Ecocisterna',
  'Tanque': 'Tanque',
  'Tapada: no evapora. Por eso el mismo metro cúbico rinde más días acá que en una represa.':
    'Tampada: não evapora. Por isso o mesmo metro cúbico rende mais dias aqui que numa barragem.',
  // 'Ecocisterna' y 'Tanque' se escriben igual en portugués: están
  // declarados como iguales a propósito en el guardia.
  'Se cuenta como cerrada: la cubierta vegetal o el sustrato cortan la evaporación libre. Lo que acequia no sabe es cuánta agua retiene el propio sustrato y no devuelve.':
    'Conta-se como fechada: a cobertura vegetal ou o substrato cortam a evaporação livre. O que acequia não sabe é quanta água o próprio substrato retém e não devolve.',
  'Cerrado. El volumen útil es el que queda sobre la salida, no el del tanque.':
    'Fechado. O volume útil é o que fica acima da saída, não o do tanque.',
  'Naciente': 'Nascente',
  'Caudal, no volumen. Sólo cuenta en la crisis si se midió en la época seca.':
    'Vazão, não volume. Só conta na crise se foi medida na época seca.',
  'Vertiente': 'Mina de água',
  'Caudal, no volumen. Es la fuente que más se sobreestima: la medición de primavera no vale para febrero.':
    'Vazão, não volume. É a fonte que mais se sobrestima: a medição de primavera não vale para fevereiro.',
  'Pozo': 'Poço',
  'Caudal, no volumen. Acá se toma el caudal declarado; acequia no sabe si el acuífero lo sostiene bombeando todos los días.':
    'Vazão, não volume. Aqui se toma a vazão declarada; acequia não sabe se o aquífero a sustenta bombeando todos os dias.',
  'Almacenaje al aire': 'Armazenamento ao ar livre',
  'Almacenaje cerrado': 'Armazenamento fechado',
  'Caudal': 'Vazão',

  // El veredicto de autonomía, en sus cuatro formas. Están escritas enteras
  // las cuatro porque la que decide es la comparación contra la racha seca:
  // una sola oración con dos pedazos opcionales anidados no se puede
  // traducir.
  '¿Alcanza el agua?': 'A água é suficiente?',
  'racha de {dias} días': 'estiagem de {dias} dias',
  'La reserva aguanta los *{racha} días* de racha seca y bastante más.':
    'A reserva aguenta os *{racha} dias* de estiagem e bastante mais.',
  'La reserva aguanta los *{racha} días* de racha seca y da para *{dias} días*.':
    'A reserva aguenta os *{racha} dias* de estiagem e dá para *{dias} dias*.',
  'La reserva aguanta *1 día* y la racha seca de este predio es de *{racha}*.':
    'A reserva aguenta *1 dia* e a estiagem desta propriedade é de *{racha}*.',
  'La reserva aguanta *{dias} días* y la racha seca de este predio es de *{racha}*.':
    'A reserva aguenta *{dias} dias* e a estiagem desta propriedade é de *{racha}*.',
  'Faltan {dias} días de reserva. Eso se cubre con más volumen, con menos espejo por metro cúbico —un vaso más hondo pierde menos— o bajando la demanda del período seco.':
    'Faltam {dias} dias de reserva. Isso se cobre com mais volume, com menos espelho por metro cúbico —um vaso mais fundo perde menos— ou baixando a demanda do período seco.',
  'Al terminar la racha quedarían *{m3} m³* útiles.':
    'Ao terminar a estiagem sobrariam *{m3} m³* úteis.',

  // Las tres columnas del encabezado: lo que se consume, lo que se pierde y
  // lo que entra firme.
  'Se consume': 'Consome-se',
  'm³ el día pico': 'm³ no dia de pico',
  'Se pierde': 'Perde-se',
  'm³ el primer día': 'm³ no primeiro dia',
  'Entra firme': 'Entrada firme',
  'm³ por día': 'm³ por dia',
  'El espejo pierde más de lo que consume todo el predio. Acá la autonomía no se arregla gastando menos: se arregla tapando la reserva o haciéndola más honda.':
    'O espelho perde mais do que consome toda a propriedade. Aqui a autonomia não se resolve gastando menos: resolve-se tampando a reserva ou fazendo-a mais funda.',

  // Por qué la cuenta no es una división. Es la oración que justifica todo
  // el panel.
  'La autonomía no es el volumen dividido por el consumo.':
    'A autonomia não é o volume dividido pelo consumo.',
  'Dividir los *{util} m³* útiles por los *{demanda} m³* que se consumen por día daría *{ingenua} días*, y es optimista: deja afuera la evaporación del espejo y la infiltración del vaso, que son superficie por lámina y no dependen de cuánta agua haya debajo.':
    'Dividir os *{util} m³* úteis pelos *{demanda} m³* que se consomem por dia daria *{ingenua} dias*, e é otimista: deixa de fora a evaporação do espelho e a infiltração do vaso, que são superfície por lâmina e não dependem de quanta água haja embaixo.',
  'Con *{espejo} m²* de espejo al aire y la ETP de {mes}, el primer día se van *{perdida} m³* sin que nadie abra una canilla.':
    'Com *{espejo} m²* de espelho ao ar livre e a ETP de {mes}, no primeiro dia vão-se *{perdida} m³* sem que ninguém abra uma torneira.',
  'Con *{espejo} m²* de espejo al aire, el primer día se van *{perdida} m³* sin que nadie abra una canilla.':
    'Com *{espejo} m²* de espelho ao ar livre, no primeiro dia vão-se *{perdida} m³* sem que ninguém abra uma torneira.',
  'La pérdida baja a medida que el espejo se encoge, y por eso la cuenta va día por día.':
    'A perda baixa à medida que o espelho encolhe, e por isso a conta vai dia por dia.',

  // El orden de uso: la misma agua rinde distinto según qué se gaste primero.
  'Gastar primero la reserva al aire da 1 día más, con la misma agua.':
    'Gastar primeiro a reserva ao ar livre dá 1 dia mais, com a mesma água.',
  'Gastar primero la reserva al aire da {dias} días más, con la misma agua.':
    'Gastar primeiro a reserva ao ar livre dá {dias} dias mais, com a mesma água.',
  'El litro que queda en una represa abierta se evapora en parte; el que queda en una cisterna, no. Así que el orden de uso cambia el resultado sin cambiar el agua: gastando primero el espejo aguanta *{abierto}* días y guardándolo para el final, *{cerrado}*. La cuenta de arriba usa el orden que rinde más, así que supone que el manejo se hace así.':
    'O litro que fica numa barragem aberta evapora em parte; o que fica numa cisterna, não. Então a ordem de uso muda o resultado sem mudar a água: gastando primeiro o espelho aguenta *{abierto}* dias e guardando-o para o final, *{cerrado}*. A conta de cima usa a ordem que rende mais, então supõe que o manejo se faz assim.',

  // La tabla del vaciado, día por día. 'Evap.', 'Infiltr.' y 'Consumo' se
  // escriben igual en portugués y están declarados en el guardia.
  'Ocultar el vaciado día por día': 'Ocultar o rebaixamento dia por dia',
  'Ver el vaciado día por día': 'Ver o rebaixamento dia por dia',
  'Día': 'Dia',
  'Queda': 'Resta',
  'Evap.': 'Evap.',
  'Infiltr.': 'Infiltr.',
  'Consumo': 'Consumo',

  // Los tres vacíos del panel: sin fuentes, sin demanda y sin racha medida.
  'Cargá abajo las fuentes de agua del predio —las represas que ya diseñaste, las cisternas, y las nacientes o pozos con su caudal— y acá aparece cuántos días aguantan la racha seca de este lugar.':
    'Carregue abaixo as fontes de água da propriedade —as barragens que você já dimensionou, as cisternas, e as nascentes ou poços com sua vazão— e aqui aparece quantos dias aguentam a estiagem deste lugar.',
  'No hay demanda declarada ni pérdidas, así que la autonomía no es un número grande: es una pregunta sin plantear. Cargá los consumos en Captación.':
    'Não há demanda declarada nem perdas, então a autonomia não é um número grande: é uma pergunta não formulada. Carregue os consumos em Captação.',
  'Falta la racha seca medida. Traé los extremos climáticos desde Clima.':
    'Falta a estiagem medida. Traga os extremos climáticos desde Clima.',
  '¿Contra qué racha seca se compara?': 'Contra qual estiagem se compara?',

  // La demanda, que no se escribe acá: viene de Captación, de Producción y
  // del riego.
  'Lo que el predio consume': 'O que a propriedade consome',
  '{total} L/día · pico {pico}': '{total} L/dia · pico {pico}',
  'Todavía no hay ningún consumo declarado. Sale solo de tres lados: los consumos de *{captacion}*, el rodeo de *{produccion}* y la lámina de *{riego}*. Lo que cargues allá aparece acá sin volver a escribirlo.':
    'Ainda não há nenhum consumo declarado. Sai sozinho de três lados: os consumos de *{captacion}*, o rebanho de *{produccion}* e a lâmina de *{riego}*. O que você carregar lá aparece aqui sem escrevê-lo de novo.',
  '{litros} L/día': '{litros} L/dia',
  'pico {litros} L/día en {mes}': 'pico {litros} L/dia em {mes}',
  'pico {litros} L/día': 'pico {litros} L/dia',
  'La red de servicios.': 'A rede de serviços.',
  'El caudal de una traza es un caudal de diseño del caño y no un consumo: no se suma a lo de arriba.':
    'A vazão de um traçado é uma vazão de projeto do encanamento e não um consumo: não se soma ao de cima.',

  // Las represas dimensionadas que todavía no entraron al inventario.
  'Hay 1 represa dimensionada que todavía no está en el inventario de abajo.':
    'Há 1 barragem dimensionada que ainda não está no inventário de baixo.',
  'Hay {cuantas} represas dimensionadas que todavía no están en el inventario de abajo.':
    'Há {cuantas} barragens dimensionadas que ainda não estão no inventário de baixo.',
  'Traer {cuales}': 'Trazer {cuales}',
  'Entra el volumen y el espejo que calculó Represas. El *volumen muerto* hay que ponerlo a mano: es la lámina que no se puede usar y sale de la misma pestaña.':
    'Entra o volume e o espelho que a aba Barragens calculou. O *volume morto* tem que ser colocado à mão: é a lâmina que não se pode usar e sai da mesma aba.',

  // El inventario de fuentes. '{caudal} L/min' es sólo la unidad y la marca:
  // se escribe igual y está declarado.
  'Las fuentes del predio': 'As fontes da propriedade',
  'Al aire': 'Ao ar livre',
  'm³ útiles · {espejo} m² de espejo': 'm³ úteis · {espejo} m² de espelho',
  'Tapado': 'Tampado',
  'm³ útiles · no evapora': 'm³ úteis · não evapora',
  'sin medir en la seca': 'sem medir na seca',
  '{caudal} L/min': '{caudal} L/min',
  '{m3} m³ útiles · {espejo} m² de espejo':
    '{m3} m³ úteis · {espejo} m² de espelho',
  '{m3} m³ útiles': '{m3} m³ úteis',
  'Volumen muerto': 'Volume morto',
  'Este caudal se midió *en la época seca*. Sin esto no entra en la cuenta de autonomía: lo que da en primavera no dice nada de febrero.':
    'Esta vazão foi medida *na época seca*. Sem isso não entra na conta de autonomia: o que dá na primavera não diz nada de fevereiro.',
  'Agregar': 'Adicionar',

  // El balance por trimestre. 'Trimestre' se escribe igual.
  'Ingresos y egresos, por trimestre': 'Entradas e saídas, por trimestre',
  'Trimestre': 'Trimestre',
  'Lluvia': 'Chuva',
  'Caudal firme': 'Vazão firme',
  'Egreso': 'Saída',
  'Todo en m³. Un trimestre negativo no es un problema por sí mismo: es lo que la reserva tiene que cubrir, y es exactamente para eso que existe. El problema aparece cuando la suma del año no cierra, o cuando el déficit de un trimestre supera lo guardado.':
    'Tudo em m³. Um trimestre negativo não é um problema em si: é o que a reserva tem que cobrir, e é exatamente para isso que existe. O problema aparece quando a soma do ano não fecha, ou quando o déficit de um trimestre supera o guardado.',
  'Hay trimestres cuyo saldo positivo supera todo lo que el predio puede guardar ({util} m³). Un caudal que pasa no es agua almacenada: lo que no entra en la reserva sigue de largo, así que ese sobrante no se acumula para el trimestre siguiente. Para aprovecharlo hay que agrandar el almacenaje o usarlo cuando pasa.':
    'Há trimestres cujo saldo positivo supera tudo o que a propriedade pode guardar ({util} m³). Uma vazão que passa não é água armazenada: o que não entra na reserva segue adiante, então esse excedente não se acumula para o trimestre seguinte. Para aproveitá-lo é preciso ampliar o armazenamento ou usá-lo quando passa.',
  'La columna de caudal cuenta sólo lo medido en la seca. Declarado hay {declarado} m³/día y firme {firme}.':
    'A coluna de vazão conta só o medido na seca. Declarado há {declarado} m³/dia e firme {firme}.',

  // Lo que hay que saber antes de creerle al número.
  'Lo que hay que saber antes de creerle': 'O que é preciso saber antes de acreditar',
  'Traer el clima': 'Trazer o clima',
  'Este panel no calcula nada nuevo.': 'Este painel não calcula nada novo.',
  'La autonomía no es volumen sobre consumo.':
    'A autonomia não é volume sobre consumo.',
  'La evaporación y la infiltración son superficie por lámina: no les importa cuánta agua haya abajo. En una represa somera de verano pueden superar la demanda de todo el predio, y una cuenta que las ignora da un número grande y equivocado del lado peligroso.':
    'A evaporação e a infiltração são superfície por lâmina: não lhes importa quanta água haja embaixo. Numa barragem rasa de verão podem superar a demanda de toda a propriedade, e uma conta que as ignora dá um número grande e errado do lado perigoso.',
  'El volumen útil no es el volumen.': 'O volume útil não é o volume.',
  'Esa lámina permanente no es reserva: es lo que tiene que seguir habiendo para que la represa no se arruine. La pestaña Represas calcula cuánta pide este clima.':
    'Essa lâmina permanente não é reserva: é o que tem que continuar havendo para que a barragem não se arruíne. A aba Barragens calcula quanta este clima pede.',
  'Una naciente no es firme hasta que se mide en la seca.':
    'Uma nascente não é firme até que se meça na seca.',
  'Es la fuente que más se sobreestima, y el error va del lado caro: se dimensiona la reserva contando con un caudal que en febrero no está. Medirla es barato —un balde de volumen conocido y un reloj— y hay que hacerlo dos veces en la parte seca del año.':
    'É a fonte que mais se sobrestima, e o erro vai do lado caro: dimensiona-se a reserva contando com uma vazão que em fevereiro não está. Medi-la é barato —um balde de volume conhecido e um relógio— e é preciso fazê-lo duas vezes na parte seca do ano.',
  'El período de diseño sale del dato.': 'O período de projeto sai do dado.',
  'La ETP que se usa.': 'A ETP que se usa.',
  'Lo que este panel no sabe.': 'O que este painel não sabe.',
  'No modela la napa que puede alimentar un vaso ni la que puede vaciarlo, no sabe la calidad del agua —dos represas con el mismo volumen pueden no servir para lo mismo—, no considera la pérdida en la conducción entre la fuente y el punto de uso, y toma el espejo proporcional al llenado, que es la misma aproximación de la simulación anual de la represa.':
    'Não modela o lençol que pode alimentar um vaso nem o que pode esvaziá-lo, não sabe a qualidade da água —duas barragens com o mesmo volume podem não servir para o mesmo—, não considera a perda na condução entre a fonte e o ponto de uso, e toma o espelho proporcional ao enchimento, que é a mesma aproximação da simulação anual da barragem.',
  'Los consumos por categoría y la captación por superficie se delegan a *captacion.ts*, con sus propias fuentes publicadas.':
    'Os consumos por categoria e a captação por superfície são delegados a *captacion.ts*, com suas próprias fontes publicadas.',
  'Las fuentes cargadas acá se guardan con el proyecto. La autonomía se recalcula al abrirlo, porque depende del clima y de la captación: guardar el número sería guardar una conclusión vieja.':
    'As fontes carregadas aqui são salvas com o projeto. A autonomia é recalculada ao abri-lo, porque depende do clima e da captação: salvar o número seria salvar uma conclusão velha.',

  // ─── 2d-9 · El rodeo y la producción ─────────────────────────────────────
  //
  // El balance del cultivo, la receptividad del campo y la etapa que decide
  // cuántos módulos de manejo pide el predio. El rodeo es **rebanho**, el
  // potrero **piquete**, el alambre **cerca**, la carga **lotação** y el
  // pastizal natural **campo nativo**. «EV» se queda como está: es la unidad
  // de Cocimano, Lange y Menvielle, y cambiarla por la «UA» brasileña sería
  // cambiar el número sin cambiar la cuenta.
  'Necesitás cargar los datos climáticos para el módulo de producción.':
    'É preciso carregar os dados climáticos para o módulo de produção.',
  'Producción agropecuaria': 'Produção agropecuária',
  'Balance hídrico': 'Balanço hídrico',
  'Ganadería': 'Pecuária',
  // 'Área:', 'Déficit anual', 'ETc', 'Vol. m³', 'Equivalente', 'Aguadas',
  // 'Módulos', '{clase} {pct} %' y '{n} aguadas' se escriben igual en
  // portugués: están declarados como iguales a propósito en el guardia.
  'Área:': 'Área:',
  'Déficit anual': 'Déficit anual',
  '{meses} meses con déficit': '{meses} meses com déficit',
  'Reservorio necesario': 'Reservatório necessário',
  'Lluvia vs ETc mensual': 'Chuva vs ETc mensal',
  '{mes}: Lluvia {lluvia} mm · ETc {etc} mm':
    '{mes}: Chuva {lluvia} mm · ETc {etc} mm',
  'ETc': 'ETc',
  'Vol. m³': 'Vol. m³',

  // Los cuatro chips de la ganadería.
  'Prod. forrajera': 'Prod. forrageira',
  'kg MS/ha·año — piso de la banda medida, techo {techo}':
    'kg MS/ha·ano — piso da faixa medida, teto {techo}',
  'kg MS/ha·año — escalera por lluvia, sin fuente':
    'kg MS/ha·ano — escada por chuva, sem fonte',
  'Aguanta el pasto': 'O pasto aguenta',
  '{min}–{max} según la calidad del forraje':
    '{min}–{max} conforme a qualidade da forragem',
  'Rodeo del predio': 'Rebanho da propriedade',
  'Agua necesaria': 'Água necessária',
  'en {mes}, el mes de más calor · {litros} L por cabeza':
    'em {mes}, o mês mais quente · {litros} L por cabeça',
  '{litros} L por cabeza en promedio': '{litros} L por cabeça em média',

  // El requerimiento del animal, que es lo único bien medido de toda la
  // cadena: lo que no se sabe es cuánta energía tiene el pasto de este campo.
  'Un equivalente vaca pide *{mcal} Mcal* de energía por día (vaca de 400 kg criando un ternero hasta el destete; Cocimano, Lange y Menvielle, 1975). Con un pastizal natural de {calidad} Mcal/kg eso son *{kilos} kg de materia seca por día*. De lo que crece se le asigna al animal el *{uso} %*, que es el uso admisible publicado para un {banda} de {lluvia} mm de lluvia: el resto queda en pie para que la planta rebrote. Si tu pasto es mejor o más grosero, el campo aguanta entre {min} y {max} EV: por eso el número de arriba es una referencia y no un permiso.':
    'Um equivalente vaca pede *{mcal} Mcal* de energia por dia (vaca de 400 kg criando um bezerro até o desmame; Cocimano, Lange e Menvielle, 1975). Com um campo nativo de {calidad} Mcal/kg isso são *{kilos} kg de matéria seca por dia*. Do que cresce atribui-se ao animal *{uso} %*, que é o uso admissível publicado para um {banda} de {lluvia} mm de chuva: o resto fica em pé para que a planta rebrote. Se o seu pasto é melhor ou mais grosseiro, o campo aguenta entre {min} e {max} EV: por isso o número de cima é uma referência e não uma permissão.',

  // De dónde salió el kilo de forraje, y el contraste del Miami Model, que es
  // un test de una sola dirección: puede desmentir, no confirmar.
  'De dónde sale este número: cortes de pasto medidos.':
    'De onde sai este número: cortes de pasto medidos.',
  'De dónde sale este número: de una escalera sin fuente.':
    'De onde sai este número: de uma escada sem fonte.',
  'Fuente: {fuente}.': 'Fonte: {fuente}.',
  'El clima desmiente esta cifra.': 'O clima desmente esta cifra.',
  'Esta cifra queda arriba de lo que el clima explica.':
    'Esta cifra fica acima do que o clima explica.',
  'Contraste con el clima:': 'Contraste com o clima:',
  'Miami Model (Lieth, 1975) sobre {lluvia} mm y {temp} °C de medias anuales. Es NPP total del ecosistema, no forraje: en un bosque la capa herbácea medida es del 0,4 % al 10 % de ese número.':
    'Miami Model (Lieth, 1975) sobre {lluvia} mm e {temp} °C de médias anuais. É NPP total do ecossistema, não forragem: numa floresta a camada herbácea medida é de 0,4 % a 10 % desse número.',

  // El rodeo, que es uno solo para toda la app.
  'El rodeo del predio': 'O rebanho da propriedade',
  'Llevarlo a las {cabezas} cabezas que aguanta el pasto':
    'Levá-lo às {cabezas} cabeças que o pasto aguenta',
  'El rodeo declarado pide {ev} EV más que la receptividad estimada. O el campo produce más forraje del que estima el modelo, o hace falta suplementar.':
    'O rebanho declarado pede {ev} EV mais do que a receptividade estimada. Ou o campo produz mais forragem do que o modelo estima, ou é preciso suplementar.',
  'Este rodeo también dimensiona el agua de la represa: {m3} m³ en el mes de más calor entre bebida y riego. Una cabeza promedio de este rodeo pesa {ev} EV.':
    'Este rebanho também dimensiona a água da barragem: {m3} m³ no mês mais quente entre bebida e irrigação. Uma cabeça média deste rebanho pesa {ev} EV.',

  // Los potreros de Voisin.
  'Potreros Voisin': 'Piquetes Voisin',
  'Pastoreo rotativo Voisin': 'Pastoreio rotativo Voisin',
  'Con {potreros} potreros de ~{ha} ha, el ganado rota cada {ocupacion} días y el pasto descansa ~{descanso} días entre pastoreos.':
    'Com {potreros} piquetes de ~{ha} ha, o gado roda a cada {ocupacion} dias e o pasto descansa ~{descanso} dias entre pastoreios.',
  'Basado en producción forrajera natural estimada por precipitación anual ({lluvia} mm). No reemplaza análisis de suelo ni asesoramiento.':
    'Baseado em produção de forragem natural estimada pela precipitação anual ({lluvia} mm). Não substitui análise de solo nem assessoria.',

  // El puntero al balance de agua, que es la pregunta que ninguna de estas
  // pestañas puede contestar sola.
  '¿Alcanza el agua para todo esto?': 'A água é suficiente para tudo isso?',
  'Lo que este rodeo toma por día ya viaja solo a *{destino}*, junto con el riego, los consumos de Captación y las represas dimensionadas. Ahí se compara contra la racha seca de este predio, que es la única pregunta que ninguna de estas pestañas puede contestar sola.':
    'O que este rebanho toma por dia já viaja sozinho para *{destino}*, junto com a irrigação, os consumos de Captação e as barragens dimensionadas. Lá se compara contra a estiagem desta propriedade, que é a única pergunta que nenhuma destas abas pode responder sozinha.',
  'Agua · Balance de agua': 'Água · Balanço de água',

  // La traba: cuál es la restricción que obliga al número de módulos, que es
  // la única que vale la pena discutir.
  'el caudal de la aguada: no alcanza a abrevar todo el rodeo junto en las dos horas que pide la norma':
    'a vazão da aguada: não dá para dar água a todo o rebanho junto nas duas horas que a norma pede',
  'la distancia al agua: una aguada sola no puede servir más superficie sin que el ganado deje de usar lo lejano':
    'a distância até a água: uma aguada sozinha não pode servir mais superfície sem que o gado deixe de usar o que está longe',
  'el tope de cabezas por rodeo que declaraste':
    'o limite de cabeças por rebanho que você declarou',
  'ninguna, con los datos cargados': 'nenhuma, com os dados carregados',

  // La superficie efectiva: las hectáreas del plano no son hectáreas de
  // pastoreo, y los dos ajustes no se multiplican.
  'La superficie que el ganado usa': 'A superfície que o gado usa',
  'Del plano': 'Do plano',
  'De pastoreo': 'De pastoreio',
  'Equivalente': 'Equivalente',
  'Sale del plano un {pct} % que no es tierra de pastoreo: {cuales}. El suelo desnudo no se descuenta: sigue siendo campo, lo que pasa es que produce poco.':
    'Sai do plano {pct} % que não é terra de pastoreio: {cuales}. O solo nu não se desconta: continua sendo campo, o que acontece é que produz pouco.',
  '{clase} {pct} %': '{clase} {pct} %',
  'De lo que queda, el ganado usa el equivalente a un *{factor} %*: las hectáreas siguen ahí y siguen produciendo pasto, pero el animal no las camina todas igual. Lo que más pesa es *{manda}* (pendiente {pendiente} %, agua {agua} %), y de los dos se toma el peor y *no el producto*: las dos reducciones describen al mismo animal que no camina, así que multiplicarlas lo descontaría dos veces. Son {perdido} % menos de carga que calcular sobre el plano.':
    'Do que resta, o gado usa o equivalente a *{factor} %*: os hectares continuam ali e continuam produzindo pasto, mas o animal não os caminha todos igual. O que mais pesa é *{manda}* (declive {pendiente} %, água {agua} %), e dos dois se toma o pior e *não o produto*: as duas reduções descrevem o mesmo animal que não caminha, então multiplicá-las o descontaria duas vezes. São {perdido} % menos de lotação do que calcular sobre o plano.',
  'De lo que queda, el ganado usa el equivalente a un *{factor} %*: las hectáreas siguen ahí y siguen produciendo pasto, pero el animal no las camina todas igual. Lo que más pesa es *{manda}*, y de los dos se toma el peor y *no el producto*: las dos reducciones describen al mismo animal que no camina, así que multiplicarlas lo descontaría dos veces. Son {perdido} % menos de carga que calcular sobre el plano.':
    'Do que resta, o gado usa o equivalente a *{factor} %*: os hectares continuam ali e continuam produzindo pasto, mas o animal não os caminha todos igual. O que mais pesa é *{manda}*, e dos dois se toma o pior e *não o produto*: as duas reduções descrevem o mesmo animal que não caminha, então multiplicá-las o descontaria duas vezes. São {perdido} % menos de lotação do que calcular sobre o plano.',
  'la pendiente': 'o declive',
  'la distancia al agua': 'a distância até a água',

  // Lo que el productor declara y la app no puede saber.
  'Aguadas': 'Aguadas',
  'El agua cae': 'A água cai',
  'Tope de cabezas por rodeo (opcional)':
    'Limite de cabeças por rebanho (opcional)',

  // Los módulos de manejo.
  'Módulos': 'Módulos',
  'Cada uno': 'Cada um',
  'Camina hasta': 'Caminha até',
  'Es *el número más chico que cumple*, no el que queda lindo: cada subdivisión es alambre, portón y recorrido. Lo que obliga a ese número es *{traba}*.':
    'É *o número mais baixo que cumpre*, não o que fica bonito: cada subdivisão é cerca, porteira e percurso. O que obriga a esse número é *{traba}*.',
  'Por caudal pide {agua}, por distancia {distancia} y por tamaño de rodeo {rodeo}.':
    'Por vazão pede {agua}, por distância {distancia} e por tamanho de rebanho {rodeo}.',
  'Por caudal pide {agua} y por distancia {distancia}.':
    'Por vazão pede {agua} e por distância {distancia}.',
  'Una aguada de {caudal} L/min abreva *{cabezas} cabezas* de {litros} L por día, porque el ganado va dos veces y cada tanda tiene que entrar en dos horas. El tamaño del rodeo lo pone el agua, no el pasto.':
    'Uma aguada de {caudal} L/min dá água a *{cabezas} cabeças* de {litros} L por dia, porque o gado vai duas vezes e cada turma tem que entrar em duas horas. O tamanho do rebanho é posto pela água, não pelo pasto.',
  'Con el agua {donde} del potrero, un módulo de hasta *{ha} ha* no obliga a nadie a caminar más de 1,6 km, que es donde la tabla empieza a descontar.':
    'Com a água {donde} do piquete, um módulo de até *{ha} ha* não obriga ninguém a caminhar mais de 1,6 km, que é onde a tabela começa a descontar.',
  'al medio': 'no meio',
  'en un lado': 'num lado',
  'en una punta': 'numa ponta',
  'Al medio serían {ha} ha: mover el bebedero es más barato que un alambrado.':
    'No meio seriam {ha} ha: mover o bebedouro é mais barato que uma cerca.',
  'Hoy, con {cuantas}, la distancia te saca {pct} % de la carga. Con *{hacen_falta} aguadas* ese descuento desaparece: no es un destino del campo, es una consecuencia de cuánta agua hay.':
    'Hoje, com {cuantas}, a distância tira {pct} % da lotação. Com *{hacen_falta} aguadas* esse desconto desaparece: não é um destino do campo, é uma consequência de quanta água há.',
  'una sola aguada': 'uma só aguada',
  '{n} aguadas': '{n} aguadas',

  // Las tres fuentes del desplegable, con su rango de validez.
  'Uso admisible, pendiente y distancia al agua:':
    'Uso admissível, declive e distância até a água:',
  'Acá el uso es del {pct} % porque el predio cae en la banda «{banda}»; la regla de dejar la mitad en pie, dice esa misma fuente, vale sólo para pastizales húmedos y de anuales.':
    'Aqui o uso é de {pct} % porque a propriedade cai na faixa «{banda}»; a regra de deixar a metade em pé, diz essa mesma fonte, vale só para campos úmidos e de anuais.',
  'Cómo se combinan los dos ajustes:': 'Como se combinam os dois ajustes:',
  'De ahí sale que se toma el peor y no el producto.':
    'Daí sai que se toma o pior e não o produto.',
  'Hasta dónde valen:': 'Até onde valem:',
  'Con collares GPS en seis campos encontraron que el ajuste por pendiente se sostiene —y que donde falla es por conservador— pero que el descuento por distancia *no se sostiene donde el agua es escasa*: con una sola aguada el ganado camina bastante más de la milla. Son guías para una carga inicial, no mediciones de este campo.':
    'Com coleiras GPS em seis campos encontraram que o ajuste por declive se sustenta —e que onde falha é por conservador— mas que o desconto por distância *não se sustenta onde a água é escassa*: com uma só aguada o gado caminha bastante mais do que a milha. São guias para uma lotação inicial, não medições deste campo.',

  // ─── 2d-10 · Los criterios publicados de la represa ──────────────────────
  //
  // La cota de la corona con sus cuatro términos separados, la profundidad de
  // agua permanente que pide el clima y el factor de evaporación del espejo.
  // El vocabulario de obra brasileño: el muro es **barramento**, la corona
  // **crista**, el vertedero **vertedouro**, la revancha **borda livre** —que
  // es el «freeboard» de AH-590—, el asentamiento **recalque**, el terraplén
  // **aterro** y la zanja de anclaje **trincheira de vedação**.
  'Criterios publicados del muro y del vaso':
    'Critérios publicados do barramento e do vaso',
  'A qué cota se construye la corona':
    'Em que cota se constrói a crista',
  'Entre el pelo de agua normal y la corona hay *tres* cosas apiladas, no una. AH-590 define la revancha como la distancia entre el pelo de agua *con el vertedero descargando a su carga de diseño* y la corona *después de todo el asentamiento*. acequia sumaba sólo la revancha.':
    'Entre o nível de água normal e a crista há *três* coisas empilhadas, não uma. O AH-590 define a borda livre como a distância entre o nível de água *com o vertedouro descarregando na sua carga de projeto* e a crista *depois de todo o recalque*. acequia somava só a borda livre.',
  'Cresta del vertedero': 'Crista do vertedouro',
  'nivel normal': 'nível normal',
  '+ carga de la crecida sobre el vertedero':
    '+ carga da cheia sobre o vertedouro',
  '= pelo de agua con la crecida pasando':
    '= nível de água com a cheia passando',
  '+ revancha': '+ borda livre',
  'mínimo {m} m por el largo del vaso': 'mínimo {m} m pelo comprimento do vaso',
  '= corona, ya asentada': '= crista, já recalcada',
  '+ sobrealto por asentamiento ({pct} %)':
    '+ sobrealtura por recalque ({pct} %)',
  '= corona como se construye': '= crista como se constrói',
  'Carga sobre el vertedero (m)': 'Carga sobre o vertedouro (m)',
  'Es cuánto deja subir el agua el vertedero cuando pasa la crecida de diseño: una decisión de obra, no un dato del predio. La pestaña *{cuenca}* calcula el ancho de vertedero que hace falta para esa carga y para el caudal de pico de la cuenca de aporte, así que los dos números van juntos: más carga, vertedero más angosto y muro más alto.':
    'É quanto o vertedouro deixa a água subir quando passa a cheia de projeto: uma decisão de obra, não um dado da propriedade. A aba *{cuenca}* calcula a largura de vertedouro que faz falta para essa carga e para a vazão de pico da bacia de contribuição, então os dois números vão juntos: mais carga, vertedouro mais estreito e barramento mais alto.',
  'Terraplén compactado en capas con rodillo':
    'Aterro compactado em camadas com rolo',
  'Con rodillo y control de humedad el sobrealto baja al {pct} %.':
    'Com rolo e controle de umidade a sobrealtura baixa para {pct} %.',
  'Sin rodillo el sobrealto es del {pct} %, que es lo que el manual asume para casi toda represa de predio: «Most pond dams less than 20 feet high, however, are not rolled fill».':
    'Sem rolo a sobrealtura é de {pct} %, que é o que o manual assume para quase toda barragem de propriedade: «Most pond dams less than 20 feet high, however, are not rolled fill».',

  // La profundidad de agua permanente, que es lo que decide si el agua llega
  // a fin de verano.
  'Cuánta agua permanente pide este clima':
    'Quanta água permanente este clima pede',
  'Pide': 'Pede',
  'Tiene': 'Tem',
  'profundidad máxima': 'profundidade máxima',
  'El vaso llega a los {pide} m que la tabla pide para un clima {clima}. No es la profundidad media: es que haya un sector hondo que no se seque.':
    'O vaso chega aos {pide} m que a tabela pede para um clima {clima}. Não é a profundidade média: é que haja um setor fundo que não seque.',
  'El vaso se queda en {tiene} m y la tabla pide {pide} m de agua permanente para este clima. Un vaso más chato no es sólo menos agua: la lámina que queda se calienta, se evapora más rápido y se termina antes de la punta seca. Subir la cota o profundizar el sector del muro es lo que lo arregla.':
    'O vaso fica em {tiene} m e a tabela pede {pide} m de água permanente para este clima. Um vaso mais raso não é só menos água: a lâmina que resta se aquece, evapora mais rápido e termina antes da ponta seca. Subir a cota ou aprofundar o setor do barramento é o que resolve.',

  // La evaporación del espejo, que no es la ETP: la fila de FAO-56 es distinta
  // para un vaso somero y para un embalse hondo en clima templado.
  'La evaporación del espejo no es la ETP':
    'A evaporação do espelho não é a ETP',
  'Profundidad media': 'Profundidade média',
  'Factor sobre la ETP': 'Fator sobre a ETP',
  'Lámina evaporada al año': 'Lâmina evaporada no ano',
  'Sobre el espejo lleno': 'Sobre o espelho cheio',
  'Es el *{pct} %* de lo embalsado, en un año, si el espejo se mantuviera lleno.':
    'É *{pct} %* do represado, num ano, se o espelho se mantivesse cheio.',
  'Con una fracción así la evaporación deja de ser una corrección y pasa a ser el problema de diseño: el mismo volumen en un vaso más angosto y más hondo pierde bastante menos.':
    'Com uma fração assim a evaporação deixa de ser uma correção e passa a ser o problema de projeto: o mesmo volume num vaso mais estreito e mais fundo perde bastante menos.',
  'La simulación anual lo reparte mes a mes y lo descuenta sobre el espejo que haya en cada momento, no sobre el lleno.':
    'A simulação anual o reparte mês a mês e o desconta sobre o espelho que houver em cada momento, não sobre o cheio.',
  'Sin clima cargado no hay ETP mensual: el factor se informa igual, pero la lámina evaporada sale de la pestaña Clima.':
    'Sem clima carregado não há ETP mensal: o fator é informado de todo modo, mas a lâmina evaporada sai da aba Clima.',

  // El terraplén y la zanja de anclaje.
  'El terraplén que se construye': 'O aterro que se constrói',
  'De proyecto': 'De projeto',
  'Total compactado en obra': 'Total compactado em obra',
  'El sobrealto no es lo mismo que el factor de contracción, que ya estaba: ése dice cuánta tierra en banco hay que mover para dejar un metro cúbico compactado. Éste dice que el muro terminado es más grande que el dibujado, porque la fundación cede. El ejemplo de cómputo del manual cierra así: 7.029 yd³ + 10 % = 7.732 yd³.':
    'A sobrealtura não é o mesmo que o fator de empolamento, que já estava: aquele diz quanta terra em banco é preciso mover para deixar um metro cúbico compactado. Esta diz que o barramento terminado é maior que o desenhado, porque a fundação cede. O exemplo de cômputo do manual fecha assim: 7.029 yd³ + 10 % = 7.732 yd³.',
  'Zanja de anclaje': 'Trincheira de vedação',
  'fondo {fondo} m · boca {boca} m · {talud}:1':
    'fundo {fondo} m · boca {boca} m · {talud}:1',
  '{capas} capas': '{capas} camadas',
  'El fondo no baja de {m} m —8 pies, ancho de hoja de topadora— porque más angosto no se puede compactar, y una zanja sin compactar es un camino para el agua: exactamente lo que vino a cortar. El relleno va en capas de 23 cm, que es lo que una pasada de compactador densifica de verdad.':
    'O fundo não desce de {m} m —8 pés, largura de lâmina de trator— porque mais estreito não se pode compactar, e uma trincheira sem compactar é um caminho para a água: exatamente o que ela veio cortar. O reenchimento vai em camadas de 23 cm, que é o que uma passada de compactador densifica de verdade.',

  // Las fuentes, con el rango de validez y lo que es nuestro.
  'Muro, revancha, asentamiento, zanja y profundidad útil:':
    'Barramento, borda livre, recalque, trincheira e profundidade útil:',
  'Los mínimos de corona salen de «Top width and alignment», los taludes del cuadro 16, la revancha y el asentamiento de «Freeboard» y «Settlement allowance», la zanja de «Cutoffs» y la profundidad de agua de la figura 12.':
    'Os mínimos de crista saem de «Top width and alignment», os taludes do quadro 16, a borda livre e o recalque de «Freeboard» e «Settlement allowance», a trincheira de «Cutoffs» e a profundidade de água da figura 12.',
  'Evaporación del espejo:': 'Evaporação do espelho:',
  'La correspondencia entre las bandas de humedad de la figura 12 y las clases de aridez que calcula acequia es nuestra: los nombres coinciden pero las dos clasificaciones no se definen igual, así que donde hay duda se toma el extremo profundo.':
    'A correspondência entre as faixas de umidade da figura 12 e as classes de aridez que acequia calcula é nossa: os nomes coincidem mas as duas classificações não se definem igual, então onde há dúvida se toma o extremo mais fundo.',

  // Comparar candidatos por cota: la otra mitad de la decisión.
  // Las dos lenguas escriben este titulo igual: declarado en el
  // guardia, porque una entrada ausente no es lo mismo.
  'Comparar candidatos por cota': 'Comparar candidatos por cota',
  'El archivo los ordena por agua sobre tierra movida. Acá se agrega la otra mitad: cuánta de esa agua se evapora en el año, que depende del *espejo* y no del volumen. Para el mismo volumen conviene el vaso concentrado, porque la evaporación se cobra por metro cuadrado y el almacenamiento se paga por metro cúbico.':
    'O arquivo os ordena por água sobre terra movida. Aqui se acrescenta a outra metade: quanta dessa água evapora no ano, que depende do *espelho* e não do volume. Para o mesmo volume convém o vaso concentrado, porque a evaporação se cobra por metro quadrado e o armazenamento se paga por metro cúbico.',
  'Movimiento de suelo (por m³)': 'Movimentação de solo (por m³)',
  'El precio lo pone el usuario: cuánto cuesta mover un metro cúbico depende de la máquina, la distancia y el país, y eso no hay fuente que lo publique. Lo que sí es transferible es el número de al lado, *metros cúbicos de tierra por metro cúbico de agua*, que compara dos emplazamientos sin pasar por la moneda.':
    'Quem põe o preço é o usuário: quanto custa mover um metro cúbico depende da máquina, da distância e do país, e disso não há fonte que publique. O que sim é transferível é o número ao lado, *metros cúbicos de terra por metro cúbico de água*, que compara dois locais sem passar pela moeda.',

  // ─── 2d-11 · La zonificación guiada ──────────────────────────────────────
  //
  // Lo que el relieve, el suelo y la lluvia tienen para decir de cada zona
  // dibujada, y lo que cuesta llegar a ella todos los años. La ladera es
  // **encosta**, la pendiente **declive**, los mojones **marcos** y el retiro
  // ribereño **faixa de recuo**.
  //
  // Las seis frecuencias de Mollison se citan **textuales en inglés**: son una
  // cita, no cáscara, así que la entrada es idéntica a su clave y las comillas
  // son la marca. Ver el encabezado de `ContextoPanel.tsx`, donde quedó
  // escrita la regla de las tres clases de silencio.
  'sin dirección resoluble': 'sem direção resolúvel',
  'frenar el sedimento y la materia orgánica que corren por la superficie':
    'frear o sedimento e a matéria orgânica que correm pela superfície',
  'frenar también patógenos, agroquímicos y nutrientes':
    'frear também patógenos, agroquímicos e nutrientes',
  'invertebrados, especies acuáticas, reptiles, anfibios y aves de borde':
    'invertebrados, espécies aquáticas, répteis, anfíbios e aves de borda',
  'aves que necesitan hábitat interior y mamíferos chicos':
    'aves que precisam de hábitat interior e mamíferos pequenos',
  'mamíferos grandes': 'mamíferos grandes',
  'the house itself': 'the house itself',
  'Es el centro. No se viaja a la zona 0: se viaja desde ella.':
    'É o centro. Não se viaja à zona 0: viaja-se desde ela.',
  'multiple times each day': 'multiple times each day',
  '«Multiple» se lee acá como 2 a 4 veces por día. La fuente no da el número.':
    '«Multiple» se lê aqui como 2 a 4 vezes por dia. A fonte não dá o número.',
  'about once a day': 'about once a day',
  'Es el único caso donde la fuente da un número y no hay banda que inventar.':
    'É o único caso em que a fonte dá um número e não há faixa a inventar.',
  'several times a week': 'several times a week',
  '«Several times a week» se lee acá como 2 a 4 por semana.':
    '«Several times a week» se lê aqui como 2 a 4 por semana.',
  'monthly or seasonally': 'monthly or seasonally',
  '«Monthly or seasonally» se lee acá como 4 (estacional) a 12 (mensual) por año.':
    '«Monthly or seasonally» se lê aqui como 4 (estacional) a 12 (mensal) por ano.',
  'not managed at all, but a place to observe and learn from nature':
    'not managed at all, but a place to observe and learn from nature',
  'La fuente dice que no se maneja, así que no tiene presupuesto de viajes de trabajo.':
    'A fonte diz que não se maneja, então não tem orçamento de viagens de trabalho.',

  // El encabezado y el vacío.
  'Lo que el terreno dice de estas zonas':
    'O que o terreno diz destas zonas',
  'Dibujá una zona y acá aparece lo que el relieve, el suelo y la lluvia tienen que decir sobre ella: su pendiente, su longitud de ladera, si cae dentro del retiro de un curso de agua, y —si es una zona de permacultura— cuántos kilómetros por año cuesta llegar.':
    'Desenhe uma zona e aqui aparece o que o relevo, o solo e a chuva têm a dizer sobre ela: o seu declive, o seu comprimento de encosta, se cai dentro da faixa de recuo de um curso de água, e —se é uma zona de permacultura— quantos quilômetros por ano custa chegar.',
  '1 medida · {excluidas} con exclusión': '1 medida · {excluidas} com exclusão',
  '{cuantas} medidas · {excluidas} con exclusión':
    '{cuantas} medidas · {excluidas} com exclusão',
  '1 medida': '1 medida',
  '{cuantas} medidas': '{cuantas} medidas',
  'La zona que dibujaste': 'A zona que você desenhou',
  'Las {cuantas} zonas que dibujaste': 'As {cuantas} zonas que você desenhou',
  'no van donde están': 'não vão onde estão',
  'van, pero cuestan algo': 'vão, mas custam algo',
  'sin objeción': 'sem objeção',
  '«Sin objeción» es lo que el relieve, el suelo y la lluvia tienen para decir, que no es todo: no se mira napa, servidumbres, catastro ni la norma local.':
    '«Sem objeção» é o que o relevo, o solo e a chuva têm a dizer, que não é tudo: não se olha lençol, servidões, cadastro nem a norma local.',

  // Los dos controles.
  '¿Para qué es el retiro del curso de agua?':
    'Para que serve a faixa de recuo do curso de água?',
  '{para} · {m} m': '{para} · {m} m',
  'Todavía no hay camino hecho hasta las zonas (la fuente multiplica la velocidad por 3/5)':
    'Ainda não há caminho feito até as zonas (a fonte multiplica a velocidade por 3/5)',

  // Zona por zona. Seis formas enteras del veredicto, porque el «y N más» y
  // el plural de «cosa» eran pedazos pegados al final.
  'Una por una': 'Uma por uma',
  'No va ahí: {motivo} y {otras} más.': 'Não vai ali: {motivo} e {otras} mais.',
  'No va ahí: {motivo}.': 'Não vai ali: {motivo}.',
  'Va, pero pide {motivo} y {otras} cosas más.':
    'Vai, mas pede {motivo} e {otras} coisas mais.',
  'Va, pero pide {motivo} y 1 cosa más.':
    'Vai, mas pede {motivo} e 1 coisa mais.',
  'Va, pero pide {motivo}.': 'Vai, mas pede {motivo}.',
  'Nada la objeta.': 'Nada a objeta.',
  'Pendiente {pend} %, {ladera} m de ladera, {km_min}–{km_max} km de caminata al año.':
    'Declive {pend} %, {ladera} m de encosta, {km_min}–{km_max} km de caminhada ao ano.',
  'Pendiente {pend} %, {ladera} m de ladera.':
    'Declive {pend} %, {ladera} m de encosta.',
  'Pendiente mediana *{mediana} %* (máxima {maxima} %) · baja al *{rumbo}* · mide *{ladera} m* pendiente abajo y *{ancho} m* sobre la curva · {elev_min}–{elev_max} m':
    'Declive mediano *{mediana} %* (máximo {maxima} %) · desce para *{rumbo}* · mede *{ladera} m* declive abaixo e *{ancho} m* sobre a curva · {elev_min}–{elev_max} m',
  'No va ahí': 'Não vai ali',
  '· *{titulo}:* {motivo}': '· *{titulo}:* {motivo}',
  'Lo que cuesta ponerla ahí': 'O que custa colocá-la ali',
  '· *{titulo}.* {detalle}': '· *{titulo}.* {detalle}',

  // El presupuesto de viajes, en sus tres formas: llano, subiendo y bajando.
  'El presupuesto de viajes que su número declara':
    'O orçamento de viagens que o seu número declara',
  'Una zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viajes por año. A {dist} m del centro, eso son *{km_min}–{km_max} km* y *{horas_min}–{horas_max} horas* al año.':
    'Uma zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viagens por ano. A {dist} m do centro, isso são *{km_min}–{km_max} km* e *{horas_min}–{horas_max} horas* ao ano.',
  'Una zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viajes por año. A {dist} m del centro y subiendo {desnivel} m, eso son *{km_min}–{km_max} km* y *{horas_min}–{horas_max} horas* al año.':
    'Uma zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viagens por ano. A {dist} m do centro e subindo {desnivel} m, isso são *{km_min}–{km_max} km* e *{horas_min}–{horas_max} horas* ao ano.',
  'Una zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viajes por año. A {dist} m del centro y bajando {desnivel} m, eso son *{km_min}–{km_max} km* y *{horas_min}–{horas_max} horas* al año.':
    'Uma zona {zona} se visita «{frecuencia}»: *{viajes_min}–{viajes_max}* viagens por ano. A {dist} m do centro e descendo {desnivel} m, isso são *{km_min}–{km_max} km* e *{horas_min}–{horas_max} horas* ao ano.',
  'La ida tarda {min_ida} min a {kmh_ida} km/h y la vuelta {min_vuelta} min a {kmh_vuelta} km/h: el viaje redondo es simétrico porque el terreno es llano.':
    'A ida leva {min_ida} min a {kmh_ida} km/h e a volta {min_vuelta} min a {kmh_vuelta} km/h: a viagem redonda é simétrica porque o terreno é plano.',
  'La ida tarda {min_ida} min a {kmh_ida} km/h y la vuelta {min_vuelta} min a {kmh_vuelta} km/h: el viaje redondo no es el doble de la ida, se desvía un {desvio} %.':
    'A ida leva {min_ida} min a {kmh_ida} km/h e a volta {min_vuelta} min a {kmh_vuelta} km/h: a viagem redonda não é o dobro da ida, desvia-se {desvio} %.',

  // El giro de la zona y el recorte contra el perímetro.
  'Tendida sobre la curva de nivel, esta misma superficie perdería *{veces} veces* menos suelo: el factor topográfico baja de {actual} a {girada}.':
    'Deitada sobre a curva de nível, esta mesma superfície perderia *{veces} vezes* menos solo: o fator topográfico baixa de {actual} para {girada}.',
  'Está bien orientada: girarla la pondría a perder *{veces} veces* más suelo.':
    'Está bem orientada: girá-la a poria a perder *{veces} vezes* mais solo.',
  'El {pct} % de esta zona cae afuera del perímetro: {afuera} m² de los {dibujados} dibujados.':
    '{pct} % desta zona cai fora do perímetro: {afuera} m² dos {dibujados} desenhados.',
  'Lo que el método no resuelve': 'O que o método não resolve',
  '· {aviso}': '· {aviso}',
  'Sin medir: {cuales}. No pisan ninguna celda de la grilla de relieve, probablemente porque están dibujadas fuera del recorte.':
    'Sem medir: {cuales}. Não pisam nenhuma célula da grade de relevo, provavelmente porque estão desenhadas fora do recorte.',

  // El centro, sin el cual el número de zona es una etiqueta.
  'Falta el centro': 'Falta o centro',
  'Las zonas de permacultura se miden desde la zona 0, que es la casa. Dibujala —o marcá el punto de la vivienda en el Master Plan— y acá aparece lo que cuesta llegar a cada zona todos los años. Sin centro, el número de zona es una etiqueta y nada más.':
    'As zonas de permacultura se medem desde a zona 0, que é a casa. Desenhe-a —ou marque o ponto da moradia no Master Plan— e aqui aparece o que custa chegar a cada zona todos os anos. Sem centro, o número de zona é uma etiqueta e nada mais.',

  // La auditoría del dibujo: tres superficies que no son la misma.
  'El resumen por categoría de arriba suma superficies, y la suma no es la superficie.':
    'O resumo por categoria de cima soma superfícies, e a soma não é a superfície.',
  'Las zonas no se pisan ni caen afuera, así que los porcentajes por categoría están bien.':
    'As zonas não se pisam nem caem fora, então as porcentagens por categoria estão certas.',
  'Tres superficies que no son la misma': 'Três superfícies que não são a mesma',
  'Suma': 'Soma',
  'ha, una por una': 'ha, uma por uma',
  'Unión': 'União',
  'ha ocupadas': 'ha ocupados',
  'En el predio': 'Na propriedade',
  '{pct} % de {ha} ha': '{pct} % de {ha} ha',
  'sin perímetro': 'sem perímetro',
  'El resumen de arriba suma, y la suma no es la superficie':
    'O resumo de cima soma, e a soma não é a superfície',
  'Hay *{ha} ha* contadas dos veces porque 1 par de zonas se pisa, y los porcentajes por categoría se dividen por ese total inflado.':
    'Há *{ha} ha* contados duas vezes porque 1 par de zonas se pisa, e as porcentagens por categoria se dividem por esse total inflado.',
  'Hay *{ha} ha* contadas dos veces porque {pares} pares de zonas se pisan, y los porcentajes por categoría se dividen por ese total inflado.':
    'Há *{ha} ha* contados duas vezes porque {pares} pares de zonas se pisam, e as porcentagens por categoria se dividem por esse total inflado.',
  'Y *{ha} ha* de lo dibujado caen afuera del perímetro de los mojones.':
    'E *{ha} ha* do desenhado caem fora do perímetro dos marcos.',
  'Las tres coinciden: no hay zonas que se pisen ni nada dibujado afuera del predio, así que el resumen por categoría de arriba está bien calculado.':
    'As três coincidem: não há zonas que se pisem nem nada desenhado fora da propriedade, então o resumo por categoria de cima está bem calculado.',
  '· «{una}» y «{otra}» comparten {m2} m² ({pct} % de la más chica)':
    '· «{una}» e «{otra}» compartilham {m2} m² ({pct} % da menor)',
  '· y {otras} más': '· e {otras} mais',

  // Por qué estos números: la zona es una frecuencia, la ida y vuelta no es
  // simétrica, y λ es una propiedad de la zona.
  // 'Por qué estos números' ya estaba desde la 2d-2: el mismo boton lo
  // abren varios paneles, y la entrada vive una sola vez.
  'La zona de Mollison es una frecuencia, no un radio.':
    'A zona de Mollison é uma frequência, não um raio.',
  'Y de ahí sale algo que los anillos dicen al revés: con las bandas de la fuente, una zona 1 a 150 m del centro camina más kilómetros por año que una zona 3 a 500 m. A igual distancia, el factor entre la zona 1 y la zona 4 va de *61 a 365 veces*.':
    'E daí sai algo que os anéis dizem ao contrário: com as faixas da fonte, uma zona 1 a 150 m do centro caminha mais quilômetros por ano que uma zona 3 a 500 m. À mesma distância, o fator entre a zona 1 e a zona 4 vai de *61 a 365 vezes*.',
  'Las frecuencias, textuales': 'As frequências, textuais',
  '· Zona {zona}: «{textual}» → *{viajes_min}–{viajes_max}* viajes/año. {nota}':
    '· Zona {zona}: «{textual}» → *{viajes_min}–{viajes_max}* viagens/ano. {nota}',
  '· Zona 0: {nota}': '· Zona 0: {nota}',
  '· Zona 5: {nota}': '· Zona 5: {nota}',
  'La ida y vuelta no es el doble de la ida.':
    'A ida e volta não é o dobro da ida.',
  'La función de caminata publicada tiene su máximo en una *bajada del {pendiente} %* —{maxima} km/h exactos, no en el llano, donde da {llano}—, así que subir y bajar la misma ladera cuestan distinto. En una pendiente del 20 % son {subiendo} km/h contra {bajando}: un 42 % de diferencia en el mismo metro de terreno.':
    'A função de caminhada publicada tem o seu máximo numa *descida de {pendiente} %* —{maxima} km/h exatos, não no plano, onde dá {llano}—, então subir e descer a mesma encosta custam diferente. Num declive de 20 % são {subiendo} km/h contra {bajando}: 42 % de diferença no mesmo metro de terreno.',
  'La longitud de ladera es una propiedad de la zona, no del predio.':
    'O comprimento de encosta é uma propriedade da zona, não da propriedade.',
  'El factor topográfico de la USLE va con λᵐ, y λ es la dimensión medida *pendiente abajo*.':
    'O fator topográfico da USLE vai com λᵐ, e λ é a dimensão medida *declive abaixo*.',
  'Así que la misma hectárea de cultivo girada 90° cambia su pérdida de suelo por la raíz de la relación de lados: una franja de 200 × 50 m pierde el *doble* cruzada que tendida sobre la curva. El mapa de erosión de la app nunca lo supo, porque nunca miró la zona.':
    'Então o mesmo hectare de cultivo girado 90° muda a sua perda de solo pela raiz da relação de lados: uma faixa de 200 × 50 m perde o *dobro* atravessada que deitada sobre a curva. O mapa de erosão do app nunca o soube, porque nunca olhou a zona.',
  'Lo que este bloque no inventa.': 'O que este bloco não inventa.',
  'No hay una pendiente máxima publicada para una huerta ni una superficie mínima publicada para un bosque de alimento. Esas cifras circulan sin fuente primaria y acá no están: las categorías sin chequeo lo dicen en su propia fila. Lo que sí hay es lo que los motores de la app ya saben, apuntado a cada polígono.':
    'Não há um declive máximo publicado para uma horta nem uma superfície mínima publicada para uma floresta de alimento. Essas cifras circulam sem fonte primária e aqui não estão: as categorias sem checagem o dizem na sua própria linha. O que sim há é o que os motores do app já sabem, apontado a cada polígono.',
  'Las operaciones de polígono se hacen en lat/lng y se tratan como planas: a escala de predio el error es despreciable frente al del propio dibujo a mano alzada. Y no mira napa, servidumbres, catastro, caminos existentes ni la norma local.':
    'As operações de polígono são feitas em lat/lng e tratadas como planas: à escala de propriedade o erro é desprezível frente ao do próprio desenho à mão livre. E não olha lençol, servidões, cadastro, caminhos existentes nem a norma local.',
  // 'Fuentes' ya estaba desde la 2d-2, por lo mismo.
  '· La pérdida de suelo, el retiro ribereño y las exclusiones se delegan a *usle.ts* y *emplazamiento.ts*, con sus propias fuentes.':
    '· A perda de solo, a faixa de recuo ribeirinha e as exclusões são delegadas a *usle.ts* e *emplazamiento.ts*, com suas próprias fontes.',

  // ─── 2d-12 · La bioconstrucción: ocho técnicas y cinco variables ─────────
  //
  // El bloque que lee los códigos que de verdad regulan la tierra cruda y la
  // paja, y el motor que dejó de escribir oraciones para mandar plantillas.
  //
  // El vocabulario de obra brasileño: el tapial es **taipa de pilão**, el
  // revoque **reboco**, el muro de una casa **parede** (y no «barramento»,
  // que es el de la represa), el alero **beiral**, la lluvia batiente
  // **chuva dirigida**, el espesor **espessura** y los grados-día
  // **graus-dia**. «Desaconsejada» es **não recomendada**: el portugués no
  // tiene el verbo en una palabra.
  'Bioconstrucción: tierra y paja': 'Bioconstrução: terra e palha',
  'La serie de este punto no trae los doce meses completos, y la zona climática del código no se arma con lo que haya: los grados-día son una suma anual y faltarían meses enteros.':
    'A série deste ponto não traz os doze meses completos, e a zona climática do código não se monta com o que houver: os graus-dia são uma soma anual e faltariam meses inteiros.',
  'zona {codigo}': 'zona {codigo}',
  'Con este clima, de las ocho técnicas publicadas:':
    'Com este clima, das oito técnicas publicadas:',
  'admitidas sin condición climática': 'admitidas sem condição climática',
  'sólo con condiciones': 'só com condições',
  'desaconsejadas acá': 'não recomendadas aqui',
  'Y una queda sin evaluar: su cláusula se ata a una variable que acequia no calcula, no a este clima.':
    'E uma fica sem avaliar: sua cláusula se amarra a uma variável que acequia não calcula, não a este clima.',
  'Y {cuantas} quedan sin evaluar: su cláusula se ata a una variable que acequia no calcula, no a este clima.':
    'E {cuantas} ficam sem avaliar: sua cláusula se amarra a uma variável que acequia não calcula, não a este clima.',
  'Dos de las cinco variables que mandan acá no las calcula acequia.':
    'Duas das cinco variáveis que mandam aqui, acequia não calcula.',
  'Se leyeron los códigos que de verdad regulan estas técnicas y ninguno condiciona nada a una clase de Köppen —la de este predio es *{codigo}*—. Condicionan a estas cinco cosas:':
    'Foram lidos os códigos que de verdade regulam estas técnicas e nenhum condiciona nada a uma classe de Köppen —a desta propriedade é *{codigo}*—. Condicionam a estas cinco coisas:',
  'Se leyeron los códigos que de verdad regulan estas técnicas y ninguno condiciona nada a una clase de Köppen. Condicionan a estas cinco cosas:':
    'Foram lidos os códigos que de verdade regulam estas técnicas e nenhum condiciona nada a uma classe de Köppen. Condicionam a estas cinco coisas:',
  'Lo que decide:': 'O que decide:',
  'Condiciones que se activan acá': 'Condições que se ativam aqui',
  'Lo que el código fija, llueva o no': 'O que o código fixa, chova ou não',
  'Lo que acequia no puede verificar': 'O que acequia não pode verificar',
  'De dónde sale esto: zona {codigo}, aridez, hielo y lluvia batiente.':
    'De onde sai isto: zona {codigo}, aridez, gelo e chuva dirigida.',
  'ver': 'ver',
  'Las cuatro cosas de acá abajo no son el resultado: son las entradas con las que las tablas del código habilitan o condicionan cada técnica. La zona *{codigo}* sola no dice si se puede construir de tierra; dice en qué fila de la tabla hay que mirar.':
    'As quatro coisas aqui embaixo não são o resultado: são as entradas com as quais as tabelas do código habilitam ou condicionam cada técnica. A zona *{codigo}* sozinha não diz se se pode construir de terra; diz em que linha da tabela se deve olhar.',

  // Las cuatro entradas del veredicto: la zona, la aridez, el hielo y la
  // lluvia batiente.
  'Zona climática del código': 'Zona climática do código',
  'Calefacción': 'Aquecimento',
  'K·día, base 18,3 °C': 'K·dia, base 18,3 °C',
  'Refrigeración': 'Refrigeração',
  'K·día, base 10 °C': 'K·dia, base 10 °C',
  'Al corte': 'Até o corte',
  'K·día de margen': 'K·dia de margem',
  'Régimen {regimen}. El número es puramente térmico y la letra se le agrega: la definición de seca dice literalmente «not marine», así que es un orden y no tres pruebas en paralelo.':
    'Regime {regimen}. O número é puramente térmico e a letra se lhe acrescenta: a definição de seca diz literalmente «not marine», então é uma ordem e não três provas em paralelo.',
  'Y acá sale *{codigo}*, que el clima admite y la tabla del código no lista.':
    'E aqui sai *{codigo}*, que o clima admite e a tabela do código não lista.',
  'Köppen y el código no trazan la misma línea de aridez':
    'Köppen e o código não traçam a mesma linha de aridez',
  'Línea del código': 'Linha do código',
  'Línea de Köppen': 'Linha de Köppen',
  'la misma línea, exactamente': 'a mesma linha, exatamente',
  '{mm} mm de diferencia': '{mm} mm de diferença',
  'Con {mm} mm al año y {grados} °C de media, las dos líneas caen así.':
    'Com {mm} mm por ano e {grados} °C de média, as duas linhas caem assim.',
  'Ciclos de hielo y deshielo': 'Ciclos de gelo e degelo',
  '*{cuantos}* mes cruza el cero en los dos sentidos: *{meses}*. Es el único gate explícitamente climático de estos códigos, y el que desaconseja el adobe quemado al aire libre.':
    '*{cuantos}* mês cruza o zero nos dois sentidos: *{meses}*. É o único gate explicitamente climático destes códigos, e o que não recomenda o adobe queimado ao ar livre.',
  '*{cuantos}* meses cruzan el cero en los dos sentidos: *{meses}*. Es el único gate explícitamente climático de estos códigos, y el que desaconseja el adobe quemado al aire libre.':
    '*{cuantos}* meses cruzam o zero nos dois sentidos: *{meses}*. É o único gate explicitamente climático destes códigos, e o que não recomenda o adobe queimado ao ar livre.',
  'Ningún mes cruza el cero en los dos sentidos con las medias mensuales. Eso levanta el gate del adobe quemado, con la reserva de que las medias de un mes esconden los días: un mes de media 2 °C tiene noches bajo cero.':
    'Nenhum mês cruza o zero nos dois sentidos com as médias mensais. Isso levanta o gate do adobe queimado, com a reserva de que as médias de um mês escondem os dias: um mês de média 2 °C tem noites abaixo de zero.',
  'Y en *{meses}* la máxima media tampoco pasa de cero: ahí el muro queda congelado y no cicla, que es menos destructivo que alternar.':
    'E em *{meses}* a máxima média também não passa de zero: ali a parede fica congelada e não cicla, o que é menos destrutivo que alternar.',
  'La serie diaria da *{dias}* días de helada al año: es una cota superior de los ciclos, porque un día de helada es un ciclo sólo si además deshiela.':
    'A série diária dá *{dias}* dias de geada no ano: é uma cota superior dos ciclos, porque um dia de geada é um ciclo só se além disso degelar.',
  'Lluvia batiente (índice de Lacy)': 'Chuva dirigida (índice de Lacy)',
  'exposición {clase}': 'exposição {clase}',
  'Es un *producto* de lluvia por viento: {mm} mm con {viento} m/s. Poca lluvia con mucho viento da lo mismo que mucha lluvia con aire quieto, así que «acá llueve poco» no alcanza como argumento. Cortes en 3 · 7 · 11.':
    'É um *produto* de chuva por vento: {mm} mm com {viento} m/s. Pouca chuva com muito vento dá o mesmo que muita chuva com ar parado, então «aqui chove pouco» não basta como argumento. Cortes em 3 · 7 · 11.',
  'Esta serie no trae viento medio anual, y el índice es el producto de la lluvia por el viento: sin uno de los dos factores no hay índice. No se rellena con un viento típico.':
    'Esta série não traz vento médio anual, e o índice é o produto da chuva pelo vento: sem um dos dois fatores não há índice. Não se preenche com um vento típico.',

  // La tabla 1 de 14.7.4 NMAC: la altura de muro por espesor y por sismo.
  'El espesor compra tolerancia sísmica': 'A espessura compra tolerância sísmica',
  'Espesor': 'Espessura',
  'Sds': 'Sds',
  'Altura admisible': 'Altura admissível',
  'Tabla 1 de 14.7.4 NMAC, para hasta dos pisos, vivienda uni o bifamiliar y sitio sísmico clase D1. No se extrapola: fuera de los seis espesores y los seis valores de Sds publicados devuelve vacío.':
    'Tabela 1 de 14.7.4 NMAC, para até dois pavimentos, habitação uni ou bifamiliar e sítio sísmico classe D1. Não se extrapola: fora das seis espessuras e dos seis valores de Sds publicados devolve vazio.',
  'Del Sds más bajo al más alto, un muro de {espesor}″ pierde *{pct} %* de altura admisible —o sea, nada: el muro grueso no es prolijidad, es lo que mantiene la altura cuando el sismo aprieta—.':
    'Do Sds mais baixo ao mais alto, uma parede de {espesor}″ perde *{pct} %* de altura admissível —ou seja, nada: a parede grossa não é esmero, é o que mantém a altura quando o sismo aperta—.',
  'Del Sds más bajo al más alto, un muro de {espesor}″ pierde *{pct} %* de altura admisible.':
    'Do Sds mais baixo ao mais alto, uma parede de {espesor}″ perde *{pct} %* de altura admissível.',
  'El Sds es un dato del mapa sísmico nacional y acequia no lo tiene: el selector sirve para leer la tabla, no para decir en qué fila cae este predio.':
    'O Sds é um dado do mapa sísmico nacional e acequia não o tem: o seletor serve para ler a tabela, não para dizer em que linha cai esta propriedade.',

  // Por qué estos números.
  '*Los cortes están en SI y son exactos.* Las zonas del IECC se publican en °F·día y acá se usan en K·día: son exactamente cinco novenos de los valores imperiales (5.400 °F·d = 3.000 K·d). No hay redondeo de por medio.':
    '*Os cortes estão em SI e são exatos.* As zonas do IECC se publicam em °F·dia e aqui se usam em K·dia: são exatamente cinco nonos dos valores imperiais (5.400 °F·d = 3.000 K·d). Não há arredondamento de permeio.',
  '*Las dos líneas de aridez, con aritmética y no con ejemplos.* El código define seca como P < 20·T + 140 mm. Köppen define árido como P < 20·T + 280 si llueve en verano, 20·T si llueve en invierno y 20·T + 140 si está repartida. Así que son *la misma línea* con lluvia repartida y se separan *exactamente 140 mm* cuando es estacional, con el signo dado por la estación en que llueve.':
    '*As duas linhas de aridez, com aritmética e não com exemplos.* O código define seca como P < 20·T + 140 mm. Köppen define árido como P < 20·T + 280 se chove no verão, 20·T se chove no inverno e 20·T + 140 se está repartida. Então são *a mesma linha* com chuva repartida e se separam *exatamente 140 mm* quando é estacional, com o sinal dado pela estação em que chove.',
  '*Las medias mensuales subestiman los grados-día,* y más donde la amplitud térmica es grande, que es justamente el desierto, que es justamente donde se construye con tierra. Por eso el bloque publica el margen al corte: cerca del límite, la zona es una conjetura.':
    '*As médias mensais subestimam os graus-dia,* e mais onde a amplitude térmica é grande, que é justamente o deserto, que é justamente onde se constrói com terra. Por isso o bloco publica a margem até o corte: perto do limite, a zona é uma conjetura.',
  '*Una zona que el clima admite y la tabla no lista.* La definición de clima marino son cuatro condiciones climáticas y no trae tope de zona.':
    '*Uma zona que o clima admite e a tabela não lista.* A definição de clima marinho são quatro condições climáticas e não traz teto de zona.',
  'Así que puede salir *{codigo}*: el código sólo tabula 3C, 4C y 5C, y para esta combinación no hay prescripciones escritas.':
    'Então pode sair *{codigo}*: o código só tabula 3C, 4C e 5C, e para esta combinação não há prescrições escritas.',

  // Los cuatro veredictos y las cinco variables, que son tablas de módulo.
  'Admitida': 'Admitida',
  'Con condiciones': 'Com condições',
  'Desaconsejada': 'Não recomendada',
  'No evaluable acá': 'Não avaliável aqui',
  'Zona climática del IECC': 'Zona climática do IECC',
  'sale de los grados-día de la serie mensual': 'sai dos graus-dia da série mensal',
  'salen de las mínimas y máximas medias de cada mes':
    'saem das mínimas e máximas médias de cada mês',
  'Exposición a la lluvia batiente': 'Exposição à chuva dirigida',
  'es lluvia anual por viento medio, y los dos están':
    'é chuva anual por vento médio, e os dois estão',
  'Categoría de diseño sísmico': 'Categoria de projeto sísmico',
  'sale de un mapa nacional de amenaza sísmica que acequia no tiene':
    'sai de um mapa nacional de ameaça sísmica que acequia não tem',
  'Zona inundable de diseño': 'Zona inundável de projeto',
  'el modelo de elevación no trae la mancha de inundación':
    'o modelo de elevação não traz a mancha de inundação',

  // Los rótulos que el guardia no puede ver: una palabra en minúscula es
  // indistinguible de un `id` para su filtro de prosa, y éstos van adentro de
  // una oración. Los nombra `tests/unit/clima/bioconstruccionIdioma.test.ts`.
  'húmeda': 'úmida',
  'seca': 'seca',
  'marina': 'marinha',
  'resguardado': 'abrigado',
  'moderado': 'moderado',
  'alto': 'alto',
  'severo': 'severo',

  // Las veintiséis oraciones del motor, que ahora manda plantilla y valores.
  'El predio queda a {grados} grados-día del corte de zona, y los grados-día de acá salen de las medias mensuales, que los subestiman. Con esa cercanía la zona es una conjetura: dos zonas vecinas piden cosas distintas al fardo de paja.':
    'A propriedade fica a {grados} graus-dia do corte de zona, e os graus-dia daqui saem das médias mensais, que os subestimam. Com essa proximidade a zona é uma conjetura: duas zonas vizinhas pedem coisas diferentes ao fardo de palha.',
  'Los grados-día salen de las medias mensuales, que es lo que la app tiene. Ese método subestima los dos —un mes con media de 18 °C aporta cero y en la realidad tiene noches de 10 °C—, y subestima más donde la amplitud térmica es grande, que es donde se construye con tierra.':
    'Os graus-dia saem das médias mensais, que é o que o app tem. Esse método subestima os dois —um mês com média de 18 °C aporta zero e na realidade tem noites de 10 °C—, e subestima mais onde a amplitude térmica é grande, que é onde se constrói com terra.',
  'El clima de acá cumple las cuatro condiciones de clima marino pero la zona térmica es {zona}, y la tabla del código sólo lista 3C, 4C y 5C. Para «{codigo}» no hay prescripciones escritas: la combinación existe en el clima y no en el código.':
    'O clima daqui cumpre as quatro condições de clima marinho mas a zona térmica é {zona}, e a tabela do código só lista 3C, 4C e 5C. Para «{codigo}» não há prescrições escritas: a combinação existe no clima e não no código.',
  'Este predio cumple las tres condiciones térmicas de una zona marina y no la cuarta, que es la de verano seco. La zona marina no es una cuestión de estar cerca del mar.':
    'Esta propriedade cumpre as três condições térmicas de uma zona marinha e não a quarta, que é a de verão seco. A zona marinha não é uma questão de estar perto do mar.',
  'Köppen llama húmedo a este clima y el código de edificación lo llama seco: es la franja de la lluvia de invierno. El que decide la barrera de vapor y el revoque es el código.':
    'Köppen chama úmido a este clima e o código de edificação o chama seco: é a faixa da chuva de inverno. Quem decide a barreira de vapor e o reboco é o código.',
  'Köppen llama árido a este clima y el código de edificación lo llama húmedo: es la franja de la lluvia de verano. Lo que la app muestra como clima de estepa, el código lo trata como zona húmeda.':
    'Köppen chama árido a este clima e o código de edificação o chama úmido: é a faixa da chuva de verão. O que o app mostra como clima de estepe, o código trata como zona úmida.',
  'Los dos sistemas coinciden en este punto.': 'Os dois sistemas coincidem neste ponto.',
  'La línea del código está en {codigo} mm de lluvia anual y la de Köppen en {koppen}: se separan {brecha} mm, y este predio cae justo en medio.':
    'A linha do código está em {codigo} mm de chuva anual e a de Köppen em {koppen}: separam-se {brecha} mm, e esta propriedade cai justo no meio.',
  'Ningún mes tiene la mínima media bajo cero, pero hay meses con mínima media de 3 °C o menos: con medias mensuales eso igual significa mañanas de helada. El indicio es débil hacia este lado.':
    'Nenhum mês tem a mínima média abaixo de zero, mas há meses com mínima média de 3 °C ou menos: com médias mensais isso igual significa manhãs de geada. O indício é débil para este lado.',
  'En un mes la máxima media tampoco pasa de cero: ahí el muro queda congelado y no cicla, que es menos destructivo que alternar. Ese mes no cuenta como ciclo.':
    'Em um mês a máxima média também não passa de zero: ali a parede fica congelada e não cicla, o que é menos destrutivo que alternar. Esse mês não conta como ciclo.',
  'En {cuantos} meses la máxima media tampoco pasa de cero: ahí el muro queda congelado y no cicla, que es menos destructivo que alternar. Esos meses no cuentan como ciclos.':
    'Em {cuantos} meses a máxima média também não passa de zero: ali a parede fica congelada e não cicla, o que é menos destrutivo que alternar. Esses meses não contam como ciclos.',
  'Los {dias} días de helada al año que publica la serie son una cota superior de los ciclos: un día de helada es un ciclo sólo si además deshiela.':
    'Os {dias} dias de geada no ano que a série publica são uma cota superior dos ciclos: um dia de geada é um ciclo só se além disso degelar.',
  'El índice usa el viento medio anual y no el viento que acompaña a la lluvia. Lacy lo plantea así a propósito: sirve para comparar lugares, no para calcular el agua que pega en una pared. Y es un producto, así que poca lluvia con mucho viento da lo mismo que mucha lluvia con aire quieto.':
    'O índice usa o vento médio anual e não o vento que acompanha a chuva. Lacy o propõe assim de propósito: serve para comparar lugares, não para calcular a água que bate numa parede. E é um produto, então pouca chuva com muito vento dá o mesmo que muita chuva com ar parado.',
  'Categoría de diseño sísmico máxima {sdc}, que acequia no puede calcular.':
    'Categoria de projeto sísmico máxima {sdc}, que acequia não pode calcular.',
  'El código limita esta técnica a categoría de diseño sísmico {sdc}, y acequia no conoce la amenaza sísmica del punto: eso sale de un mapa nacional y lo tiene que verificar quien firme el proyecto.':
    'O código limita esta técnica a categoria de projeto sísmico {sdc}, e acequia não conhece a ameaça sísmica do ponto: isso sai de um mapa nacional e quem assina o projeto tem que verificar.',
  'La altura admisible del muro sale de la tabla 1 por espesor y por Sds, y el Sds es un dato sísmico que acequia no tiene.':
    'A altura admissível da parede sai da tabela 1 por espessura e por Sds, e o Sds é um dado sísmico que acequia não tem.',
  'El código desaconseja el adobe quemado al aire libre «in climate zones with daily freeze-thaw cycles», y acá hay un mes que cruza el cero en los dos sentidos: {meses}.':
    'O código não recomenda o adobe queimado ao ar livre «in climate zones with daily freeze-thaw cycles», e aqui há um mês que cruza o zero nos dois sentidos: {meses}.',
  'El código desaconseja el adobe quemado al aire libre «in climate zones with daily freeze-thaw cycles», y acá hay {cuantos} meses que cruzan el cero en los dos sentidos: {meses}.':
    'O código não recomenda o adobe queimado ao ar livre «in climate zones with daily freeze-thaw cycles», e aqui há {cuantos} meses que cruzam o zero nos dois sentidos: {meses}.',
  'Zona climática {codigo}.': 'Zona climática {codigo}.',
  'En zona {codigo} el código pide barrera de vapor equivalente a clase III del lado interior del muro exterior, y sellar las penetraciones también por dentro. Es la única cláusula de estos códigos que se activa por zona climática.':
    'Na zona {codigo} o código pede barreira de vapor equivalente à classe III do lado interior da parede exterior, e selar as penetrações também por dentro. É a única cláusula destes códigos que se ativa por zona climática.',
  'Con un índice de lluvia batiente de {dri} m²/s (exposición {clase}) la cláusula de protección contra la erosión deja de ser un trámite. La salida que los códigos nombran es revestir, estabilizar, o las dos.':
    'Com um índice de chuva dirigida de {dri} m²/s (exposição {clase}) a cláusula de proteção contra a erosão deixa de ser um trâmite. A saída que os códigos nomeiam é revestir, estabilizar, ou as duas.',
  'La estabilización es precisamente la que levanta la exigencia de recubrimiento: con la prueba de absorción pasada, el código no pide protección adicional aunque la exposición sea alta.':
    'A estabilização é precisamente a que levanta a exigência de revestimento: com a prova de absorção passada, o código não pede proteção adicional mesmo que a exposição seja alta.',
  'Con esta exposición, el revoque de arcilla pide terminación de cal y las superficies horizontales su pendiente de 8 %: las dos cláusulas son del propio apéndice.':
    'Com esta exposição, o reboco de argila pede acabamento de cal e as superfícies horizontais seu declive de 8 %: as duas cláusulas são do próprio apêndice.',
  'Lo que los códigos piden acá es proteger el muro del agua, y el alero es la pieza que lo hace. acequia lo dimensiona en el panel Solar, con el rumbo de la pared.':
    'O que os códigos pedem aqui é proteger a parede da água, e o beiral é a peça que o faz. acequia o dimensiona no painel Solar, com o rumo da parede.',
  'Ninguno de estos códigos admite la técnica por debajo de la cota de inundación de diseño, y acequia no tiene la mancha de inundación: el modelo de elevación no la trae.':
    'Nenhum destes códigos admite a técnica abaixo da cota de inundação de projeto, e acequia não tem a mancha de inundação: o modelo de elevação não a traz.',
  'Estos códigos son de los Estados Unidos, que son los que publican estas técnicas con el método a la vista. La norma local manda, y la tierra cruda está prohibida lisa y llanamente en más de un código municipal: antes de proyectar, hay que preguntar.':
    'Estes códigos são dos Estados Unidos, que são os que publicam estas técnicas com o método à vista. A norma local manda, e a terra crua está proibida lisa e claramente em mais de um código municipal: antes de projetar, é preciso perguntar.',

  // ─── 2d-13 · Las ocho técnicas y lo que el código les fija ───────────────
  //
  // El nombre de cada técnica y los límites que el código fija llueva o no.
  // Es la tabla `TECNICAS` de `lib/bioconstruccion.ts`, que se evalúa al
  // importar el archivo y por eso se envuelve en el borde.
  //
  // El tapial es **taipa de pilão** (el nombre completo: «taipa» sola también
  // nombra la taipa de mão, que es otra técnica y no está en esta tabla). El
  // hormigón es **concreto**, la mampostería **alvenaria**, la malla **tela**,
  // la tongada **camada**, el antepecho **peitoril** y la lechada de cal
  // **nata de cal**. Las citas del código en inglés quedan en inglés: una cita
  // traducida deja de poder buscarse.
  'Adobe sin estabilizar': 'Adobe não estabilizado',
  'Hasta dos pisos. La altura de cada muro sale de la tabla 1, por espesor y por Sds.':
    'Até dois pavimentos. A altura de cada parede sai da tabela 1, por espessura e por Sds.',
  'Prohibido dentro de las primeras 4 pulgadas (10 cm) sobre el nivel del piso terminado: ahí va adobe estabilizado o mampostería impermeable.':
    'Proibido dentro das primeiras 4 polegadas (10 cm) acima do nível do piso acabado: ali vai adobe estabilizado ou alvenaria impermeável.',
  'Resistencia a compresión media mínima de 300 psi (2,07 MPa), con una muestra de cinco que puede bajar a 250.':
    'Resistência à compressão média mínima de 300 psi (2,07 MPa), com uma amostra de cinco que pode baixar a 250.',
  'El muro exterior sin estabilizar necesita revoque, y si el revoque es a base de portland hay que protegerlo con fieltro asfáltico y malla.':
    'A parede exterior não estabilizada precisa de reboco, e se o reboco é à base de portland é preciso protegê-lo com feltro asfáltico e tela.',
  'Adobe estabilizado': 'Adobe estabilizado',
  'La prueba es concreta: un cubo seco de 4 pulgadas no puede ganar más del 2,5 % de su peso en siete días sobre una superficie porosa saturada.':
    'A prova é concreta: um cubo seco de 4 polegadas não pode ganhar mais de 2,5 % do seu peso em sete dias sobre uma superfície porosa saturada.',
  'Si pasa esa prueba, el muro exterior «requiere no additional protection»: no hace falta revoque cementicio ni ningún recubrimiento impermeable.':
    'Se passa nessa prova, a parede exterior «requiere no additional protection»: não faz falta reboco cimentício nem nenhum revestimento impermeável.',
  'Mismos límites de altura y de resistencia que el adobe sin estabilizar.':
    'Mesmos limites de altura e de resistência que o adobe não estabilizado.',
  'Adobe quemado': 'Adobe queimado',
  'Es adobe curado en horno a baja temperatura. El código advierte que no suele quedar lo bastante denso para ser a prueba de heladas.':
    'É adobe curado em forno a baixa temperatura. O código adverte que não costuma ficar denso o bastante para ser à prova de geadas.',
  'Mismos límites de altura que el resto de la tierra.':
    'Mesmos limites de altura que o resto da terra.',
  'Bloque de tierra comprimida': 'Bloco de terra comprimida',
  'Entra en la misma tabla 1 de altura que el adobe y el tapial.':
    'Entra na mesma tabela 1 de altura que o adobe e a taipa de pilão.',
  'El suelo no puede llevar piedra de más de 1½ pulgada ni más del 2 % de sales solubles.':
    'O solo não pode levar pedra de mais de 1½ polegada nem mais de 2 % de sais solúveis.',
  'Tapial sin estabilizar': 'Taipa de pilão não estabilizada',
  'Muro exterior de 18 pulgadas (46 cm) como mínimo. La excepción son los muros de masa solar tipo trombe, que bajan a 10 pulgadas.':
    'Parede exterior de 18 polegadas (46 cm) no mínimo. A exceção são as paredes de massa solar tipo trombe, que baixam a 10 polegadas.',
  'Resistencia última mínima de 300 psi, estabilizado o no.':
    'Resistência última mínima de 300 psi, estabilizada ou não.',
  'Mientras se construye, hay que tapar el muro al final de cada jornada y antes de cualquier pronóstico de lluvia.':
    'Enquanto se constrói, é preciso cobrir a parede no fim de cada jornada e antes de qualquer previsão de chuva.',
  'La primera tongada arranca con tapial estabilizado u hormigón de 2.500 psi, 3½ pulgadas sobre el nivel del piso.':
    'A primeira camada arranca com taipa de pilão estabilizada ou concreto de 2.500 psi, 3½ polegadas acima do nível do piso.',
  'Tapial estabilizado': 'Taipa de pilão estabilizada',
  'Los muros plenamente estabilizados «may be left unprotected from the elements»: ni se tapan en obra ni se revocan después.':
    'As paredes plenamente estabilizadas «may be left unprotected from the elements»: nem se cobrem em obra nem se rebocam depois.',
  'No se puede estabilizar con emulsión asfáltica.':
    'Não se pode estabilizar com emulsão asfáltica.',
  'Mismo espesor mínimo y misma resistencia que el tapial sin estabilizar.':
    'Mesma espessura mínima e mesma resistência que a taipa de pilão não estabilizada.',
  'Cob (adobe monolítico)': 'Cob (adobe monolítico)',
  'Un solo piso y 20 pies (6,10 m) de altura de edificio como máximo.':
    'Um só pavimento e 20 pés (6,10 m) de altura de edifício no máximo.',
  'Categorías de diseño sísmico A, B y C solamente, salvo cálculo aprobado.':
    'Categorias de projeto sísmico A, B e C somente, salvo cálculo aprovado.',
  'Espesor de muro no menor a 10 pulgadas (25 cm) ni mayor a 24 pulgadas (61 cm) en los dos tercios superiores.':
    'Espessura de parede não menor que 10 polegadas (25 cm) nem maior que 24 polegadas (61 cm) nos dois terços superiores.',
  'El conjunto de materiales de terminación tiene que dar 5 perms o más, para que el muro transpire.':
    'O conjunto de materiais de acabamento tem que dar 5 perms ou mais, para que a parede respire.',
  'Los muros expuestos a lluvia tienen que terminarse o revestirse contra la erosión.':
    'As paredes expostas à chuva têm que ser acabadas ou revestidas contra a erosão.',
  'Fardo de paja': 'Fardo de palha',
  'La humedad del fardo al revocar no puede pasar del 20 % de su peso, medida con higrómetro de sonda larga en al menos el 5 % y no menos de 10 fardos.':
    'A umidade do fardo ao rebocar não pode passar de 20 % do seu peso, medida com higrômetro de sonda longa em pelo menos 5 % e não menos de 10 fardos.',
  'Densidad seca mínima de 6,5 lb/pie³ (104 kg/m³).':
    'Densidade seca mínima de 6,5 lb/pé³ (104 kg/m³).',
  'Nada con menos de 3 perms sobre un muro de fardos: prohibidas las barreras de vapor clase I y II.':
    'Nada com menos de 3 perms sobre uma parede de fardos: proibidas as barreiras de vapor classe I e II.',
  'Los fardos tienen que estar a 20 cm (8 pulgadas) del suelo como mínimo.':
    'Os fardos têm que estar a 20 cm (8 polegadas) do solo no mínimo.',
  'Las superficies horizontales expuestas —antepechos, nichos, contrafuertes— con pendiente de 1:12 (8 %) para afuera.':
    'As superfícies horizontais expostas —peitoris, nichos, contrafortes— com declive de 1:12 (8 %) para fora.',
  'El revoque de arcilla expuesto a lluvia se termina con lechada o revoque de cal, y el portland no se admite como capa de terminación encima.':
    'O reboco de argila exposto à chuva se acaba com nata de cal ou reboco de cal, e o portland não se admite como camada de acabamento em cima.',

  // ─── 2d-14 · Las zanjas de infiltración ──────────────────────────────────
  //
  // El panel de swales entero: la tormenta de diseño, el criterio de
  // separación por ladera, la sección de cada zanja, el replanteo y las
  // cuatro lecturas del tiempo de vaciado (`INFIL`, que se evalúa al
  // importar el componente y por eso se envuelve en el borde).
  //
  // La zanja es **vala** (vala de infiltração es el nombre de la obra en
  // Brasil), la ladera **encosta**, el desnivel **desnível**, la pendiente
  // **declive**, el mojón **marco** y el rebalse **transbordo**. El entibado
  // es **escoramento** y el deslizador de la interfaz, **controle
  // deslizante**.
  'Primero calculá la topografía del predio para trazar los swales sobre las curvas de nivel.':
    'Primeiro calcule a topografia da propriedade para traçar os swales sobre as curvas de nível.',
  'Ir a Topografía': 'Ir para Topografia',
  'Cargar Clima': 'Carregar Clima',
  'Cargar Suelo': 'Carregar Solo',
  'Tormenta de diseño': 'Tormenta de projeto',
  'Recurrencia {T} años (T{T})': 'Recorrência {T} anos (T{T})',
  'Cada cuánto se espera una lluvia así. T10 es el estándar para obras rurales de conservación.':
    'A cada quanto tempo se espera uma chuva assim. T10 é o padrão para obras rurais de conservação.',
  'Calculado del predio (referencia)': 'Calculado da propriedade (referência)',
  'Calculado de tu predio': 'Calculado da sua propriedade',
  'CN compuesto': 'CN composto',
  'grupo {grupo} (asumido)': 'grupo {grupo} (assumido)',
  'grupo {grupo}': 'grupo {grupo}',
  'mm de lluvia': 'mm de chuva',
  'T{T} en 24 h': 'T{T} em 24 h',
  'coef. escorrentía': 'coef. de escoamento',
  'escurren {mm} mm': 'escoam {mm} mm',
  'CN ponderado por cobertura: {lista}': 'CN ponderado por cobertura: {lista}',
  'Ajustar a mano': 'Ajustar à mão',
  'Volver a los valores calculados': 'Voltar aos valores calculados',
  'Dónde trazar': 'Onde traçar',
  'Cada ladera pide su propia separación: cuanto más empinada, más rápido y más agua escurre, así que las zanjas van más juntas. Podés marcar varias parcelas y se trazan todas de una vez, cada una con su criterio.':
    'Cada encosta pede sua própria separação: quanto mais inclinada, mais rápido e mais água escoa, então as valas vão mais juntas. Você pode marcar várias parcelas e se traçam todas de uma vez, cada uma com seu critério.',
  'Profundidad máxima de zanja': 'Profundidade máxima de vala',
  'Tope constructivo, igual para todas las parcelas. Más de 1 m pide entibado y se vuelve peligroso de mantener.':
    'Teto construtivo, igual para todas as parcelas. Mais de 1 m pede escoramento e fica perigoso de manter.',
  'Lluvia de diseño (evento)': 'Chuva de projeto (evento)',
  'Automático sería {mm} mm (T{T} de tu clima).':
    'Automático seria {mm} mm (T{T} do seu clima).',
  'Coeficiente de escorrentía': 'Coeficiente de escoamento',
  'Automático sería {coef} (SCS-CN {cn} sobre {mm} mm).':
    'Automático seria {coef} (SCS-CN {cn} sobre {mm} mm).',
  'Generar y dimensionar ({cuantas} parcelas)': 'Gerar e dimensionar ({cuantas} parcelas)',
  'Generar y dimensionar swales': 'Gerar e dimensionar swales',
  'Ninguna de las áreas tiene una pendiente que admita zanjas de infiltración. Mirá el motivo en cada una.':
    'Nenhuma das áreas tem um declive que admita valas de infiltração. Veja o motivo em cada uma.',
  'Marcá al menos un área para trazar.': 'Marque pelo menos uma área para traçar.',
  '{nombre} — no corresponden swales acá': '{nombre} — não cabem swales aqui',
  'Pendiente media medida: {pct}% · desnivel {m} m.':
    'Declive médio medido: {pct}% · desnível {m} m.',
  'pendiente media {pct}% · desnivel {m} m': 'declive médio {pct}% · desnível {m} m',
  'Separación entre zanjas': 'Separação entre valas',
  '{v} m de desnivel ≈ {d} m en el terreno': '{v} m de desnível ≈ {d} m no terreno',
  'valor recomendado': 'valor recomendado',
  'recomendado {m} m': 'recomendado {m} m',
  'Volver a los {m} m que pide la tabla': 'Voltar aos {m} m que a tabela pede',
  'Ocultar el criterio': 'Ocultar o critério',
  'Por qué esta separación': 'Por que esta separação',
  'El deslizador se mueve entre {min} y {max} m: es el margen que admite el criterio.':
    'O controle deslizante se move entre {min} e {max} m: é a margem que o critério admite.',
  'No se trazaron swales': 'Não se traçaram swales',
  'swales': 'swales',
  'm lineales': 'm lineares',
  'm³ interceptados': 'm³ interceptados',
  'm³ a excavar': 'm³ a escavar',
  '{ha} ha de captación en un área.': '{ha} ha de captação em uma área.',
  '{ha} ha de captación en {cuantas} áreas.': '{ha} ha de captação em {cuantas} áreas.',
  'Lo que se excava es exactamente lo que la zanja almacena.':
    'O que se escava é exatamente o que a vala armazena.',
  'Colocar en el plano': 'Colocar na planta',
  '· pendiente {pct}%': '· declive {pct}%',
  '{n} swales · {largo} m lineales · separación {sep} m de desnivel ({franja} m de franja) · {vol} m³ interceptados':
    '{n} swales · {largo} m lineares · separação {sep} m de desnível ({franja} m de faixa) · {vol} m³ interceptados',
  'Swale en la cota {cota} m · {largo} m': 'Swale na cota {cota} m · {largo} m',
  'Replanteo de la zanja': 'Locação da vala',
  'Cota {cota} m · {largo} m': 'Cota {cota} m · {largo} m',
  'La zanja va a nivel, así que toda la planilla se lee contra el mojón de referencia y no hace falta ninguna cota absoluta: la altura sobre el mojón es la profundidad, igual en todas las estaciones.':
    'A vala vai em nível, então toda a planilha se lê contra o marco de referência e não faz falta nenhuma cota absoluta: a altura sobre o marco é a profundidade, igual em todas as estações.',
  'Hay {n} zanjas en {nombre} y cada una lleva su planilla.':
    'Há {n} valas em {nombre} e cada uma leva sua planilha.',
  '{nombre}: sin trazado': '{nombre}: sem traçado',
  'Tiene {m} m de desnivel. Con {sep} m de separación saldrían {niveles} swales, más de los {tope} que se pueden trazar de una vez. Dibujá parcelas más chicas y trazá por partes.':
    'Tem {m} m de desnível. Com {sep} m de separação sairiam {niveles} swales, mais que os {tope} que se podem traçar de uma vez. Desenhe parcelas menores e trace por partes.',
  'Tiene apenas {m} m de desnivel, menos que la separación de {sep} m.':
    'Tem apenas {m} m de desnível, menos que a separação de {sep} m.',
  'Las curvas a {sep} m no dejan ningún tramo largo adentro del área. Probá con un área más grande.':
    'As curvas a {sep} m não deixam nenhum trecho longo dentro da área. Tente com uma área maior.',
  'Sección de la zanja': 'Seção da vala',
  '*{base} m* de fondo × *{prof} m* de profundidad, taludes 1:{talud} → boca de {boca} m.':
    '*{base} m* de fundo × *{prof} m* de profundidade, taludes 1:{talud} → boca de {boca} m.',
  'Sección {area} m² · {vol} m³ de movimiento de suelo.':
    'Seção {area} m² · {vol} m³ de movimentação de solo.',
  'Con el tope de profundidad elegido la zanja entra *{pct} %* del agua interceptada (haría falta una sección de {req} m²). El excedente rebalsa hacia el swale de abajo.':
    'Com o teto de profundidade escolhido a vala comporta *{pct} %* da água interceptada (faria falta uma seção de {req} m²). O excedente transborda para o swale de baixo.',
  'Bajá la separación de esta parcela a {m} m: entra en el rango del criterio y cada zanja recibe menos agua.':
    'Baixe a separação desta parcela para {m} m: entra na faixa do critério e cada vala recebe menos água.',
  'Achicar la separación no alcanza sin salirse del criterio (mínimo {min} m). Subí la profundidad máxima o aceptá el rebalse controlado hacia el swale de abajo.':
    'Diminuir a separação não basta sem sair do critério (mínimo {min} m). Suba a profundidade máxima ou aceite o transbordo controlado para o swale de baixo.',
  'Tiempo de vaciado': 'Tempo de esvaziamento',
  '{h} h para infiltrar la zanja llena': '{h} h para infiltrar a vala cheia',
  'Ksat del perfil {perfil} mm/h, de diseño {diseno} mm/h (factor de seguridad 2: en campo siempre infiltra menos que en la estimación).':
    'Ksat do perfil {perfil} mm/h, de projeto {diseno} mm/h (fator de segurança 2: em campo sempre infiltra menos que na estimativa).',
  'El agua se va por el fondo y por los taludes —éstos contados al 50 %—, así que el tiempo baja a medida que el pelo de agua desciende y la zanja se angosta.':
    'A água vai pelo fundo e pelos taludes —estes contados a 50 %—, então o tempo cai à medida que o nível da água desce e a vala se estreita.',
  'Zanjas de infiltración (swales)': 'Valas de infiltração (swales)',
  'Zanjas a nivel que interceptan la escorrentía y la hacen infiltrar. La separación sale de la pendiente de cada ladera, la sección se dimensiona para el agua que capta y se verifica que el suelo alcance a vaciarla.':
    'Valas em nível que interceptam o escoamento e o fazem infiltrar. A separação sai do declive de cada encosta, a seção se dimensiona para a água que capta e se verifica que o solo consiga esvaziá-la.',
  'Se vacía muy rápido: el suelo infiltra tanto que la zanja casi no llega a llenarse. Funciona más como esparcidor que como almacenamiento.':
    'Esvazia muito rápido: o solo infiltra tanto que a vala quase não chega a encher. Funciona mais como espalhador que como armazenamento.',
  'Se vacía dentro de las 24 h. Es el rango de diseño buscado.':
    'Esvazia dentro das 24 h. É a faixa de projeto buscada.',
  'Entre 24 y 48 h. Aceptable, pero dos lluvias seguidas la encuentran llena. Considerá menos profundidad o más swales.':
    'Entre 24 e 48 h. Aceitável, mas duas chuvas seguidas a encontram cheia. Considere menos profundidade ou mais swales.',
  'Más de 48 h de agua estancada: mosquitos, anaerobiosis y muerte de la vegetación de la zanja. Este suelo no es apto para infiltrar así — replanteá con más swales chicos, o llevá el agua a una represa.':
    'Mais de 48 h de água estagnada: mosquitos, anaerobiose e morte da vegetação da vala. Este solo não é apto para infiltrar assim — replaneje com mais swales pequenos, ou leve a água a uma barragem.',
  // ─── 2d-15 · Lo que dicen los criterios de obra ────────────────────
  //
  // Las plantillas de `lib/criterios.ts`: el rango de un control, la tabla de
  // separación de zanjas, la tabla 8.3 de escurrimiento, el ancho de corona y
  // los taludes. El vocabulario de obra es el mismo de la 2d-14 —la zanja es
  // **vala**, la ladera **encosta**, la pendiente **declive**— más el de la
  // represa, que ya estaba: la corona es **crista** y la confiabilidad
  // **confiabilidade**.
  '{valor} {unidad} queda por debajo del mínimo de {min} {unidad} que admite el criterio.':
    '{valor} {unidad} fica abaixo do mínimo de {min} {unidad} que o critério admite.',
  '{valor} {unidad} pasa el máximo de {max} {unidad} que admite el criterio.':
    '{valor} {unidad} passa do máximo de {max} {unidad} que o critério admite.',
  'Dentro del rango de trabajo ({min}–{max} {unidad}). El valor sugerido es {valor}.':
    'Dentro da faixa de trabalho ({min}–{max} {unidad}). O valor sugerido é {valor}.',
  'No hay pendiente calculada todavía: hace falta la topografía del predio.':
    'Ainda não há declive calculado: falta a topografia da propriedade.',
  'La pendiente es de {pct}%, menor al 2% que cubre la tabla. En terreno casi plano el agua no escurre en lámina y la zanja a nivel deja de funcionar como intercepción: conviene pensar en drenaje o en captación de techos, no en swales.':
    'O declive é de {pct}%, menor que os 2% que a tabela cobre. Em terreno quase plano a água não escoa em lâmina e a vala em nível deixa de funcionar como interceptação: convém pensar em drenagem ou em captação de telhados, não em swales.',
  'La pendiente es de {pct}%, mayor al 45% que cubre la tabla. En laderas así una zanja concentra agua sobre un talud inestable y puede provocar el deslizamiento que se quiere evitar: la tabla no lo cubre y nosotros tampoco lo recomendamos.':
    'O declive é de {pct}%, maior que os 45% que a tabela cobre. Em encostas assim uma vala concentra água sobre um talude instável e pode provocar o deslizamento que se quer evitar: a tabela não cobre isso e nós tampouco o recomendamos.',
  'Suelo de infiltración rápida: +15% sobre los {base} m de tabla, porque la zanja se vacía sola y puede tomar una franja más ancha.':
    'Solo de infiltração rápida: +15% sobre os {base} m de tabela, porque a vala se esvazia sozinha e pode tomar uma faixa mais larga.',
  'Suelo de infiltración lenta: −15% sobre los {base} m de tabla, porque escurre casi todo y hay que interceptarlo antes.':
    'Solo de infiltração lenta: −15% sobre os {base} m de tabela, porque escoa quase tudo e é preciso interceptar antes.',
  'Ladera con buena cobertura: +15%, porque el pasto y la hojarasca ya frenan e infiltran parte del agua.':
    'Encosta com boa cobertura: +15%, porque o pasto e a serrapilheira já freiam e infiltram parte da água.',
  'Ladera desnuda: −15%, porque sin cobertura escurre más agua y más rápido.':
    'Encosta desnuda: −15%, porque sem cobertura escoa mais água e mais rápido.',
  'Con {pct}% de pendiente la tabla pide {base} m entre zanjas: a mayor pendiente el agua escurre más rápido y en mayor cantidad, así que las zanjas van más juntas para alcanzar a guardarla.':
    'Com {pct}% de declive a tabela pede {base} m entre valas: com mais declive a água escoa mais rápido e em maior quantidade, então as valas vão mais juntas para conseguir guardá-la.',
  'Con esa pendiente, {h} m horizontales equivalen a {v} m de desnivel entre una zanja y la siguiente.':
    'Com esse declive, {h} m horizontais equivalem a {v} m de desnível entre uma vala e a seguinte.',
  'Falta la precipitación anual del sitio.':
    'Falta a precipitação anual do local.',
  'Con {mm} mm al año el sitio queda por debajo de los 250 mm que cubre la tabla. En esa franja el escurrimiento de ladera es prácticamente nulo y la captación se resuelve por otras vías (techos, superficies impermeabilizadas, atrapanieblas).':
    'Com {mm} mm por ano o local fica abaixo dos 250 mm que a tabela cobre. Nessa faixa o escoamento de encosta é praticamente nulo e a captação se resolve por outras vias (telhados, superfícies impermeabilizadas, captadores de neblina).',
  'La tabla no cubre esta combinación.':
    'A tabela não cobre esta combinação.',
  'Con {mm} mm de lluvia anual la tabla necesita también la evaporación anual para elegir la fila, y todavía no está calculada.':
    'Com {mm} mm de chuva anual a tabela precisa também da evaporação anual para escolher a linha, e ela ainda não está calculada.',
  'Con {mm} mm de lluvia y {evap} mm de evaporación anual no hay fila en la tabla. Las combinaciones cubiertas son acotadas: revisá si los dos valores corresponden al mismo sitio.':
    'Com {mm} mm de chuva e {evap} mm de evaporação anual não há linha na tabela. As combinações cobertas são limitadas: revise se os dois valores correspondem ao mesmo local.',
  'La tabla da escurrimiento nulo para esta combinación: en este clima y con este suelo no hay agua de ladera que juntar. Buscá la captación en techos o superficies duras.':
    'A tabela dá escoamento nulo para esta combinação: neste clima e com este solo não há água de encosta para juntar. Busque a captação em telhados ou superfícies duras.',
  'El rango de la tabla es ancho ({lo}% a {hi}%): la diferencia depende del estado de la superficie y de cómo se distribuyan las lluvias en el año. Dimensioná con el mínimo si de esta agua depende un consumo.':
    'A faixa da tabela é larga ({lo}% a {hi}%): a diferença depende do estado da superfície e de como as chuvas se distribuem no ano. Dimensione com o mínimo se desta água depende um consumo.',
  'Confiabilidad 9 de cada 10 años: criterio conservador, el que corresponde cuando de esa agua depende el consumo.':
    'Confiabilidade 9 de cada 10 anos: critério conservador, o que corresponde quando dessa água depende o consumo.',
  'Confiabilidad 8 de cada 10 años: criterio corriente. Dos años de cada diez se juntará menos que esto.':
    'Confiabilidade 8 de cada 10 anos: critério corrente. Dois anos de cada dez se juntará menos que isto.',
  'Textura arenosa ({arena}% de arena, {arcilla}% de arcilla).':
    'Textura arenosa ({arena}% de areia, {arcilla}% de argila).',
  'Textura intermedia ({arena}% de arena, {arcilla}% de arcilla).':
    'Textura intermediária ({arena}% de areia, {arcilla}% de argila).',
  'Suelo arcilloso ({arcilla}% de arcilla). La tabla distingue arcillas expansivas de las que no lo son, y eso no se deduce de la textura: quedó en la clase que más escurre, que es la conservadora. Si el suelo se agrieta al secarse, cambialo a «arcilloso elástico».':
    'Solo argiloso ({arcilla}% de argila). A tabela distingue argilas expansivas das que não o são, e isso não se deduz da textura: ficou na classe que mais escoa, que é a conservadora. Se o solo rachar ao secar, mude para «argiloso elástico».',
  'Falta la altura del muro: se calcula desde la profundidad del vaso más la revancha.':
    'Falta a altura do barramento: ela se calcula a partir da profundidade do vaso mais a borda livre.',
  'Coronamiento de {largo} m de largo: +{extra} m sobre el mínimo del manual, porque un muro largo tiene más frente expuesto al oleaje y más asentamiento diferencial. El ajuste es de acequia.':
    'Crista de {largo} m de comprimento: +{extra} m sobre o mínimo do manual, porque um barramento longo tem mais frente exposta às ondas e mais recalque diferencial. O ajuste é de acequia.',
  'Coronamiento transitable por vehículo: AH-590 pide al menos 16 pies ({m} m), que es la huella más las dos banquinas que evitan que el borde se desmorone.':
    'Crista transitável por veículo: a AH-590 pede ao menos 16 pés ({m} m), que é a faixa de rodagem mais os dois acostamentos que evitam que a borda desmorone.',
  'De ahí para arriba se puede ensanchar hasta unos {max} m; más que eso sólo agrega movimiento de suelo sin aportar seguridad.':
    'Daquilo para cima pode-se alargar até uns {max} m; mais que isso só acrescenta movimento de terra sem trazer segurança.',
  'Muro de {alto} m con material flojo: acequia tiende medio punto más que el mínimo del manual.':
    'Barramento de {alto} m com material solto: acequia abranda meio ponto mais que o mínimo do manual.',
  // ─── 2d-15 · La segunda lectura del agua de ladera ─────────────────
  //
  // `EscurrimientoTabla.tsx` y las cuatro clases de suelo de la tabla 8.3. El
  // escurrimiento es **escoamento**, la lámina **lâmina**, el limo **silte**
  // —de ahí *silto-argiloso*— y el polvoroso **pulverulento**.
  'Segundo método · tabla 8.3': 'Segundo método · tabela 8.3',
  'Otra manera de estimar lo mismo: en vez de un coeficiente de escorrentía, la tabla entra por la lluvia, la evaporación y la clase de suelo, y devuelve un rango.':
    'Outra maneira de estimar o mesmo: em vez de um coeficiente de escoamento, a tabela entra pela chuva, pela evaporação e pela classe de solo, e devolve uma faixa.',
  'Confiabilidad': 'Confiabilidade',
  '{c} de 10 años': '{c} de 10 anos',
  'Escurrimiento anual de {queCapta}': 'Escoamento anual de {queCapta}',
  'm³/año': 'm³/ano',
  '{lo}–{hi}% de la lluvia · {mm} mm de lámina en el punto medio · {ha} ha':
    '{lo}–{hi}% da chuva · {mm} mm de lâmina no ponto médio · {ha} ha',
  'El {metodo} da {m3} m³ y cae dentro de este rango: los dos métodos se dan la razón.':
    'O {metodo} dá {m3} m³ e cai dentro desta faixa: os dois métodos se dão razão.',
  'El {metodo} da {m3} m³, por encima de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.':
    'O {metodo} dá {m3} m³, acima do que a tabela dá. Não quer dizer que um esteja errado: quer dizer que o número ainda não está firme e convém olhar o campo antes de dimensionar a obra.',
  'El {metodo} da {m3} m³, por debajo de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.':
    'O {metodo} dá {m3} m³, abaixo do que a tabela dá. Não quer dizer que um esteja errado: quer dizer que o número ainda não está firme e convém olhar o campo antes de dimensionar a obra.',
  'Arenoso superficial o limo-arcilloso': 'Arenoso superficial ou silto-argiloso',
  'Infiltra bien: es el que menos escurre.': 'Infiltra bem: é o que menos escoa.',
  'Areno-arcilloso': 'Areno-argiloso',
  'Intermedio.': 'Intermediário.',
  'Arcilloso elástico (expansivo)': 'Argiloso elástico (expansivo)',
  'Arcilla que se agrieta al secarse y se hincha al mojarse.':
    'Argila que racha ao secar e incha ao molhar.',
  'Arcilloso inelástico (polvoroso)': 'Argiloso inelástico (pulverulento)',
  'Arcilla que no se agrieta: sella la superficie y es la que más escurre.':
    'Argila que não racha: sela a superfície e é a que mais escoa.',
  // ─── 2d-16 · Dónde no va ─────────────────────────────────────
  //
  // Las exclusiones del emplazamiento: cuánto predio admite construir, qué
  // saca cada regla, los dos controles y los siete párrafos del «por qué». El
  // retiro es **faixa de recuo** —como desde la 2d-11—, el cauce **curso de
  // água**, la vaguada **talvegue**, la napa **lençol**, la servidumbre
  // **servidão** y el acoplado **reboque**.
  'Dónde no va': 'Onde não vai',
  'Hace falta el relieve fino del predio. Se baja solo al prender las curvas de nivel o al calcular la topografía: la grilla del master plan son 10 × 10 celdas y con eso no se puede medir un retiro de diez metros.':
    'Falta o relevo fino da propriedade. Ele é baixado ao ligar as curvas de nível ou ao calcular a topografia: a grade do master plan é de 10 × 10 células, e com isso não se pode medir um recuo de dez metros.',
  'El relieve de este predio tiene menos de veinte nodos con dato: por debajo de eso la acumulación no describe un terreno, describe el recorte.':
    'O relevo desta propriedade tem menos de vinte nós com dado: abaixo disso a acumulação não descreve um terreno, descreve o recorte.',
  'Superficie que admite construir': 'Superfície que admite construir',
  '{libre} de {total} ha': '{libre} de {total} ha',
  'El {pct} % del predio, medido sobre la grilla densa con un paso de *{paso} m*. Son reglas de sí o no, no un puntaje.':
    '{pct} % da propriedade, medido sobre a grade densa com um passo de *{paso} m*. São regras de sim ou não, não uma pontuação.',
  'Este cálculo está corriendo sobre la grilla gruesa, con celdas de *{paso} m*, y el retiro más chico que pide la norma mide {minimo} m: no se puede medir un retiro de diez metros con una regla de {redondo}. Prendé las *curvas de nivel* en el mapa y la app baja el relieve fino; el bloque se recalcula solo.':
    'Este cálculo está rodando sobre a grade grossa, com células de *{paso} m*, e o recuo mais curto que a norma pede mede {minimo} m: não se pode medir um recuo de dez metros com uma régua de {redondo}. Ligue as *curvas de nível* no mapa e o app baixa o relevo fino; o bloco se recalcula sozinho.',
  'Qué saca cada regla': 'O que cada regra tira',
  'Ninguna regla descarta nada en este predio.':
    'Nenhuma regra descarta nada nesta propriedade.',
  'Las dos reglas se pueden cambiar': 'As duas regras podem ser mudadas',
  'Retiro del cauce': 'Recuo do curso de água',
  '{m} m — {para}': '{m} m — {para}',
  'Camino hasta': 'Caminho até',
  '{pct} % (normal)': '{pct} % (normal)',
  '{pct} % (tramos cortos)': '{pct} % (trechos curtos)',
  'Marcá el *punto de acceso* al predio y la regla del camino se prende.':
    'Marque o *ponto de acesso* à propriedade e a regra do caminho se liga.',
  'El criterio no encontró *ningún cauce* acá, así que no hay retiro aplicado. Con la pendiente mediana del predio ({pend} %) harían falta *{ha} ha* de cuenca para que se abra uno. Si hay una zanja o un arroyo a la vista, hay que marcarlo a mano: el umbral describe dónde el flujo concentra lo suficiente para incidir, no dónde hay agua.':
    'O critério não encontrou *nenhum curso de água* aqui, então não há recuo aplicado. Com o declive mediano da propriedade ({pend} %) seriam necessários *{ha} ha* de bacia para que um se abra. Se há uma vala ou um córrego à vista, é preciso marcá-lo à mão: o limiar descreve onde o fluxo concentra o suficiente para incidir, não onde há água.',
  'Ocultar el por qué': 'Ocultar o porquê',
  '¿Por qué estos números y no otros?': 'Por que estes números e não outros?',
  '*Por qué hay un bloque de sí o no.* Un retiro de un curso de agua no es una penalización: es una prohibición. El puntaje del master plan sumaba y restaba y nunca descartaba nada, así que un lugar con buenos bonos se quedaba con la casa aunque estuviera adentro del retiro.':
    '*Por que há um bloco de sim ou não.* Um recuo de um curso de água não é uma penalização: é uma proibição. A pontuação do master plan somava e subtraía e nunca descartava nada, então um lugar com bons bônus ficava com a casa mesmo estando dentro do recuo.',
  '*El retiro no es un número.* Entre el primer escalón y el último hay un factor *{factor}* sobre el mismo arroyo, según para qué se lo ponga: frenar sedimento pide {sedimento} m y dar hábitat a mamíferos grandes pide {fauna} m. Y es *por orilla*: el corredor completo mide el doble. Ahora mismo se está aplicando *{actual} m*, que es el de {para}.':
    '*O recuo não é um número.* Entre o primeiro degrau e o último há um fator *{factor}* sobre o mesmo córrego, conforme para que ele seja posto: frear sedimento pede {sedimento} m e dar hábitat a mamíferos grandes pede {fauna} m. E é *por margem*: o corredor completo mede o dobro. Agora mesmo está sendo aplicado *{actual} m*, que é o de {para}.',
  '*El camino, con el acceso marcado.* Un lugar «sin camino posible» no es uno al que no se llega derecho: es uno al que no se llega *ni dando vueltas* dentro del predio. Sobre un plano uniforme se puede subir en diagonal al 71 % de la pendiente del terreno, y por eso un predio del 14 % es totalmente accesible con el límite del 10 %. Una casa a la que no se puede llegar con un acoplado no está emplazada.':
    '*O caminho, com o acesso marcado.* Um lugar «sem caminho possível» não é um ao qual não se chega em linha reta: é um ao qual não se chega *nem dando voltas* dentro da propriedade. Sobre um plano uniforme pode-se subir em diagonal a 71 % do declive do terreno, e por isso uma propriedade de 14 % é totalmente acessível com o limite de 10 %. Uma casa à qual não se pode chegar com um reboque não está implantada.',
  '*Dónde empieza un cauce.* No por un umbral fijo de acumulación —el que la app usaba es relativo a la celda más cargada de la ventana, así que el mismo arroyo deja de ser arroyo cuando se agranda el recorte— sino por el criterio publicado: el área de aporte por unidad de curva de nivel, por la pendiente al cuadrado, pasando los 200 m. El área que abre un cauce baja con el *cuadrado* de la pendiente.':
    '*Onde começa um curso de água.* Não por um limiar fixo de acumulação —o que o app usava é relativo à célula mais carregada da janela, então o mesmo córrego deixa de ser córrego quando o recorte aumenta— e sim pelo critério publicado: a área de contribuição por unidade de curva de nível, pelo declive ao quadrado, passando dos 200 m. A área que abre um curso de água cai com o *quadrado* do declive.',
  '*La posición en el paisaje.* La fuente pide evitar vaguadas y depresiones y preferir laderas convexas. Dos laderas con *la misma pendiente* se comportan al revés según sean cóncavas o convexas, y una tabla que sólo mira pendiente no puede ver eso. El umbral de clase es la desviación típica del propio índice en este predio, no un número fijo.':
    '*A posição na paisagem.* A fonte pede evitar talvegues e depressões e preferir encostas convexas. Duas encostas com *o mesmo declive* se comportam ao contrário conforme sejam côncavas ou convexas, e uma tabela que só olha o declive não pode ver isso. O limiar de classe é o desvio padrão do próprio índice nesta propriedade, não um número fixo.',
  '*Lo que este bloque no puede resolver.* El retiro necesita metros y la fuente global de relieve da treinta: el borde de la banda tiene una incertidumbre de ±{borde} m, que con un modelo global es más que el propio retiro mínimo. Y la pendiente de camino se juzga con el paso *efectivo* ({efectivo} m), porque el error publicado está en metros y muestrear más fino la misma fuente la empeora en vez de mejorarla. Las dos reglas piden resoluciones opuestas y el mismo modelo no puede dar las dos; donde hay DEM nacional el problema desaparece.':
    '*O que este bloco não pode resolver.* O recuo precisa de metros e a fonte global de relevo dá trinta: a borda da faixa tem uma incerteza de ±{borde} m, que com um modelo global é mais que o próprio recuo mínimo. E o declive de caminho é julgado com o passo *efetivo* ({efectivo} m), porque o erro publicado está em metros e amostrar mais fino a mesma fonte a piora em vez de melhorá-la. As duas regras pedem resoluções opostas e o mesmo modelo não pode dar as duas; onde há DEM nacional o problema desaparece.',
  '*Lo que no mira.* Napa freática, mancha de inundación de un río, amenaza sísmica, estabilidad de ladera, servidumbres, líneas de alta tensión y límites catastrales.':
    '*O que não olha.* Lençol freático, mancha de inundação de um rio, ameaça sísmica, estabilidade de encosta, servidões, linhas de alta tensão e limites cadastrais.',
  'El cauce': 'O curso de água',
  'Retiro del curso de agua': 'Faixa de recuo do curso de água',
  'Posición cóncava': 'Posição côncava',
  'Sin camino posible': 'Sem caminho possível',
  'La norma local manda: los retiros y los límites de camino de este bloque salen de normas técnicas de los Estados Unidos, que son las publicadas con el método a la vista. Donde haya código de edificación, retiro municipal o ley de bosques, esos números reemplazan a estos, que quedan como referencia de orden de magnitud.':
    'A norma local manda: os recuos e os limites de caminho deste bloco saem de normas técnicas dos Estados Unidos, que são as publicadas com o método à vista. Onde houver código de edificação, recuo municipal ou lei de florestas, esses números substituem estes, que ficam como referência de ordem de grandeza.',

  // ─── 2d-17 · La red de servicios ───────────────────
  //
  // Los seis servicios, la traza elegida, el caudal armado con los
  // artefactos y el cálculo hidráulico. El caño es **tubo**, el caudal
  // **vazão**, la traza **traçado**, el predio **propriedade**, la
  // vivienda **moradia** y la canilla **torneira**. El ariete hidráulico
  // se publica en portugués como **carneiro hidráulico**, que no tiene
  // nada que ver con el carnero: es el nombre de la máquina.
  'Servicio': 'Serviço',
  'La red sigue una traza dibujada sobre el mapa. Dibujá el recorrido en la pestaña Caminos.':
    'A rede segue um traçado desenhado sobre o mapa. Desenhe o percurso na aba Caminhos.',
  'Ir a Caminos': 'Ir para Caminhos',
  'Traza de la red': 'Traçado da rede',
  '— Elegí una traza —': '— Escolha um traçado —',
  'Red de {servicio}': 'Rede de {servicio}',
  'Otras trazas del predio': 'Outros traçados da propriedade',
  'Cargando cotas del terreno…': 'Carregando cotas do terreno…',
  'Marcar esta traza como red de {servicio} (se dibuja en su color)':
    'Marcar este traçado como rede de {servicio} (é desenhado na sua cor)',
  'Cargar cotas del DEM': 'Carregar cotas do DEM',
  'Origen: fin → inicio (invertir)': 'Origem: fim → início (inverter)',
  'Origen: inicio → fin (invertir)': 'Origem: início → fim (inverter)',
  'Sólo trazado': 'Somente traçado',
  '*{largo} m* de recorrido · desnivel {desnivel} m.':
    '*{largo} m* de percurso · desnível {desnivel} m.',
  '*{largo} m* de recorrido.': '*{largo} m* de percurso.',
  '¿Cuánta agua pide la red?': 'Quanta água a rede pede?',
  'Por artefactos': 'Por aparelhos',
  'A mano': 'À mão',
  'Este número es el que *circula por el caño*: el caudal de diseño, no lo que entrega la fuente. Si no sabés cuánto poner, armalo con los artefactos.':
    'Este número é o que *circula pelo tubo*: a vazão de projeto, não o que a fonte entrega. Se não sabe quanto colocar, monte-o com os aparelhos.',
  'Sumar el sector de riego ya calculado: *{nombre}*, {ls} L/s continuos.':
    'Somar o setor de irrigação já calculado: *{nombre}*, {ls} L/s contínuos.',
  '¿A cuántas viviendas *iguales* sirve esta red?':
    'A quantas moradias *iguais* esta rede serve?',
  'La lista de arriba es la de *una* vivienda. Si la red alimenta un loteo, cabañas o las casas del personal, acá va cuántas hay: diez casas no piden diez veces una, porque no tienen el pico a la misma hora. Es el mismo argumento que adentro de cada casa, un nivel más arriba.':
    'A lista de cima é a de *uma* moradia. Se a rede alimenta um loteamento, chalés ou as casas dos funcionários, aqui vai quantas são: dez casas não pedem dez vezes uma, porque não têm o pico na mesma hora. É o mesmo argumento de dentro de cada casa, um nível acima.',
  'Sumá lo que va a colgar de esta red y la app calcula el caudal.':
    'Some o que vai pendurar nesta rede e o app calcula a vazão.',
  'Los sectores de riego se cargan en la pestaña Riego.':
    'Os setores de irrigação são carregados na aba Irrigação.',
  'Material': 'Material',
  '{material} (C={c})': '{material} (C={c})',
  'Diámetro nominal': 'Diâmetro nominal',
  '{etiqueta} · int {mm} mm': '{etiqueta} · int {mm} mm',
  'Carga en origen (m)': 'Carga na origem (m)',
  'Pérdidas locales (%)': 'Perdas localizadas (%)',
  'Presión mínima en el extremo (m.c.a.)': 'Pressão mínima na extremidade (m.c.a.)',
  '{mca} m.c.a.': '{mca} m.c.a.',
  '— la pide {artefacto}, que es lo más exigente de la lista.':
    '— é pedida por {artefacto}, o mais exigente da lista.',
  'Elegí una traza y cargá sus cotas para calcular.':
    'Escolha um traçado e carregue suas cotas para calcular.',
  'Agregá al menos un artefacto.': 'Acrescente ao menos um aparelho.',
  'Ingresá un caudal mayor a cero.': 'Informe uma vazão maior que zero.',
  'Presión en extremo': 'Pressão na extremidade',
  'Presión mínima': 'Pressão mínima',
  'Velocidad': 'Velocidade',
  'Pérdida de carga': 'Perda de carga',
  'Estática máx.': 'Estática máx.',
  'para clase de caño': 'para a classe do tubo',
  'Caño recomendado': 'Tubo recomendado',
  '¿Qué diámetro comprar?': 'Que diâmetro comprar?',
  'Para {presion} m.c.a. en el extremo con {caudal} L/s, el mínimo comercial es *DN {dn}* ({velocidad} m/s, presión final {final} m).':
    'Para {presion} m.c.a. na extremidade com {caudal} L/s, o mínimo comercial é *DN {dn}* ({velocidad} m/s, pressão final {final} m).',
  'Ningún diámetro comercial alcanza {presion} m.c.a. sin superar 2 m/s. Necesitás más carga (tanque más alto o bombeo) o dividir el caudal.':
    'Nenhum diâmetro comercial alcança {presion} m.c.a. sem passar de 2 m/s. Você precisa de mais carga (caixa mais alta ou bombeamento) ou dividir a vazão.',
  'Bombeo (si hiciera falta subir el agua)': 'Bombeamento (se fosse preciso subir a água)',
  'Altura dinámica (TDH)': 'Altura dinâmica (TDH)',
  'subida + fricción + presión': 'subida + atrito + pressão',
  'Potencia eléctrica': 'Potência elétrica',
  '≈ {hp} HP': '≈ {hp} HP',
  'Energía diaria': 'Energia diária',
  'a 6 h/día': 'a 6 h/dia',
  'Solar FV': 'Solar FV',
  '~5 h sol pico': '~5 h de sol pleno',
  'η bomba 60% × motor 90%. Referencia para bomba centrífuga / solar; para ariete o sifón el criterio cambia.':
    'η bomba 60% × motor 90%. Referência para bomba centrífuga / solar; para carneiro hidráulico ou sifão o critério muda.',
  'Hazen-Williams (C={c}) · cotas del DEM · valores orientativos de diseño preliminar.':
    'Hazen-Williams (C={c}) · cotas do DEM · valores orientativos de projeto preliminar.',
  'Perfil insuficiente para calcular.': 'Perfil insuficiente para calcular.',
  '{cuantos} conectados': '{cuantos} conectados',
  'ninguno': 'nenhum',
  '{lh} L/h': '{lh} L/h',
  '{ls} L/s': '{ls} L/s',
  ' · continuo': ' · contínuo',
  ' · {ug} UG': ' · {ug} UG',
  ' · {mca} m.c.a.': ' · {mca} m.c.a.',
  'Coeficiente entre viviendas': 'Coeficiente entre moradias',
  '→ {cuantas} viviendas equivalentes': '→ {cuantas} moradias equivalentes',
  'Caudal de la red del conjunto': 'Vazão da rede do conjunto',
  '(sin descontar: {ls})': '(sem descontar: {ls})',
  'La fórmula sola da {crudo} y el piso publicado es {piso}: se usa el piso. La fórmula tiende a 0,10 cuando el conjunto crece, así que por abajo se escapa del rango en el que la publicaron, y el error va para el lado del caño chico.':
    'A fórmula sozinha dá {crudo} e o piso publicado é {piso}: usa-se o piso. A fórmula tende a 0,10 quando o conjunto cresce, então por baixo ela escapa da faixa em que foi publicada, e o erro vai para o lado do tubo pequeno.',
  'Kv = (19 + N) / (10·(N + 1)), acotado a {piso}. Se aplica *encima* de la simultaneidad de los artefactos de cada vivienda, no en su lugar. Las viviendas tienen que ser del mismo tipo: ocho cabañas más la casa principal son dos conjuntos y no uno de nueve. Fuente: {fuente}.':
    'Kv = (19 + N) / (10·(N + 1)), limitado a {piso}. Aplica-se *acima* da simultaneidade dos aparelhos de cada moradia, não no lugar dela. As moradias têm que ser do mesmo tipo: oito chalés mais a casa principal são dois conjuntos e não um de nove. Fonte: {fuente}.',
  'Todas las llaves abiertas': 'Todas as torneiras abertas',
  '{lmin} L/min': '{lmin} L/min',
  'Caudal de diseño del caño': 'Vazão de projeto do tubo',
  'ocultar': 'ocultar',
  'por qué no se suma todo': 'por que não se soma tudo',
  'El caño no se dimensiona por la suma de todas las canillas: la probabilidad de que se abran todas en el mismo segundo es ínfima, y ese caño sería caro, pesado y tan lento por dentro que sedimenta. Se dimensiona por el caudal que sí tiene chance de darse.':
    'O tubo não é dimensionado pela soma de todas as torneiras: a probabilidade de que todas se abram no mesmo segundo é ínfima, e esse tubo seria caro, pesado e tão lento por dentro que sedimenta. Dimensiona-se pela vazão que de fato tem chance de ocorrer.',
  '*Hunter* (unidades de gasto): {ug} UG de {cuantos} artefactos intermitentes → {ls} L/s.':
    '*Hunter* (unidades de consumo): {ug} UG de {cuantos} aparelhos intermitentes → {ls} L/s.',
  '*K = 1/√(n−1)* sobre los caudales instantáneos → {raiz} L/s, y {mayorada} L/s con la mayoración de hora punta. Se muestran para contrastar; el diseño toma el de Hunter. Los dos números están porque las dos fuentes que publican esta fórmula no coinciden: una pide aumentar el resultado un {pct} % como factor de seguridad para las horas punta y la otra publica la misma expresión sin mayoración ninguna.':
    '*K = 1/√(n−1)* sobre as vazões instantâneas → {raiz} L/s, e {mayorada} L/s com a majoração de hora de pico. São mostrados para contrastar; o projeto toma o de Hunter. Os dois números estão aí porque as duas fontes que publicam esta fórmula não coincidem: uma pede aumentar o resultado em {pct} % como fator de segurança para as horas de pico e a outra publica a mesma expressão sem majoração nenhuma.',
  '*Kv entre viviendas*: {cuantas} viviendas iguales valen {equivalentes} a la hora de dimensionar. Es una segunda simultaneidad, arriba de la de los artefactos: la de abajo dice que no se abren todas las canillas de una casa, ésta dice que no todas las casas tienen el pico a la misma hora.':
    '*Kv entre moradias*: {cuantas} moradias iguais valem {equivalentes} na hora de dimensionar. É uma segunda simultaneidade, acima da dos aparelhos: a de baixo diz que não se abrem todas as torneiras de uma casa, esta diz que não todas as casas têm o pico na mesma hora.',
  '*Consumo continuo* (riego, llenado de tanque): {ls} L/s, se suma entero — mientras corre, corre.':
    '*Consumo contínuo* (irrigação, enchimento de caixa): {ls} L/s, soma-se inteiro — enquanto corre, corre.',
  'Fuente: Hunter, «Methods for Estimating Loads in Plumbing Systems», NBS BMS65 (1940), base de los códigos de instalaciones sanitarias. El coeficiente de simultaneidad de artefactos es NF P 41-201; el de entre viviendas, {fuente}.':
    'Fonte: Hunter, «Methods for Estimating Loads in Plumbing Systems», NBS BMS65 (1940), base dos códigos de instalações hidrossanitárias. O coeficiente de simultaneidade de aparelhos é NF P 41-201; o de entre moradias, {fuente}.',
  'Línea piezométrica (azul) sobre el terreno (marrón)':
    'Linha piezométrica (azul) sobre o terreno (marrom)',
  'Agua': 'Água',
  'Se dimensiona: caudal de diseño, diámetro, presión y bombeo.':
    'Dimensiona-se: vazão de projeto, diâmetro, pressão e bombeamento.',
  'Igual que el agua, pero el consumo es continuo mientras dura el turno.':
    'Igual à água, mas o consumo é contínuo enquanto dura o turno.',
  'Gas': 'Gás',
  'Se traza y se mide el recorrido. El dimensionado de gas se rige por otra norma y no lo calculamos.':
    'Traça-se e mede-se o percurso. O dimensionamento de gás segue outra norma e não o calculamos.',
  'Electricidad': 'Eletricidade',
  'Se traza y se mide el recorrido, útil para presupuestar zanja y cable.':
    'Traça-se e mede-se o percurso, útil para orçar vala e cabo.',
  'Cloacas / efluentes': 'Esgoto / efluentes',
  'Se traza y se mide. Escurre por gravedad: lo que manda es la pendiente del terreno, no la presión.':
    'Traça-se e mede-se. Escoa por gravidade: o que manda é o declive do terreno, não a pressão.',
  'Datos / teléfono': 'Dados / telefone',
  'Se traza y se mide el recorrido.': 'Traça-se e mede-se o percurso.',
  'Uso doméstico': 'Uso doméstico',

  // ─── 2d-18 · El análisis de suelo ───────────────────
  //
  // Los números del suelo, la textura, el perfil, la roca de abajo y el
  // «por qué este suelo es así». El suelo es **solo**, la arcilla
  // **argila**, el limo **silte** —como desde la 2d-15—, la arena
  // **areia**, la capa **camada**, el agua útil **água disponível**, la
  // escorrentía **escoamento**, el anegamiento **encharcamento**, el
  // material parental **material de origem**, la siembra directa
  // **plantio direto**, el monte **mata** y la calicata **trincheira**.
  // La meteorización se publica como **intemperismo**, y el encalado
  // como **calagem**.
  //
  // Las doce clases del triángulo textural del USDA llevan los nombres
  // con los que las publica Embrapa Solos y el Manual Técnico de
  // Pedología del IBGE —areia franca, franco-siltosa,
  // franco-argilo-arenosa—: es nomenclatura del oficio y no una
  // traducción libre. La **clave** de cada una sigue siendo el id con el
  // que `lib/usle.ts` indexa la erodabilidad K, que no se toca.
  'Análisis de suelo': 'Análise de solo',
  'Agregá mojones al terreno para analizar su suelo.':
    'Acrescente marcos ao terreno para analisar o seu solo.',
  'Centroide del predio': 'Centroide da propriedade',
  'Piso global: ISRIC SoilGrids v2.0, grilla de {paso}; donde hay relevamiento nacional de campo se usa ése. Valores orientativos — no reemplazan análisis de laboratorio.':
    'Piso global: ISRIC SoilGrids v2.0, grade de {paso}; onde houver levantamento nacional de campo usa-se esse. Valores orientativos — não substituem análise de laboratório.',
  'Consultando SoilGrids…': 'Consultando o SoilGrids…',
  'Actualizar datos': 'Atualizar dados',
  'Analizar suelo': 'Analisar o solo',
  'pH': 'pH',
  'Carbono org.': 'Carbono org.',
  'Fertilidad': 'Fertilidade',
  'Densidad ap.': 'Densidade ap.',
  'Textura del suelo': 'Textura do solo',
  'Arcilla': 'Argila',
  'Limo': 'Silte',
  'Arena': 'Areia',
  'Nitrógeno total': 'Nitrogênio total',
  'Nivel adecuado': 'Nível adequado',
  'Nivel medio — incorporar leguminosas': 'Nível médio — incorporar leguminosas',
  'Nivel bajo — enriquecer con N orgánico': 'Nível baixo — enriquecer com N orgânico',
  'Turba: no drenar': 'Turfa: não drenar',
  'Suelo orgánico': 'Solo orgânico',
  'Suelo expansivo': 'Solo expansivo',
  'Puede ser suelo expansivo': 'Pode ser solo expansivo',
  'Con el clima del predio esta pantalla puede explicar *por qué* el suelo es así: por qué tiene ese pH, esa textura y esa materia orgánica.':
    'Com o clima da propriedade esta tela pode explicar *por que* o solo é assim: por que tem esse pH, essa textura e essa matéria orgânica.',
  'Agua útil disponible': 'Água disponível no solo',
  '0–100 cm · zona radicular': '0–100 cm · zona radicular',
  '0–200 cm · perfil total': '0–200 cm · perfil total',
  'Grupo hidrológico (SCS)': 'Grupo hidrológico (SCS)',
  'Infiltración {clase}': 'Infiltração {clase}',
  'Ksat mín {ksat} mm/h · capa {capa}': 'Ksat mín {ksat} mm/h · camada {capa}',
  'CN referencia (pastura en buen estado): *{cn}* — base para cálculo de escorrentía y diseño hidrológico.':
    'CN de referência (pastagem em boas condições): *{cn}* — base para o cálculo de escoamento e o projeto hidrológico.',
  'Recomendaciones': 'Recomendações',
  'Lo que haría este clima': 'O que este clima faria',
  'Lo que mide el predio': 'O que a propriedade mede',
  'Coinciden: acá el clima alcanza para explicar el número.':
    'Coincidem: aqui o clima basta para explicar o número.',
  'En este régimen el clima no permite predecir esta propiedad, así que no se predice.':
    'Neste regime o clima não permite prever esta propriedade, então não se prevê.',
  'No coinciden, y ahí está lo interesante.': 'Não coincidem, e aí está o interessante.',
  'La roca de abajo': 'A rocha de baixo',
  'entre {desde} y {hasta} millones de años': 'entre {desde} e {hasta} milhões de anos',
  'edad no declarada por el mapa': 'idade não declarada pelo mapa',
  'El mapa nombra la unidad pero no alcanza a decir de qué familia de roca es, así que no se anuncia ninguna herencia. Queda el nombre, que sirve para buscarlo.':
    'O mapa nomeia a unidade mas não chega a dizer de que família de rocha ela é, então não se anuncia nenhuma herança. Fica o nome, que serve para procurá-lo.',
  'En este mapa el polígono promedio cubre *{km2} km²*, unos {lado} km de lado.':
    'Neste mapa o polígono médio cobre *{km2} km²*, uns {lado} km de lado.',
  'Esto es la roca de base, no necesariamente el material del suelo.':
    'Esta é a rocha de base, não necessariamente o material do solo.',
  'Ver la descripción del mapa original': 'Ver a descrição do mapa original',
  'Cerrar la descripción': 'Fechar a descrição',
  '{mapa} · {cita} — vía {fuente}, {licencia}.': '{mapa} · {cita} — via {fuente}, {licencia}.',
  'Por qué este suelo es así': 'Por que este solo é assim',
  'Un suelo es el resultado de cinco factores: clima, organismos, relieve, material parental y tiempo (Jenny, 1941). De los cinco, acequia conoce bien uno —el clima—, así que *no explica: predice y compara*. Dice qué suelo haría este clima, muestra el que hay, y cuando no coinciden nombra a los sospechosos.':
    'Um solo é o resultado de cinco fatores: clima, organismos, relevo, material de origem e tempo (Jenny, 1941). Dos cinco, acequia conhece bem um —o clima—, então *não explica: prevê e compara*. Diz que solo este clima faria, mostra o que há, e quando não coincidem nomeia os suspeitos.',
  'Agua · P/ETP': 'Água · P/ETP',
  'Calor · media anual': 'Calor · média anual',
  '{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · Köppen {koppen} · {intensidad}.':
    '{lluvia} mm de chuva contra {etp} mm que o sol e o ar podem evaporar · Köppen {koppen} · {intensidad}.',
  '{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · {intensidad}.':
    '{lluvia} mm de chuva contra {etp} mm que o sol e o ar podem evaporar · {intensidad}.',
  '*La arcilla bajó.* La capa {capa} tiene {razon} veces la arcilla de la superficie. Eso es el agua arrastrando arcilla hacia abajo durante mucho tiempo, y donde se deposita arma una capa más pesada que frena el agua y las raíces.':
    '*A argila desceu.* A camada {capa} tem {razon} vezes a argila da superfície. Isso é a água arrastando argila para baixo durante muito tempo, e onde ela se deposita forma uma camada mais pesada que freia a água e as raízes.',
  'Es una sospecha, no un diagnóstico.': 'É uma suspeita, não um diagnóstico.',
  'El criterio del horizonte argílico de la taxonomía del USDA pide un aumento de al menos 1,2× y que ocurra dentro de 30 cm verticales, sobre horizontes descriptos a campo. Acá se compara entre las seis profundidades fijas de la fuente, que ya vienen suavizadas. Confirmarlo requiere abrir una calicata.':
    'O critério do horizonte argílico da taxonomia do USDA pede um aumento de ao menos 1,2× e que ocorra dentro de 30 cm verticais, sobre horizontes descritos a campo. Aqui se compara entre as seis profundidades fixas da fonte, que já vêm suavizadas. Confirmá-lo exige abrir uma trincheira.',
  'La vida del suelo: {regimen}': 'A vida do solo: {regimen}',
  'A esta temperatura la materia orgánica se descompone *{min}× a {max}×* respecto de un sitio de 10 °C.':
    'A esta temperatura a matéria orgânica se decompõe *{min}× a {max}×* em relação a um sítio de 10 °C.',
  'La banda es ancha a propósito.': 'A faixa é larga de propósito.',
  'La descomposición aproximadamente se duplica cada 10 °C, pero el factor exacto (Q10) está entre 1,5 y 2,5 según el sustrato y el sitio, y además baja a temperaturas altas. Un solo número acá sería precisión falsa: se informan los dos extremos.':
    'A decomposição aproximadamente dobra a cada 10 °C, mas o fator exato (Q10) está entre 1,5 e 2,5 segundo o substrato e o sítio, e além disso cai em temperaturas altas. Um único número aqui seria precisão falsa: informam-se os dois extremos.',
  'Este suelo lo construyó el monte': 'Este solo foi construído pela mata',
  'Este suelo lo construyó el pasto': 'Este solo foi construído pelo pasto',
  'Este suelo lo construyó un matorral de raíz profunda':
    'Este solo foi construído por uma vegetação arbustiva de raiz profunda',
  'Este suelo lo construyó algo que no es la vegetación de arriba':
    'Este solo foi construído por algo que não é a vegetação de cima',
  'Carbono en los primeros 20 cm': 'Carbono nos primeiros 20 cm',
  'del primer metro': 'do primeiro metro',
  'Stock 0–100 cm': 'Estoque 0–100 cm',
  'de carbono orgánico': 'de carbono orgânico',
  'La referencia son 2.700 perfiles, no este predio.':
    'A referência são 2.700 perfis, não esta propriedade.',
  'Jobbágy y Jackson (2000) midieron que del carbono del primer metro está en los primeros 20 cm cerca del 50 % en bosques, el 42 % en pastizales y el 33 % en matorrales. Acá se compara contra esos valores. La distribución dice quién puso el carbono, no qué especie había: un suelo arado durante décadas puede haber perdido la firma original.':
    'Jobbágy e Jackson (2000) mediram que do carbono do primeiro metro está nos primeiros 20 cm cerca de 50 % em florestas, 42 % em campos e 33 % em arbustais. Aqui se compara contra esses valores. A distribuição diz quem pôs o carbono, não que espécie havia: um solo arado durante décadas pode ter perdido a assinatura original.',
  'Ver las fuentes de esta sección': 'Ver as fontes desta seção',
  'Cerrar las fuentes': 'Fechar as fontes',
  'Perfil del suelo · 0–200 cm': 'Perfil do solo · 0–200 cm',
  'Franja izquierda a escala de profundidad (cm). Color por textura; mm = agua útil de cada capa.':
    'Faixa da esquerda em escala de profundidade (cm). Cor por textura; mm = água disponível de cada camada.',
  'Baja': 'Baixa',
  'Poca reserva de agua en el suelo. Riego frecuente y en dosis chicas; priorizar materia orgánica y mulching para aumentar retención.':
    'Pouca reserva de água no solo. Irrigação frequente e em doses pequenas; priorizar matéria orgânica e cobertura morta para aumentar a retenção.',
  'Moderada': 'Moderada',
  'Reserva de agua media. Permite intervalos de riego razonables; cobertura para reducir evaporación.':
    'Reserva de água média. Permite intervalos de irrigação razoáveis; cobertura para reduzir a evaporação.',
  'Alta': 'Alta',
  'Buena reserva de agua útil. Tolera períodos secos más largos entre riegos o lluvias.':
    'Boa reserva de água disponível. Tolera períodos secos mais longos entre irrigações ou chuvas.',
  'Muy alta': 'Muito alta',
  'Suelos arenosos, drenaje libre. Escasa escorrentía, mucha infiltración.':
    'Solos arenosos, drenagem livre. Escoamento escasso, muita infiltração.',
  'Suelos franco-arenosos. Infiltración moderada, escorrentía baja-media.':
    'Solos franco-arenosos. Infiltração moderada, escoamento baixo-médio.',
  'Lenta': 'Lenta',
  'Suelos franco-arcillosos. Infiltración lenta, escorrentía apreciable.':
    'Solos franco-argilosos. Infiltração lenta, escoamento apreciável.',
  'Muy lenta': 'Muito lenta',
  'Suelos arcillosos/expansivos. Poca infiltración, alta escorrentía y anegamiento.':
    'Solos argilosos/expansivos. Pouca infiltração, escoamento alto e encharcamento.',
  'Extremadamente ácido': 'Extremamente ácido',
  'Toxicidad severa por Al y Mn. Requiere encalado urgente.':
    'Toxicidade severa por Al e Mn. Requer calagem urgente.',
  'Muy ácido': 'Muito ácido',
  'Posible toxicidad por Al. Encalar para subir a 6.0–6.5.':
    'Possível toxicidade por Al. Fazer calagem para subir a 6.0–6.5.',
  'Ácido': 'Ácido',
  'Aceptable para muchos cultivos. Monitorear micronutrientes.':
    'Aceitável para muitas culturas. Monitorar os micronutrientes.',
  'Neutro': 'Neutro',
  'Óptimo para la gran mayoría de cultivos.': 'Ótimo para a grande maioria das culturas.',
  'Levemente alcalino': 'Levemente alcalino',
  'Buen rango. Atención a disponibilidad de Zn, Fe y Mn.':
    'Boa faixa. Atenção à disponibilidade de Zn, Fe e Mn.',
  'Alcalino': 'Alcalino',
  'Puede limitar micronutrientes. Enmiendas con azufre o materia org.':
    'Pode limitar os micronutrientes. Corretivos com enxofre ou matéria org.',
  'Muy alcalino': 'Muito alcalino',
  'Riesgo de sodicidad. Consultar especialista.':
    'Risco de sodicidade. Consultar um especialista.',
  'Muy bajo': 'Muito baixo',
  'Suelo muy degradado. Prioridad: abonos verdes, compost, mulching.':
    'Solo muito degradado. Prioridade: adubos verdes, composto, cobertura morta.',
  'Bajo MO. Incorporar compost, coberturas y evitar labranza excesiva.':
    'MO baixa. Incorporar composto, coberturas e evitar o preparo excessivo do solo.',
  'Nivel aceptable. Mantener con coberturas y aporte orgánico anual.':
    'Nível aceitável. Manter com coberturas e aporte orgânico anual.',
  'Buen nivel de MO. Indica suelo con actividad biológica activa.':
    'Bom nível de MO. Indica solo com atividade biológica ativa.',
  'Excelente. Suelo posiblemente con historial de siembra directa o monte.':
    'Excelente. Solo possivelmente com histórico de plantio direto ou mata.',
  'Alta permeabilidad, baja retención de agua y nutrientes. Riego frecuente necesario.':
    'Alta permeabilidade, baixa retenção de água e nutrientes. Irrigação frequente necessária.',
  'Alta retención de agua. Riesgo de compactación y anegamiento. Drenar y esponjar.':
    'Alta retenção de água. Risco de compactação e encharcamento. Drenar e descompactar.',
  'Buena estructura. Equilibrio entre retención de agua, drenaje y aireación.':
    'Boa estrutura. Equilíbrio entre retenção de água, drenagem e aeração.',
  'Condiciones favorables. Mantener prácticas actuales.':
    'Condições favoráveis. Manter as práticas atuais.',
  'Media': 'Média',
  'Potencial productivo con manejo orgánico y correcciones puntuales.':
    'Potencial produtivo com manejo orgânico e correções pontuais.',
  'Suelo degradado o con limitaciones. Trabajo de restauración ecosistémica necesario.':
    'Solo degradado ou com limitações. Trabalho de restauração ecossistêmica necessário.',
  'Encalar con calcita o dolomita para subir pH a 6.0–6.5.':
    'Fazer calagem com calcita ou dolomita para subir o pH a 6.0–6.5.',
  'Aplicar azufre elemental o materia orgánica ácida para bajar pH.':
    'Aplicar enxofre elementar ou matéria orgânica ácida para baixar o pH.',
  'Incorporar compost maduro, abonos verdes y coberturas permanentes.':
    'Incorporar composto maduro, adubos verdes e coberturas permanentes.',
  'Aumentar materia orgánica para mejorar retención de agua.':
    'Aumentar a matéria orgânica para melhorar a retenção de água.',
  'Subsolado o biofumigación para romper piso de arado. Evitar labranza en húmedo.':
    'Subsolagem ou biofumigação para romper a camada compactada. Evitar o preparo do solo em condição úmida.',
  'Incorporar leguminosas fijadoras de N₂ (abono verde o consociación).':
    'Incorporar leguminosas fixadoras de N₂ (adubo verde ou consórcio).',
  'Suelo en buen estado. Mantener coberturas y aporte orgánico anual.':
    'Solo em bom estado. Manter coberturas e aporte orgânico anual.',
  'Arenoso': 'Areia',
  'Arenoso-franco': 'Areia franca',
  'Franco-arenoso': 'Franco-arenosa',
  'Franco': 'Franca',
  'Franco-limoso': 'Franco-siltosa',
  'Limoso': 'Silte',
  'Franco-arcillo-arenoso': 'Franco-argilo-arenosa',
  'Franco-arcilloso': 'Franco-argilosa',
  'Franco-arcillo-limoso': 'Franco-argilo-siltosa',
  'Arcillo-arenoso': 'Argila arenosa',
  'Arcillo-limoso': 'Argila siltosa',
  'Arcilloso': 'Argila',
  'Sin dato': 'Sem dado',
  'Sobra agua: el perfil se lava': 'Sobra água: o perfil se lava',
  'Lluvia y evaporación empatadas': 'Chuva e evaporação empatadas',
  'Falta agua: el perfil acumula': 'Falta água: o perfil acumula',
  'Frío (media < 8 °C)': 'Frio (média < 8 °C)',
  'Templado (8–15 °C)': 'Temperado (8–15 °C)',
  'Cálido (15–22 °C)': 'Quente (15–22 °C)',
  'Muy cálido (> 22 °C)': 'Muito quente (> 22 °C)',
  'Meteorización débil': 'Intemperismo fraco',
  'Meteorización moderada': 'Intemperismo moderado',
  'Meteorización intensa': 'Intemperismo intenso',
  'Lenta y acumuladora': 'Lenta e acumuladora',
  'Rápida y voraz': 'Rápida e voraz',
  'Estacional y equilibrada': 'Estacional e equilibrada',
  'Activa la mayor parte del año': 'Ativa a maior parte do ano',
  'El marco de los cinco factores': 'O marco dos cinco fatores',
  'Lavado, carbonato y lluvia': 'Lavagem, carbonato e chuva',
  'Clases de aridez P/ETP': 'Classes de aridez P/ETP',
  'Cortes de régimen térmico': 'Cortes de regime térmico',
  'Velocidad de descomposición con la temperatura':
    'Velocidade de decomposição com a temperatura',
  'Óptimo de humedad para la actividad microbiana':
    'Ótimo de umidade para a atividade microbiana',
  'La descarga de nutrientes al rehumedecer un suelo seco':
    'A descarga de nutrientes ao reumedecer um solo seco',
  'Distribución vertical del carbono según la vegetación':
    'Distribuição vertical do carbono segundo a vegetação',
  'Esto es la roca de base, y la roca de base no siempre es el material sobre el que se formó el suelo. En la mayor parte de la tierra agrícola del mundo el suelo se hizo sobre un depósito superficial —loess, aluvión, coluvio, till glaciario, ceniza volcánica— que los mapas de roca de base no muestran. La pampa es el ejemplo de manual: abajo hay sedimentos cenozoicos, y el suelo se formó sobre loess soplado por el viento, que es otra cosa. Leelo como una pista fuerte sobre lo que el suelo puede haber heredado, no como el material parental confirmado.':
    'Esta é a rocha de base, e a rocha de base não é sempre o material sobre o qual o solo se formou. Na maior parte da terra agrícola do mundo o solo se fez sobre um depósito superficial —loess, alúvio, colúvio, till glacial, cinza vulcânica— que os mapas de rocha de base não mostram. A pampa é o exemplo de manual: embaixo há sedimentos cenozoicos, e o solo se formou sobre loess soprado pelo vento, que é outra coisa. Leia como uma pista forte sobre o que o solo pode ter herdado, não como o material de origem confirmado.',
  'El detalle del mapa alcanza para hablar del predio.':
    'O detalhe do mapa basta para falar da propriedade.',
  'El mapa describe la comarca, no el predio: adentro de este polígono puede haber más de una roca.':
    'O mapa descreve as redondezas, não a propriedade: dentro deste polígono pode haver mais de uma rocha.',
  'El mapa describe una región entera. Tomalo como el encuadre geológico de la zona, no como la roca de este campo.':
    'O mapa descreve uma região inteira. Tome como o enquadramento geológico da zona, não como a rocha deste campo.',
  'Macrostrat — compilación de mapas geológicos': 'Macrostrat — compilação de mapas geológicos',
  'Geología: Macrostrat (macrostrat.org), CC BY 4.0, y el mapa fuente citado en cada unidad':
    'Geologia: Macrostrat (macrostrat.org), CC BY 4.0, e o mapa fonte citado em cada unidade',
  'CC BY 4.0, declarada por la propia API en el campo `license` de cada respuesta':
    'CC BY 4.0, declarada pela própria API no campo `license` de cada resposta',
  // ─── 2d-19 · La cuenca de aporte ────────────────────────────────────────
  //
  // El vocabulario de la hidrología de cuenca, que es el que ya venía fijado
  // en las rebanadas del agua: la cuenca es **bacia**, el vertedero
  // **vertedouro**, la escorrentía **escoamento**, el caudal **vazão**, la
  // divisoria **o divisor de águas** y aguas-arriba **a montante**. Dos que
  // aparecen por primera vez acá: la ráfaga de diseño es una **rajada**, y la
  // curva número se publica en Brasil como **Curva-Número (CN)**.
  //
  // **«3 · Agua» no se traduce adentro de la oración del archivo**, y es a
  // propósito: ahí no es el rótulo del riel —que sí se traduce y dice
  // «3 · Água»— sino el nombre de la carpeta que queda escrita en el proyecto
  // y sale en el DXF. Prometer una carpeta «Água» que después se llama
  // «Agua» es el mismo error que el aviso de restaurar carpetas tiene
  // prohibido por un test aparte.
  'Necesitás el relieve cargado. Andá a Topografía y generá la grilla de elevación.':
    'Você precisa do relevo carregado. Vá a Topografia e gere a grade de elevação.',
  'Calculando cuenca…': 'Calculando a bacia…',
  'Hacé clic en el punto de salida…': 'Clique no ponto de saída…',
  'Marcar otra salida': 'Marcar outra saída',
  'Marcar punto de salida': 'Marcar o ponto de saída',
  'Marcá dónde cierra la cuenca (donde iría la represa o el cruce de camino). El clic se ajusta al cauce más cercano y sube hasta la divisoria, aunque pase los límites del terreno.':
    'Marque onde a bacia fecha (onde iria a barragem ou o cruzamento da estrada). O clique se ajusta ao canal mais próximo e sobe até o divisor de águas, mesmo que passe os limites do terreno.',
  'Borrar cuenca': 'Apagar a bacia',

  // La cuenca puesta a mano, desde un polígono dibujado.
  'Dibujá un polígono con la herramienta de dibujo (o editá la calculada) y elegilo acá para usarlo como cuenca.':
    'Desenhe um polígono com a ferramenta de desenho (ou edite a calculada) e escolha-o aqui para usá-lo como bacia.',
  'Elegí un polígono dibujado…': 'Escolha um polígono desenhado…',
  'Usar como cuenca de aporte': 'Usar como bacia de contribuição',
  'Editar la cuenca calculada (pasa a polígono editable)':
    'Editar a bacia calculada (passa a polígono editável)',

  // El archivo de cuencas.
  'Cuencas archivadas ({n})': 'Bacias arquivadas ({n})',
  '{area} ha · pico {pico} m³/s · vertedero {vertedero} m':
    '{area} ha · pico {pico} m³/s · vertedouro {vertedero} m',
  '{mm} mm · CN según {cobertura} (grupo {grupo})':
    '{mm} mm · CN segundo {cobertura} (grupo {grupo})',
  ' · acotada al terreno': ' · limitada ao terreno',
  'Se dibujan todas juntas en el mapa. El ojo, el nombre y la carpeta se manejan desde *Capas*.':
    'Todas são desenhadas juntas no mapa. O olho, o nome e a pasta se manejam em *Camadas*.',

  // La geometría de la cuenca y la extensión hasta la divisoria.
  'Recorrido de flujo': 'Percurso do fluxo',
  'Desnivel': 'Desnível',
  'Pendiente media': 'Declive médio',
  'Extender hasta la divisoria real': 'Estender até o divisor de águas real',
  'Cuenca completa hasta la divisoria. Puede exceder el terreno.':
    'Bacia completa até o divisor de águas. Pode exceder o terreno.',
  'Acotada al terreno. Extendé si querés el aporte de toda la cuenca aguas-arriba.':
    'Limitada ao terreno. Estenda se quiser a contribuição de toda a bacia a montante.',

  // La tormenta y los desplegables que pisan el motor compartido.
  'El vertedero se dimensiona con el evento raro: T50 o T100 si abajo hay gente o camino.':
    'O vertedouro se dimensiona com o evento raro: T50 ou T100 se abaixo há gente ou estrada.',
  'Cobertura del suelo': 'Cobertura do solo',
  'Grupo hidrológico': 'Grupo hidrológico',
  ' (suelo)': ' (solo)',
  'Tormenta diseño (mm)': 'Tormenta de projeto (mm)',
  'Carga s/ vertedero (m)': 'Carga s/ vertedouro (m)',
  'Tormenta autocompletada con el T10 de Clima → Extremos ({mm} mm). Podés poner el T100 para el evento extremo.':
    'Tormenta preenchida com o T10 de Clima → Extremos ({mm} mm). Você pode pôr o T100 para o evento extremo.',

  // Las diez coberturas de la tabla 9-1 del NEH-630, con las que se elige el
  // CN a mano. El `id` de cada una no se toca: es con el que la app indexa el
  // CN y el coeficiente anual.
  'Pastura / pastizal (buena)': 'Pastagem / campo (boa)',
  'Pastura (regular)': 'Pastagem (regular)',
  'Pastura sobrepastoreada': 'Pastagem sobrepastejada',
  'Monte / bosque (bueno)': 'Mata / floresta (boa)',
  'Monte / bosque (regular)': 'Mata / floresta (regular)',
  'Matorral / arbustal': 'Matagal / arbustal',
  'Cultivo en línea (bueno)': 'Cultivo em linha (bom)',
  'Cultivo (pobre)': 'Cultivo (pobre)',
  'Barbecho / suelo desnudo': 'Pousio / solo exposto',
  'Superficie dura / camino': 'Superfície dura / estrada',

  // Las once clases de WorldCover, que es lo que lista el CN ponderado.
  'Bosque / arbolado': 'Mata / arvoredo',
  'Arbustal': 'Arbustal',
  'Pastizal': 'Campo',
  'Cultivo': 'Cultivo',
  'Suelo desnudo': 'Solo exposto',
  'Nieve / hielo': 'Neve / gelo',
  'Manglar': 'Manguezal',
  'Musgo / liquen': 'Musgo / líquen',

  // Los resultados. Las dos escalas de tiempo van primero porque son el error
  // de lectura más fácil de cometer.
  'Dos escalas de tiempo distintas: el *volumen* es todo lo que escurre en el evento de 24 h; el *caudal pico* es el instante de máximo, dentro de la ráfaga corta.':
    'Duas escalas de tempo distintas: o *volume* é tudo o que escoa no evento de 24 h; a *vazão de pico* é o instante de máximo, dentro da rajada curta.',
  'Curva número (CN)': 'Curva-Número (CN)',
  'Escurre': 'Escoa',
  'de {mm} mm de lluvia · {pct} %': 'de {mm} mm de chuva · {pct} %',
  'Volumen que escurre': 'Volume que escoa',
  '{litros} · todo el evento de 24 h': '{litros} · todo o evento de 24 h',
  'Tiempo de concentración': 'Tempo de concentração',
  'del punto más lejano hasta la salida': 'do ponto mais distante até a saída',
  'Kirpich {min} min ×{factor}: {razon}': 'Kirpich {min} min ×{factor}: {razon}',
  'el agua corre sobre superficie dura, más rápido que en el ensayo de Kirpich':
    'a água corre sobre superfície dura, mais rápido que no ensaio de Kirpich',
  'el agua corre desparramada sobre el suelo y no por un cauce formado':
    'a água corre espalhada sobre o solo e não por um canal formado',
  'Ráfaga de diseño': 'Rajada de projeto',
  '{int} mm/h · {lamina} mm — es la que hace el pico':
    '{int} mm/h · {lamina} mm — é a que faz o pico',
  'Caudal pico': 'Vazão de pico',
  '{ls} L/s por hectárea': '{ls} L/s por hectare',
  'Ancho de vertedero': 'Largura do vertedouro',
  'para pasar el pico con {m} m de carga': 'para passar o pico com {m} m de carga',

  // Qué significa el CN, que es EL número del que cuelgan los otros cinco.
  '¿Qué significa CN {cn}?': 'O que significa CN {cn}?',
  'La *curva número* es un índice de 30 a 98 que resume, en un solo valor, cuánta lluvia se va por arriba y cuánta entra en el suelo. Lo armó el Servicio de Conservación de Suelos de Estados Unidos cruzando el tipo de suelo con lo que hay plantado encima. *30* es monte sobre arena: se chupa casi todo. *98* es hormigón: no entra nada. No es un porcentaje y no se lee como tal.':
    'A *curva-número* é um índice de 30 a 98 que resume, em um único valor, quanta chuva vai por cima e quanta entra no solo. Foi montada pelo Serviço de Conservação do Solo dos Estados Unidos cruzando o tipo de solo com o que está plantado em cima. *30* é mata sobre areia: absorve quase tudo. *98* é concreto: não entra nada. Não é uma porcentagem e não se lê como tal.',
  'Del CN sale *S*, que sí está en milímetros y es la parte que se entiende: cuánta agua puede guardar este suelo antes de que empiece a correr. S = 25.400 / {cn} − 254 = *{s} mm*.':
    'Do CN sai o *S*, que sim está em milímetros e é a parte que se entende: quanta água este solo pode guardar antes de começar a correr. S = 25.400 / {cn} − 254 = *{s} mm*.',
  'De esos, los primeros *{ia} mm* —el 20 % de S— se van en mojar el pasto, llenar los charcos y humedecer la superficie *antes* de que escurra una gota. Por eso una llovizna no hace nada y esta tormenta de {precip} mm escurre {escurre} mm: no es que se pierda el {resto} % en el aire, es que el suelo se lo queda.':
    'Desses, os primeiros *{ia} mm* —os 20 % de S— vão em molhar o pasto, encher as poças e umedecer a superfície *antes* de que escoe uma gota. Por isso um chuvisco não faz nada e esta tormenta de {precip} mm escoa {escurre} mm: não é que se perca {resto} % no ar, é que o solo fica com ela.',
  'Un CN más alto no es «peor»: es un suelo más duro o una cobertura más rala. La manera de bajarlo es cobertura viva, materia orgánica y menos compactación — y eso baja el pico y el volumen a la vez.':
    'Um CN mais alto não é «pior»: é um solo mais duro ou uma cobertura mais rala. A maneira de baixá-lo é cobertura viva, matéria orgânica e menos compactação — e isso baixa o pico e o volume ao mesmo tempo.',

  // Archivar la cuenca, y el pie con el método.
  'Archivada como «{nombre}»': 'Arquivada como «{nombre}»',
  'Guardar esta cuenca como capa': 'Salvar esta bacia como camada',
  'Queda en la carpeta *3 · Agua* con el contorno y toda la ficha: cobertura, grupo, tormenta y resultados.':
    'Fica na pasta *3 · Agua* com o contorno e toda a ficha: cobertura, grupo, tormenta e resultados.',
  // La fuga que destapó el filtro fino de las plantillas: el chip de los
  // potreros de Producción estaba en castellano desde la 2d-6.
  '~{area} ha c/u · {dias} días ocup.': '~{area} ha cada um · {dias} dias ocup.',

  'Volumen por SCS-CN (AMC II) · tc de Kirpich (1940) con el factor de ajuste por tipo de recorrido de FHWA HEC-22 · caudal pico por método racional sobre la ráfaga de duración tc, desagregada de la lámina de 24 h · vertedero de cresta ancha (C=1.7). Diseño preliminar — verificá con estudio hidrológico local.':
    'Volume por SCS-CN (AMC II) · tc de Kirpich (1940) com o fator de ajuste por tipo de percurso de FHWA HEC-22 · vazão de pico por método racional sobre a rajada de duração tc, desagregada da lâmina de 24 h · vertedouro de crista larga (C=1.7). Projeto preliminar — verifique com estudo hidrológico local.',

  // ─── 2d-20 · La alcantarilla del cruce ──────────────────────────────────
  //
  // La alcantarilla es **bueiro** —como ya decía el catálogo desde la 2d-2—,
  // el caño **tubo**, el hormigón **concreto**, la mampostería **alvenaria**,
  // el terraplén **aterro**, la calzada **a pista**, la revancha **borda
  // livre** —como en la represa— y el enrocado **enrocamento**.
  //
  // Los nombres de las ocho bocas son nomenclatura de obra y se traducen por
  // el término que usa la ingeniería vial brasileña: el cabecero es la
  // **cabeceira**, la campana del caño de hormigón es la **bolsa**, el canto
  // a escuadra es **canto em esquadro**, el anillo biselado es **anel
  // chanfrado** y el bisel, el **chanfro**. El `id` de cada boca y sus
  // coeficientes K, M, c, Y y ke no se tocan: eso cambiaría un diámetro.
  //
  // Dos términos de hidráulica que no son la palabra parecida: el tirante es
  // la **altura** del agua, y la sección llena es la **seção plena**.
  'Si acá cruza un camino: ¿qué caño va?': 'Se aqui cruza uma estrada: que tubo vai?',
  'Con el caudal pico de esta cuenca, el método estándar de alcantarillas devuelve el diámetro. Calcula las *dos* formas de ahogarse que tiene un caño —que la boca no deje entrar el agua, o que el caño no la pueda sacar— y manda la peor, porque es la razón por la que un caño que «da bien» por una cuenta rebalsa el camino.':
    'Com a vazão de pico desta bacia, o método padrão de bueiros devolve o diâmetro. Calcula as *duas* formas de afogar que tem um tubo —que a boca não deixe entrar a água, ou que o tubo não a possa tirar— e manda a pior, porque é a razão pela qual um tubo que «dá bem» por uma conta transborda a estrada.',

  // Los cuatro campos del cruce.
  'Largo del caño (m)': 'Comprimento do tubo (m)',
  'Pendiente (%)': 'Declive (%)',
  'Agua admisible (m)': 'Água admissível (m)',
  '«Agua admisible» es cuánto se puede dejar embalsar arriba del cruce antes de que moje la calzada: la altura del terraplén menos una revancha. El manual usa 0,61 m de revancha bajo el hombro del camino.':
    '«Água admissível» é quanto se pode deixar represar acima do cruzamento antes de que molhe a pista: a altura do aterro menos uma borda livre. O manual usa 0,61 m de borda livre abaixo do ombro da estrada.',
  'Boca del caño': 'Boca do tubo',

  // Las ocho bocas de la tabla A.1 de HDS-5, con su nota de obra.
  'Hormigón, canto a escuadra con cabecero': 'Concreto, canto em esquadro com cabeceira',
  'El caño cortado al ras contra un cabecero de hormigón o mampostería. Es la boca más común y la menos eficiente de las tres de hormigón.':
    'O tubo cortado rente contra uma cabeceira de concreto ou alvenaria. É a boca mais comum e a menos eficiente das três de concreto.',
  'Hormigón, campana con cabecero': 'Concreto, bolsa com cabeceira',
  'El caño entra con su campana hacia aguas arriba. Es la boca más eficiente que se consigue sin obra especial: admite más carga que la de canto a escuadra sin cambiar el diámetro.':
    'O tubo entra com sua bolsa voltada para montante. É a boca mais eficiente que se consegue sem obra especial: admite mais carga que a de canto em esquadro sem mudar o diâmetro.',
  'Hormigón, campana saliente sin cabecero': 'Concreto, bolsa saliente sem cabeceira',
  'El caño asoma del terraplén sin cabecero. Se usa porque es lo más barato; paga con carga.':
    'O tubo aparece do aterro sem cabeceira. Usa-se porque é o mais barato; paga com carga.',
  'Metal corrugado, con cabecero': 'Metal corrugado, com cabeceira',
  'Chapa corrugada contra un cabecero de hormigón o mampostería. Es la boca razonable de un caño de chapa: el mismo caño saliente pierde casi el doble.':
    'Chapa corrugada contra uma cabeceira de concreto ou alvenaria. É a boca razoável de um tubo de chapa: o mesmo tubo saliente perde quase o dobro.',
  'Metal corrugado, cortado al talud': 'Metal corrugado, cortado no talude',
  'La boca cortada en diagonal siguiendo el talud del terraplén. Es la única donde la pendiente SUMA carga en vez de restarla.':
    'A boca cortada em diagonal seguindo o talude do aterro. É a única onde o declive SOMA carga em vez de subtraí-la.',
  'Metal corrugado, saliente sin cabecero': 'Metal corrugado, saliente sem cabeceira',
  'El caño de chapa asomando del terraplén. Es la peor boca de la tabla: ke = 0,9 contra 0,2 de una campana.':
    'O tubo de chapa aparecendo do aterro. É a pior boca da tabela: ke = 0,9 contra 0,2 de uma bolsa.',
  'Anillo biselado a 45°': 'Anel chanfrado a 45°',
  'Un anillo de hormigón biselado en la boca. Es obra extra, y a cambio tiene el mismo ke que una campana sobre un caño de chapa.':
    'Um anel de concreto chanfrado na boca. É obra extra, e em troca tem o mesmo ke que uma bolsa sobre um tubo de chapa.',
  'Anillo biselado a 33,7°': 'Anel chanfrado a 33,7°',
  'El bisel más tendido. Es la boca más eficiente de la tabla A.1 para sección circular.':
    'O chanfro mais deitado. É a boca mais eficiente da tabela A.1 para seção circular.',

  // Los cuatro cuadros del resultado.
  'Diámetro': 'Diâmetro',
  '{pulgadas}″ · el menor de la serie que cumple': '{pulgadas}″ · o menor da série que cumpre',
  'Agua arriba del cruce': 'Água acima do cruzamento',
  '{veces} veces el diámetro — alto': '{veces} vezes o diâmetro — alto',
  '{veces} veces el diámetro': '{veces} vezes o diâmetro',
  'Manda': 'Manda',
  'La boca': 'A boca',
  'El caño': 'O tubo',
  'entrada {entrada} m · salida {salida} m': 'entrada {entrada} m · saída {salida} m',
  'Sale a': 'Sai a',
  'al tirante normal, no a sección llena ({llena} m/s)':
    'à altura normal, não a seção plena ({llena} m/s)',
  'A {vel} m/s el agua sale con fuerza suficiente para cavar la salida. Ahí va enrocado, un cuenco disipador o un caño más rugoso — y el número que importa es éste, no el de sección llena, que da un tercio menos.':
    'A {vel} m/s a água sai com força suficiente para cavar a saída. Ali vai enrocamento, uma bacia de dissipação ou um tubo mais rugoso — e o número que importa é este, não o de seção plena, que dá um terço menos.',
  'Ningún diámetro de la serie entra con esa agua admisible.':
    'Nenhum diâmetro da série entra com essa água admissível.',

  // Los ocho avisos del motor, que son plantillas del contrato `Aviso`.
  'Sin caudal de diseño no hay diámetro que calcular.':
    'Sem vazão de projeto não há diâmetro que calcular.',
  'Con pendiente cero el caño no desagota solo: el método supone una pendiente de escurrimiento y abajo de ~0,5 % conviene revisar el nivel de salida a mano.':
    'Com declive zero o tubo não desagua sozinho: o método supõe um declive de escoamento e abaixo de ~0,5 % convém revisar o nível de saída à mão.',
  'Queda en la zona de transición de las ecuaciones: acequia toma la rama más desfavorable.':
    'Fica na zona de transição das equações: acequia toma o ramo mais desfavorável.',
  'Embalsa {veces} veces el diámetro arriba del cruce; las reparticiones de caminos suelen no admitir más de {tope}.':
    'Represa {veces} vezes o diâmetro acima do cruzamento; os órgãos rodoviários costumam não admitir mais de {tope}.',
  'El control de salida se calculó con la aproximación de HDS-5, que vale hasta 0,75 del diámetro; abajo de eso haría falta cálculo de remanso.':
    'O controle de saída foi calculado com a aproximação de HDS-5, que vale até 0,75 do diâmetro; abaixo disso faria falta cálculo de remanso.',
  'Ningún diámetro de la serie entra en la carga admisible: el cruce pide batería de dos caños, un puente o levantar la calzada.':
    'Nenhum diâmetro da série entra na carga admissível: o cruzamento pede bateria de dois tubos, uma ponte ou levantar a pista.',
  'Manda la boca, no el caño: mejorar la entrada —una campana en vez de un canto a escuadra— rinde más que agrandar el diámetro.':
    'Manda a boca, não o tubo: melhorar a entrada —uma bolsa em vez de um canto em esquadro— rende mais que aumentar o diâmetro.',
  'Manda el caño: acá sí pagan el largo y la rugosidad, y agrandar el diámetro es lo que baja la carga.':
    'Manda o tubo: aqui sim pagam o comprimento e a rugosidade, e aumentar o diâmetro é o que baixa a carga.',

  // El pie de método. La cita entra como dato: el nombre del manual se busca
  // como se publicó.
  '{fuente}. Control de entrada por las ecuaciones del apéndice A con los coeficientes de la tabla A.1; control de salida por la ecuación 3.5 con los ke de la tabla C.2; n de Manning de la tabla B.1, en el extremo rugoso del rango. El manual avisa que el tope de agua embalsada —entre 1 y 1,5 diámetros— lo fija cada repartición de caminos; en un camino interno lo decide el dueño. Diseño preliminar.':
    '{fuente}. Controle de entrada pelas equações do apêndice A com os coeficientes da tabela A.1; controle de saída pela equação 3.5 com os ke da tabela C.2; n de Manning da tabela B.1, no extremo rugoso da faixa. O manual avisa que o teto de água represada —entre 1 e 1,5 diâmetros— é fixado por cada órgão rodoviário; numa estrada interna quem decide é o dono. Projeto preliminar.',

  // ─── 2d-21 · La pestaña de Keyline ──────────────────────────────────────
  //
  // El vocabulario de la geometría, que es casi todo falso amigo. El surco es
  // el **sulco**, la directriz la **diretriz**, el laboreo en contorno el
  // **cultivo em contorno**, el grado del surco el **grau**, la banda la
  // **faixa**, la franja de maniobra la **manobra** y el replanteo la
  // **locação** —como ya decía el catálogo para el muro y la zanja—.
  //
  // Y tres que había que mirar dos veces. La ladera es la **encosta** y el
  // lomo la **crista**, las dos como ya estaban. Pero la **vertiente** de
  // Yeomans —el fondo del valle, donde el agua se concentra— NO es la
  // «vertente» portuguesa, que quiere decir justamente la ladera: acá es
  // **o vale**, y su eje el **eixo do vale**. Traducirla parecido habría dado
  // vuelta el método.
  //
  // La fila del patrón es la **fileira**, que es como se llama una línea de
  // cultivo en portugués; «fila» ahí sería una cola de gente. Y la cita en
  // inglés del estándar queda en inglés: es lo que hay que poder buscar.

  // ── La pantalla: el keypoint ──
  'Keyline desde topografía': 'Keyline a partir da topografia',
  'Analizando relieve…': 'Analisando o relevo…',
  'Detectar keypoint y keylines': 'Detectar o keypoint e as keylines',
  'Keypoint ~{cota} m': 'Keypoint ~{cota} m',
  'Pend. arriba': 'Decliv. acima',
  'Pend. abajo': 'Decliv. abaixo',
  'Guías aplicadas al plano ✓': 'Guias aplicadas à planta ✓',
  'Aplicar {cuantas} guías + keypoint al plano': 'Aplicar {cuantas} guias + keypoint à planta',
  'Las guías van a su propia capa («Keyline — guías»), no a la lista de caminos: son líneas de referencia para arar y orientar cultivos, no trazas para transitar. El keypoint sí queda como pin.':
    'As guias vão para sua própria camada («Keyline — guias»), não para a lista de caminhos: são linhas de referência para arar e orientar cultivos, não traçados para transitar. O keypoint sim fica como alfinete.',
  'Además, colocarlas como caminos (si alguna se va a transitar)':
    'Além disso, colocá-las como caminhos (se alguma vai ser transitada)',

  // ── La pantalla: el patrón de cultivo ──
  'Patrón de cultivo por parcela': 'Padrão de cultivo por parcela',
  'Líneas paralelas a una *directriz simplificada* —no a la curva de nivel cruda, que es lo que la fuente dice que no se haga—. Al correrse de la curva, el surco desarrolla una pendiente propia, y eso no es el error del método: es el método. Esa deriva es la que saca el agua del eje del valle y la reparte en el lomo.':
    'Linhas paralelas a uma *diretriz simplificada* —não à curva de nível crua, que é o que a fonte diz que não se faça—. Ao se afastar da curva, o sulco desenvolve um declive próprio, e isso não é o erro do método: é o método. Essa deriva é a que tira a água do eixo do vale e a reparte na crista.',
  'Dibujá un polígono o zona (la parcela) para calcular su patrón.':
    'Desenhe um polígono ou zona (a parcela) para calcular seu padrão.',
  'Elegí la parcela…': 'Escolha a parcela…',
  'Espaciado': 'Espaçamento',
  'Calcular': 'Calcular',
  'Directriz': 'Diretriz',
  'm de tolerancia': 'm de tolerância',
  '0 = la curva cruda': '0 = a curva crua',
  'Implemento': 'Implemento',
  'm de ancho': 'm de largura',
  'de ahí sale la maniobra': 'daí sai a manobra',
  'Pareo': 'Pareamento',
  'los dos lados': 'os dois lados',
  'hacia arriba': 'para cima',
  'hacia abajo': 'para baixo',
  'Redondeo': 'Arredondamento',
  'm de radio en los vértices': 'm de raio nos vértices',
  'Primero se simplifica la directriz a las formas principales del terreno y después se redondea: son dos pasos distintos y en ese orden. Suavizar sin simplificar deja los cincuenta vértices de la curva y el offset arrastra cada ondulación; y el redondeo tiene que ser *un radio acotado* y no un corte de esquina proporcional al tramo, porque sobre una directriz de tres vértices eso se come media arma y da vuelta la deriva. El radio por defecto es el ancho del implemento, que es más o menos lo que la máquina puede girar.':
    'Primeiro a diretriz se simplifica às formas principais do terreno e depois se arredonda: são dois passos distintos e nessa ordem. Suavizar sem simplificar deixa os cinquenta vértices da curva e o offset arrasta cada ondulação; e o arredondamento tem que ser *um raio limitado* e não um corte de esquina proporcional ao trecho, porque sobre uma diretriz de três vértices isso come metade do desenho e inverte a deriva. O raio padrão é a largura do implemento, que é mais ou menos o que a máquina consegue girar.',
  'Del lado del pareo las fuentes no coinciden: Yeomans pide parear hacia arriba en los lomos y hacia abajo en las vertientes por debajo de la keyline, porque de cada lado la deriva sale con el signo contrario; Pavlov dice que con una directriz bien elegida se cubren los dos a la vez. El default son los dos y abajo figura qué fracción terminó derivando para el lado que corresponde.':
    'Sobre o lado do pareamento as fontes não coincidem: Yeomans pede parear para cima nas cristas e para baixo nos vales abaixo da keyline, porque de cada lado a deriva sai com o sinal contrário; Pavlov diz que com uma diretriz bem escolhida se cobrem os dois ao mesmo tempo. O padrão são os dois e abaixo aparece que fração acabou derivando para o lado que corresponde.',
  'Este patrón se generó con los criterios anteriores: el offset salía de la curva de nivel cruda y la calidad se puntuaba por la pendiente residual, o sea premiando lo contrario de lo que el método busca. *Las líneas que ya están en el plano no se tocaron* —son tuyas— pero el veredicto no se puede mostrar porque nunca se midió así. Volvé a calcular para medirlo contra la fuente.':
    'Este padrão foi gerado com os critérios anteriores: o offset saía da curva de nível crua e a qualidade era pontuada pelo declive residual, ou seja premiando o contrário do que o método busca. *As linhas que já estão na planta não foram tocadas* —são suas— mas o veredito não pode ser mostrado porque nunca foi medido assim. Calcule de novo para medi-lo contra a fonte.',
  'Líneas': 'Linhas',
  'Orient.': 'Orient.',
  'Deriva media': 'Deriva média',
  'Maniobra': 'Manobra',
  '{ladera}% hacia la ladera · pend. {pendiente}% · directriz de {vertices} vértices':
    '{ladera}% para a encosta · decliv. {pendiente}% · diretriz de {vertices} vértices',
  '{cuantos} vértice(s) de la directriz piden hasta {giro}° de giro, más de los 50–55° que puede la mayoría de los tractores. A campo esos vértices no se trazan: hay que redondearlos o correr la directriz.':
    '{cuantos} vértice(s) da diretriz pedem até {giro}° de giro, mais que os 50–55° que a maioria dos tratores consegue. No campo esses vértices não se traçam: há que arredondá-los ou deslocar a diretriz.',
  'Patrón aplicado al plano ✓': 'Padrão aplicado à planta ✓',
  'Aplicar patrón al plano': 'Aplicar o padrão à planta',
  'Replanteo de la directriz': 'Locação da diretriz',
  'La directriz es la única línea que se mide: las otras {cuantas} salen de ella por paralelismo con el ancho del implemento. Conviene marcarla con algo que sobreviva a la labor, porque se vuelve a usar cada temporada.':
    'A diretriz é a única linha que se mede: as outras {cuantas} saem dela por paralelismo com a largura do implemento. Convém marcá-la com algo que sobreviva ao preparo do solo, porque se usa de novo cada temporada.',

  // ── Los cuatro veredictos del conjunto, que son la píldora de color ──
  'patrón Keyline': 'padrão Keyline',
  'sólo en contorno': 'só em contorno',
  'deriva invertida': 'deriva invertida',
  'deriva excedida': 'deriva excedida',

  // ── Los seis errores de la pantalla ──
  'Necesitás al menos 3 mojones.': 'Você precisa de pelo menos 3 marcos.',
  'No se detectó un valle claro para trazar keyline (terreno muy plano o uniforme).':
    'Não foi detectado um vale claro para traçar a keyline (terreno muito plano ou uniforme).',
  'Error al analizar la topografía.': 'Erro ao analisar a topografia.',
  'Elegí una parcela.': 'Escolha uma parcela.',
  'No se pudo calcular el patrón (parcela muy chica o sin datos de elevación).':
    'Não foi possível calcular o padrão (parcela muito pequena ou sem dados de elevação).',
  'Error al calcular el patrón.': 'Erro ao calcular o padrão.',

  // ── El bloque que valida el patrón, fila por fila ──
  'No se pudo medir ninguna fila contra el terreno: sin eso acequia no inventa un veredicto por surco.':
    'Não foi possível medir nenhuma fileira contra o terreno: sem isso acequia não inventa um veredito por sulco.',
  'Lo que el terreno dice, fila por fila': 'O que o terreno diz, fileira por fileira',
  'Arriba está lo que el patrón *dice* que hace, promediado sobre todas las líneas. Acá se fue a *verificar* surco por surco: por dónde baja cada uno, dónde entrega el agua y adónde va esa agua después, con la dirección resuelta por facetas triangulares —que no redondea a ocho rumbos—.':
    'Acima está o que o padrão *diz* que faz, com média sobre todas as linhas. Aqui se foi *verificar* sulco por sulco: por onde desce cada um, onde entrega a água e para onde vai essa água depois, com a direção resolvida por facetas triangulares —que não arredonda para oito rumos—.',
  'El veredicto de arriba dice que el patrón está bien y *{fuera} fila(s) no lo están*. No es una contradicción: ese veredicto suma largos y éste cuenta surcos.':
    'O veredito de cima diz que o padrão está bem e *{fuera} fileira(s) não estão*. Não é uma contradição: esse veredito soma comprimentos e este conta sulcos.',
  'Tramos': 'Trechos',
  'Mínimo medible': 'Mínimo mensurável',
  '{cuantos} punto(s) bajo(s) adentro del surco. El más hondo pide {agua} m de agua para rebalsar.':
    '{cuantos} ponto(s) baixo(s) dentro do sulco. O mais fundo pede {agua} m de água para transbordar.',
  'Banda {min}–{max} % · el modelo resuelve {resolucion} m de desnivel':
    'Faixa {min}–{max} % · o modelo resolve {resolucion} m de desnível',
  ' · el piso necesita {largo} m de surco': ' · o piso precisa de {largo} m de sulco',
  ' · D8 se desvía {desvio}° de media acá': ' · D8 se desvia {desvio}° em média aqui',
  'Por qué se mide así': 'Por que se mede assim',
  '*Por facetas triangulares y no por ocho rumbos.* El «hacia qué lado» del veredicto de arriba sale de una acumulación de flujo que manda toda el agua de cada celda a uno de sus ocho vecinos, separados por {separacion}°: una ladera que mira al {error}° se resuelve como si mirara al 0 o al 45. El método de las ocho facetas arma planos exactos por tres puntos y devuelve un ángulo continuo.':
    '*Por facetas triangulares e não por oito rumos.* O «para que lado» do veredito de cima sai de uma acumulação de fluxo que manda toda a água de cada célula para um dos seus oito vizinhos, separados por {separacion}°: uma encosta que olha para {error}° se resolve como se olhasse para 0 ou para 45. O método das oito facetas monta planos exatos por três pontos e devolve um ângulo contínuo.',
  '*Fila por fila y no un promedio.* El estándar limita el grado de cada surco, uno por uno. Un surco entero fuera de grado pesa 1/N del largo del patrón, así que con 40 líneas diez pueden estar enteras fuera y el conjunto sigue leyéndose bien.':
    '*Fileira por fileira e não uma média.* O padrão normativo limita o grau de cada sulco, um por um. Um sulco inteiro fora de grau pesa 1/N do comprimento do padrão, então com 40 linhas dez podem estar inteiras fora e o conjunto continua se lendo bem.',
  '*Un surco puede tener toda su deriva en la banda y no desaguar.* Si baja hacia un punto de su propio recorrido, el agua se junta ahí. Por eso se mira el perfil entero y no el valor absoluto de cada tramo.':
    '*Um sulco pode ter toda a sua deriva dentro da faixa e não desaguar.* Se desce para um ponto do seu próprio percurso, a água se junta ali. Por isso se olha o perfil inteiro e não o valor absoluto de cada trecho.',
  '*Y hay un piso que no es del método, es del dato.* Con {resolucion} m de resolución vertical, una deriva chica no se distingue de cero hasta que el surco es largo. Cuando no se distingue, acequia no imprime el número: dice que no lo puede medir.':
    '*E há um piso que não é do método, é do dado.* Com {resolucion} m de resolução vertical, uma deriva pequena não se distingue de zero até que o sulco seja longo. Quando não se distingue, acequia não imprime o número: diz que não consegue medi-lo.',

  // ── Los seis veredictos de cada fila, en la píldora y en el detalle ──
  'no se puede medir': 'não se pode medir',
  'sin dato': 'sem dado',
  'debajo del piso': 'abaixo do piso',
  'pasa el techo': 'passa o teto',
  'va a la vertiente': 'vai para o vale',

  // ── Adónde va el agua que sale del surco ──
  'El agua que sale por acá baja {largo} m y se mete en el eje de un valle ({caida} m de caída).':
    'A água que sai por aqui desce {largo} m e entra no eixo de um vale ({caida} m de queda).',
  'El agua que sale por acá recorre {largo} m y se va del terreno relevado.':
    'A água que sai por aqui percorre {largo} m e sai do terreno levantado.',
  'El agua que sale por acá se queda sin pendiente a los {largo} m: un llano o un hoyo del modelo.':
    'A água que sai por aqui fica sem declive aos {largo} m: um plano ou um buraco do modelo.',
  'El agua que sale por acá sigue bajando más allá de los {largo} m que se miraron.':
    'A água que sai por aqui continua descendo além dos {largo} m que foram olhados.',

  // ── El motor: la banda de deriva del surco ──
  'Con {pend} % de pendiente el surco no puede drenar al 0,2 % que pide el suelo sin pasarse del grado máximo (la mitad de la pendiente del terreno). En terreno así de plano el laboreo en contorno no es la herramienta: el estándar lo da por efectivo entre 2 y 10 % de pendiente.':
    'Com {pend} % de declive o sulco não consegue drenar aos 0,2 % que o solo pede sem passar do grau máximo (a metade do declive do terreno). Em terreno assim tão plano o cultivo em contorno não é a ferramenta: o padrão normativo o dá por efetivo entre 2 e 10 % de declive.',
  'El surco tiene que correr entre {min} % y {max} %: el piso es el drenaje que pide un suelo de infiltración lenta, y el techo es la mitad de la pendiente del terreno.':
    'O sulco tem que correr entre {min} % e {max} %: o piso é a drenagem que um solo de infiltração lenta pede, e o teto é a metade do declive do terreno.',
  'El surco puede correr hasta {max} %, la mitad de la pendiente del terreno con tope de 4 %. Sin suelo de infiltración lenta no hay piso de drenaje, pero sí lo hay de función: a cero no mueve agua.':
    'O sulco pode correr até {max} %, a metade do declive do terreno com teto de 4 %. Sem solo de infiltração lenta não há piso de drenagem, mas há um de função: a zero não move água.',

  // ── El motor: si el patrón corresponde acá ──
  '{pct} % de pendiente son {deg}°, arriba de los 20° en los que puede convenir otro patrón: surcos a 90° de las curvas, para que la máquina gire en lo plano de arriba y de abajo.':
    '{pct} % de declive são {deg}°, acima dos 20° em que pode convir outro padrão: sulcos a 90° das curvas, para que a máquina gire no plano de cima e de baixo.',
  'Arriba del 10 % de pendiente el laboreo en contorno es menos efectivo para frenar la erosión; acá hay {pct} %.':
    'Acima de 10 % de declive o cultivo em contorno é menos efetivo para frear a erosão; aqui há {pct} %.',
  'Debajo del 2 % de pendiente la práctica pierde sentido —no hay escurrimiento que redirigir— y el surco apenas puede drenar; acá hay {pct} %.':
    'Abaixo de 2 % de declive a prática perde sentido —não há escoamento para redirecionar— e o sulco mal consegue drenar; aqui há {pct} %.',
  'La ladera mide {largo} m. Arriba de los 122 m (400 pies) «the volume and velocity of overland flow exceeds the capacity of the contour ridges to contain them»: hace falta cortar la ladera con otra práctica, no estirar el patrón.':
    'A encosta mede {largo} m. Acima dos 122 m (400 pés) «the volume and velocity of overland flow exceeds the capacity of the contour ridges to contain them»: é preciso cortar a encosta com outra prática, não esticar o padrão.',
  'La ladera mide {largo} m, debajo de los 30 m (100 pies) del rango de mayor efectividad. No invalida el patrón: lo vuelve poco relevante.':
    'A encosta mede {largo} m, abaixo dos 30 m (100 pés) da faixa de maior efetividade. Não invalida o padrão: torna-o pouco relevante.',
  'La tormenta de 10 años y 24 h deja {mm} mm, por encima de los 165 mm (6,5 pulgadas) arriba de los cuales el estándar da la práctica por menos efectiva. El patrón sigue sirviendo para repartir el agua de las lluvias comunes, pero no es el que va a contener la grande.':
    'A tormenta de 10 anos e 24 h deixa {mm} mm, acima dos 165 mm (6,5 polegadas) a partir dos quais o padrão normativo dá a prática por menos efetiva. O padrão continua servindo para repartir a água das chuvas comuns, mas não é o que vai conter a grande.',

  // ── El motor: qué está haciendo el patrón con el agua ──
  'El {pct} del patrón corre con más del {techo} % de pendiente a lo largo del surco. Pasado ese grado el surco deja de repartir agua y se convierte en un canal que erosiona: hay que arrancar una directriz nueva más arriba o más abajo en vez de estirar esta.':
    'O {pct} do padrão corre com mais de {techo} % de declive ao longo do sulco. Passado esse grau o sulco deixa de repartir água e se torna um canal que erode: há que começar uma diretriz nova mais acima ou mais abaixo em vez de esticar esta.',
  'Sólo el {pct} del patrón lleva el agua hacia la ladera: el resto la lleva hacia la vertiente, que es lo contrario de lo que el método busca. Dos cosas lo producen y las dos tienen remedio publicado. Si es el lado del pareo, la directriz se parea hacia arriba en los lomos y hacia abajo en las vertientes por debajo de la keyline. Si el patrón da la vuelta por el vértice de la directriz —el fondo de la vertiente—, ahí el método no manda seguir de largo: la vertiente se trabaja en dos mitades, con el eje del valle como línea divisoria.':
    'Só o {pct} do padrão leva a água para a encosta: o resto a leva para o vale, que é o contrário do que o método busca. Duas coisas o produzem e as duas têm remédio publicado. Se é o lado do pareamento, a diretriz se pareia para cima nas cristas e para baixo nos vales abaixo da keyline. Se o padrão dá a volta pelo vértice da diretriz —o fundo do vale—, ali o método não manda seguir em frente: o vale se trabalha em duas metades, com o eixo do vale como linha divisória.',
  'Esto es laboreo en contorno, no patrón Keyline: el {pct} del largo corre con menos de {piso} %, así que el surco no mueve el agua de lugar. Sirve para frenar la erosión; no reparte agua de la vertiente a la ladera.':
    'Isto é cultivo em contorno, não padrão Keyline: o {pct} do comprimento corre com menos de {piso} %, então o sulco não move a água de lugar. Serve para frear a erosão; não reparte água do vale para a encosta.',
  'Esto es laboreo en contorno, no patrón Keyline: el {pct} del largo corre sin pendiente apreciable, así que el surco no mueve el agua de lugar. Sirve para frenar la erosión; no reparte agua de la vertiente a la ladera.':
    'Isto é cultivo em contorno, não padrão Keyline: o {pct} do comprimento corre sem declive apreciável, então o sulco não move a água de lugar. Serve para frear a erosão; não reparte água do vale para a encosta.',
  'El {ladera} del patrón lleva el agua hacia la ladera y el {banda} corre con una pendiente dentro de la banda publicada ({min}–{max} %). Es lo que el método pide: sacar el agua del eje del valle y repartirla en el lomo.':
    'O {ladera} do padrão leva a água para a encosta e o {banda} corre com um declive dentro da faixa publicada ({min}–{max} %). É o que o método pede: tirar a água do eixo do vale e repartí-la na crista.',

  // ── El motor: el keypoint y el patrón dibujado ──
  'Keypoint a {cota} m: la pendiente del valle pasa de ~{arriba}% (arriba) a ~{abajo}% (abajo). Para lo que sirve este punto es para ubicar agua: es la cota más alta a la que un muro embalsa en este valle, y la curva que pasa por él marca el pelo de agua de esa represa. El patrón de cultivo NO se dibuja desde acá: sale de una directriz simplificada, más abajo. SRTM orientativo.':
    'Keypoint a {cota} m: o declive do vale passa de ~{arriba}% (acima) a ~{abajo}% (abaixo). Para o que este ponto serve é para localizar água: é a cota mais alta em que um barramento represa neste vale, e a curva que passa por ele marca o espelho de água dessa barragem. O padrão de cultivo NÃO se desenha a partir daqui: sai de uma diretriz simplificada, mais abaixo. SRTM orientativo.',
  '{lineas} líneas a {espaciado} m, paralelas a una directriz de {vertices} vértices (simplificada con {tolerancia} m de tolerancia y redondeada con {radio} m de radio), con {maniobra} m de maniobra libres en el borde. La deriva media del surco es {deriva} %. SRTM orientativo.':
    '{lineas} linhas a {espaciado} m, paralelas a uma diretriz de {vertices} vértices (simplificada com {tolerancia} m de tolerância e arredondada com {radio} m de raio), com {maniobra} m de manobra livres na borda. A deriva média do sulco é {deriva} %. SRTM orientativo.',
  '{cuantos} vértice(s) de la directriz piden un giro mayor al que la mayoría de los tractores puede hacer: redondealos o corré la directriz. Por cada 10° que se abre un vértice, la pendiente de los rayos cambia unos {grados}°.':
    '{cuantos} vértice(s) da diretriz pedem um giro maior do que a maioria dos tratores consegue fazer: arredonde-os ou desloque a diretriz. Por cada 10° que um vértice se abre, o declive dos raios muda uns {grados}°.',

  // ── El motor: el veredicto de cada fila ──
  'El surco baja hacia un punto de su propio recorrido y el agua se queda ahí: hay que llenar {prominencia} m para que rebalse. La deriva puede estar dentro de la banda en todos sus tramos y no desaguar igual, que es lo que el estándar pide cuando dice «positive row drainage».':
    'O sulco desce para um ponto do seu próprio percurso e a água fica ali: há que encher {prominencia} m para que transborde. A deriva pode estar dentro da faixa em todos os seus trechos e não desaguar mesmo assim, que é o que o padrão normativo pede quando diz «positive row drainage».',
  'El surco baja hacia {puntos} puntos de su propio recorrido y el agua se queda ahí: hay que llenar {prominencia} m para que rebalse. La deriva puede estar dentro de la banda en todos sus tramos y no desaguar igual, que es lo que el estándar pide cuando dice «positive row drainage».':
    'O sulco desce para {puntos} pontos do seu próprio percurso e a água fica ali: há que encher {prominencia} m para que transborde. A deriva pode estar dentro da faixa em todos os seus trechos e não desaguar mesmo assim, que é o que o padrão normativo pede quando diz «positive row drainage».',
  'Una rama corre con {deriva} % contra el techo de {techo} %. Pasado ese grado el surco deja de repartir agua y la concentra.':
    'Um ramo corre com {deriva} % contra o teto de {techo} %. Passado esse grau o sulco deixa de repartir água e a concentra.',
  'El surco varía {desnivel} m en {largo} m y este modelo resuelve {resolucion} m, así que a esa escala no se distingue si sube, baja o corre a nivel: harían falta {minima} % de deriva para despegarse del dato. El número sale de la cuenta pero no del terreno; eso lo dice un nivel a campo.':
    'O sulco varia {desnivel} m em {largo} m e este modelo resolve {resolucion} m, então nessa escala não se distingue se sobe, desce ou corre em nível: seriam necessários {minima} % de deriva para se descolar do dado. O número sai da conta mas não do terreno; isso quem diz é um nível no campo.',
  'Corre con {deriva} %, por debajo del piso de {piso} % que el estándar pide donde el encharcamiento preocupa.':
    'Corre com {deriva} %, abaixo do piso de {piso} % que o padrão normativo pede onde o encharcamento preocupa.',
  'El agua que sale de este surco llega al eje de un valle {largo} m más abajo. Es el camino que el método quiere cortar: en vez de repartirse en el lomo, se suma a la que ya corre concentrada.':
    'A água que sai deste sulco chega ao eixo de um vale {largo} m mais abaixo. É o caminho que o método quer cortar: em vez de se repartir na crista, se soma à que já corre concentrada.',
  'Drena con {deriva} %, dentro de la banda, y entrega el agua afuera del eje.':
    'Drena com {deriva} %, dentro da faixa, e entrega a água fora do eixo.',

  // ── El motor: lo que hay que saber de la medición entera ──
  'El veredicto del patrón suma largos: la fracción excedida es largo excedido sobre largo total. Un surco entero fuera de grado pesa 1/N del patrón, así que con 40 líneas diez pueden estar enteras fuera y el conjunto sigue leyéndose bien. El estándar no limita un promedio: limita cada surco.':
    'O veredito do padrão soma comprimentos: a fração excedida é comprimento excedido sobre comprimento total. Um sulco inteiro fora de grau pesa 1/N do padrão, então com 40 linhas dez podem estar inteiras fora e o conjunto continua se lendo bem. O padrão normativo não limita uma média: limita cada sulco.',
  'El piso publicado de {piso} % sobre un modelo que resuelve {resolucion} m de desnivel necesita {largo} m de surco para distinguirse de cero, y {cortas} de {filas} filas son más cortas que eso. En esas filas acequia no puede decir si el surco drena o encharca: lo dice un nivel a campo.':
    'O piso publicado de {piso} % sobre um modelo que resolve {resolucion} m de desnível precisa de {largo} m de sulco para se distinguir de zero, e {cortas} de {filas} fileiras são mais curtas que isso. Nessas fileiras acequia não pode dizer se o sulco drena ou encharca: quem diz é um nível no campo.',
  '{cuantas} de {filas} filas tienen una deriva por debajo de lo que este modelo distingue. No se les imprime el número, que es distinto de decir que corren a nivel.':
    '{cuantas} de {filas} fileiras têm uma deriva abaixo do que este modelo distingue. Não se imprime o número delas, que é diferente de dizer que correm em nível.',
  'Se validaron las primeras {validadas} filas de {total} por costo de cálculo.':
    'Foram validadas as primeiras {validadas} fileiras de {total} por custo de cálculo.',
  'La dirección del agua se resuelve por facetas triangulares, que no redondea a ocho rumbos; el eje del valle, en cambio, sigue saliendo de la acumulación D8, que sí redondea. Y todo esto es el modelo de elevación: un surco se replantea con nivel, no con un satélite.':
    'A direção da água se resolve por facetas triangulares, que não arredonda para oito rumos; o eixo do vale, por outro lado, continua saindo da acumulação D8, que sim arredonda. E tudo isto é o modelo de elevação: um sulco se loca com nível, não com um satélite.',

  // ── El motor: la lectura de la validación ──
  'Las {filas} filas que se pudieron medir drenan y entregan el agua afuera del eje.':
    'As {filas} fileiras que se pudieram medir drenam e entregam a água fora do eixo.',
  'Las {filas} filas que se pudieron medir drenan y entregan el agua afuera del eje, aunque en {dudosas} de ellas la deriva queda por debajo de lo que el modelo distingue.':
    'As {filas} fileiras que se pudieram medir drenam e entregam a água fora do eixo, embora em {dudosas} delas a deriva fique abaixo do que o modelo distingue.',
  '{fuera} de {filas} filas no hacen lo que el patrón dice.':
    '{fuera} de {filas} fileiras não fazem o que o padrão diz.',
  '{n} fila(s) juntan el agua adentro del surco y no desaguan.':
    '{n} fileira(s) juntam a água dentro do sulco e não desaguam.',
  '{n} fila(s) entregan el agua al eje de un valle.':
    '{n} fileira(s) entregam a água ao eixo de um vale.',
  '{n} fila(s) pasan el techo de grado.': '{n} fileira(s) passam o teto de grau.',
  '{n} fila(s) corren por debajo del piso.': '{n} fileira(s) correm abaixo do piso.',
  'Son el {pct} % del largo dibujado, y por eso el veredicto del conjunto puede no haberlas mostrado: ese veredicto promedia largos y el estándar limita cada surco.':
    'São {pct} % do comprimento desenhado, e por isso o veredito do conjunto pode não as ter mostrado: esse veredito faz média de comprimentos e o padrão normativo limita cada sulco.',

  // ─── 2d-23 · El camellón ancho con surco a pendiente ──────────────────
  //
  // El tercer hijo de la pestaña de Keyline. Vocabulario de obra: camellón →
  // camalhão, surco → sulco, desagüe → dreno, cauce empastado → canal
  // gramado, esfuerzo → tensão, talud → talude, replanteo → locação. Las
  // citas en inglés de las fuentes quedan en inglés: son textuales.
  //
  // Y una que no es vocabulario sino aritmética del campo: la «yunta» de
  // bueyes es en portugués la «junta», y la jornada de trabajo de una junta
  // se abrevia igual, «j», así que el rótulo no cambia de ancho.

  // ── La cáscara del bloque ──
  'Camellón ancho con surco a pendiente': 'Camalhão largo com sulco em declive',
  'La variante para *suelo expansivo*: camellones de un metro separados cada {paso} m, con el surco corriendo entre el 0,4 y el 0,8 % hasta un desagüe de parcela y un cauce de salida. En un vertisol el problema no es retener agua, es sacarla sin romper nada, y un surco al 0,2 % no drena: encharca.':
    'A variante para *solo expansivo*: camalhões de um metro separados a cada {paso} m, com o sulco correndo entre 0,4 e 0,8 % até um dreno de parcela e um canal de saída. Em um vertissolo o problema não é reter água, é tirá-la sem romper nada, e um sulco a 0,2 % não drena: encharca.',
  'Trazando…': 'Traçando…',
  'Trazar el camellón y sus salidas': 'Traçar o camalhão e suas saídas',
  'Elegí la parcela arriba.': 'Escolha a parcela acima.',
  'La parcela es más chica que el paso del modelo de elevación.':
    'A parcela é menor que o passo do modelo de elevação.',
  'Error al trazar el camellón.': 'Erro ao traçar o camalhão.',
  'Grado del surco': 'Grau do sulco',
  'Pend. terreno': 'Decl. terreno',
  'Superficie': 'Superfície',
  'Unidad de drenaje': 'Unidade de drenagem',
  'Surco': 'Sulco',
  'Yunta': 'Junta',
  'Trazo aplicado al plano ✓': 'Traçado aplicado à planta ✓',
  'Aplicar la guía, el desagüe y el cauce al plano':
    'Aplicar a guia, o dreno e o canal à planta',
  'Las tres líneas van como caminos a su propia capa para poder medirlas y exportarlas. Los camellones en sí no se dibujan uno por uno: son las paralelas a la guía cada {paso} m, y a campo las traza la máquina copiando la guía.':
    'As três linhas vão como caminhos para sua própria camada, para poder medi-las e exportá-las. Os camalhões em si não se desenham um por um: são as paralelas à guia a cada {paso} m, e no campo a máquina as traça copiando a guia.',

  // ── Las dos salidas y su sección ──
  'Desagüe de parcela': 'Dreno da parcela',
  'Cauce empastado de salida': 'Canal gramado de saída',
  'Ancho': 'Largura',
  'Profundidad': 'Profundidade',
  'Pico': 'Pico',
  'Largo': 'Comprimento',
  'Excavación': 'Escavação',
  'Para {area} ha de aporte con CN {cn} y la tormenta de 10 años y 24 h ({lluvia} mm). Esfuerzo sobre el suelo {efectivo} Pa de {admisible} Pa admisibles. Talud de orilla {talud}:1.':
    'Para {area} ha de contribuição com CN {cn} e a tormenta de 10 anos e 24 h ({lluvia} mm). Tensão sobre o solo {efectivo} Pa de {admisible} Pa admissíveis. Talude de margem {talud}:1.',
  'Ni el cauce más ancho que admite el método baja el esfuerzo del admisible: acá un cauce empastado no alcanza y hace falta revestimiento o estructuras de caída.':
    'Nem o canal mais largo que o método admite baixa a tensão da admissível: aqui um canal gramado não basta e é preciso revestimento ou estruturas de queda.',
  'El esfuerzo pasa de lo que aguanta el pasto antes que de lo que aguanta el suelo.':
    'A tensão passa do que o pasto suporta antes do que o solo suporta.',

  // ── El motor: la banda del surco ──
  'Acá el camellón publicado no se puede trazar': 'Aqui o camalhão publicado não pode ser traçado',
  'El grado del surco sale recortado por la pendiente': 'O grau do sulco sai recortado pela declividade',
  'Con {pend} % de pendiente el camellón publicado no se puede trazar. El surco tiene que correr al {bandaMin} a {bandaMax} %, y el techo de cualquier surco es la mitad de la pendiente del terreno: acá eso da {techo} %, por debajo del piso. Hacen falta {paraElPiso} % de pendiente para que el piso sea alcanzable y {paraLaBanda} % para la banda entera. Y es el caso frecuente del suelo que motiva el camellón: los vertisoles se forman sobre pendientes suaves, en general de menos del 3 %, en llanuras y pisos de valle. Un surco sin pendiente suficiente no drena: encharca, que es exactamente la falla del sistema tradicional etiope.':
    'Com {pend} % de declividade o camalhão publicado não pode ser traçado. O sulco tem que correr a {bandaMin} a {bandaMax} %, e o teto de qualquer sulco é a metade da declividade do terreno: aqui isso dá {techo} %, abaixo do piso. São necessários {paraElPiso} % de declividade para que o piso seja alcançável e {paraLaBanda} % para a faixa inteira. E é o caso frequente do solo que motiva o camalhão: os vertissolos se formam sobre declividades suaves, em geral de menos de 3 %, em planícies e fundos de vale. Um sulco sem declividade suficiente não drena: encharca, que é exatamente a falha do sistema tradicional etíope.',
  'El surco se traza al {grado} % y no al {construido} % construido por el ICRISAT: con {pend} % de pendiente de terreno el techo del estándar —la mitad— deja la banda en {min} a {max} %. La banda publicada es {bandaMin} a {bandaMax} %.':
    'O sulco se traça a {grado} % e não a {construido} % construído pelo ICRISAT: com {pend} % de declividade de terreno o teto do padrão normativo —a metade— deixa a faixa em {min} a {max} %. A faixa publicada é {bandaMin} a {bandaMax} %.',
  'El surco se traza al {grado} %, que es el grado del trazado que el ICRISAT construyó en 1975 y seguía en pie. La banda publicada es {bandaMin} a {bandaMax} % y acá entra completa: con {pend} % de pendiente de terreno, el techo del estándar no la recorta.':
    'O sulco se traça a {grado} %, que é o grau do traçado que o ICRISAT construiu em 1975 e continuava de pé. A faixa publicada é {bandaMin} a {bandaMax} % e aqui entra completa: com {pend} % de declividade de terreno, o teto do padrão normativo não a recorta.',

  // ── El motor: cuándo el camellón no es la obra ──
  'Más de {max} % de pendiente': 'Mais de {max} % de declividade',
  'El camellón se desarrolló para suelos que «seldom occur on slopes greater than {max}%», y acá la pendiente media es de {pct} %. No es que el surco no drene: drena de más, y el elemento que gobierna pasa a ser el cauce empastado que recibe la descarga, que este módulo ubica pero no dimensiona.':
    'O camalhão foi desenvolvido para solos que «seldom occur on slopes greater than {max}%», e aqui a declividade média é de {pct} %. Não é que o sulco não drene: drena demais, e o elemento que governa passa a ser o canal gramado que recebe a descarga, que este módulo localiza mas não dimensiona.',
  'Menos de {umbral} mm al año': 'Menos de {umbral} mm por ano',
  'El camellón es la obra de la zona de lluvia asegurada, y el límite publicado está «approximately at {umbral} mm»: acá llueven {mm} mm. Por debajo de ese límite el camellón se recomendó «with limited success», y la razón es la misma que midieron en el altiplano etíope: la ventaja del surco aparece cuando hay exceso que drenar, y en el año seco del ensayo no hubo diferencia contra el laboreo tradicional «due to limited waterlogging». El surco cuesta igual.':
    'O camalhão é a obra da zona de chuva assegurada, e o limite publicado está «approximately at {umbral} mm»: aqui chovem {mm} mm. Abaixo desse limite o camalhão foi recomendado «with limited success», e a razão é a mesma que mediram no altiplano etíope: a vantagem do sulco aparece quando há excesso a drenar, e no ano seco do ensaio não houve diferença contra o cultivo tradicional «due to limited waterlogging». O sulco custa igual.',
  'Este suelo no es el que motiva el camellón': 'Este solo não é o que motiva o camalhão',
  'El camellón ancho con surco a pendiente se desarrolló para vertisoles, y el diagnóstico de suelo expansivo acá dio negativo. La geometría se traza igual —es un drenaje superficial y sirve en cualquier suelo de infiltración lenta—, pero los números publicados que la sostienen son de vertisol.':
    'O camalhão largo com sulco em declive foi desenvolvido para vertissolos, e o diagnóstico de solo expansivo aqui deu negativo. A geometria se traça igual —é uma drenagem superficial e serve em qualquer solo de infiltração lenta—, mas os números publicados que a sustentam são de vertissolo.',

  // ── El motor: el trazado y sus límites ──
  'No se pudo trazar la línea guía': 'Não foi possível traçar a linha guia',
  'El modelo de elevación no alcanzó para resolver una línea al grado pedido dentro del área: o no hay dato, o el relieve es plano en la escala del modelo.':
    'O modelo de elevação não bastou para resolver uma linha no grau pedido dentro da área: ou não há dado, ou o relevo é plano na escala do modelo.',
  'Hay tramos más suaves que el grado pedido': 'Há trechos mais suaves que o grau pedido',
  'En {suaves} de los {pasos} pasos del trazado el terreno es más suave que el {pedido} % que pide el surco, así que ahí la línea baja por la máxima pendiente y no al grado: el grado medido de la guía es {medido} %. No es un error del trazado, es el terreno, y el surco en esos tramos va a drenar menos de lo que el diseño supone.':
    'Em {suaves} dos {pasos} passos do traçado o terreno é mais suave que os {pedido} % que o sulco pede, de modo que ali a linha desce pela máxima declividade e não no grau: o grau medido da guia é {medido} %. Não é um erro do traçado, é o terreno, e o sulco nesses trechos vai drenar menos do que o projeto supõe.',
  'El grado se replantea con nivel, no sale del modelo': 'O grau se loca com nível, não sai do modelo',
  'Un surco al {grado} % baja {cm} cm cada {paso} m, y ningún modelo de elevación de los que usa la app tiene esa exactitud vertical. Esta geometría da la dirección, el trazado, el ancho de la unidad y dónde va el desagüe; la cota de cada estaca se fija con nivel en el campo. Es el mismo límite que la planilla de replanteo.':
    'Um sulco a {grado} % desce {cm} cm a cada {paso} m, e nenhum modelo de elevação dos que o app usa tem essa exatidão vertical. Esta geometria dá a direção, o traçado, a largura da unidade e onde vai o dreno; a cota de cada estaca se fixa com nível no campo. É o mesmo limite que a planilha de locação.',

  // ── El motor: las salidas ──
  'El desagüe y el cauce están trazados, pero sin sección':
    'O dreno e o canal estão traçados, mas sem seção',
  'Para decir cuánto miden falta {falta}. Por dónde van ya está resuelto; el ancho y la profundidad salen del pico de la tormenta de diseño y del esfuerzo que el suelo aguanta, y sin esos datos un ancho sería inventado.':
    'Para dizer quanto medem falta {falta}. Por onde vão já está resolvido; a largura e a profundidade saem do pico da chuva de projeto e da tensão que o solo suporta, e sem esses dados uma largura seria inventada.',
  'la lámina de la tormenta de 10 años y 24 h': 'a lâmina da tormenta de 10 anos e 24 h',
  'el grupo hidrológico del suelo, para el número de curva':
    'o grupo hidrológico do solo, para o número da curva',
  'la clase textural del suelo del cauce': 'a classe textural do solo do canal',
  'El pico de la tormenta no alcanza para dimensionar una sección en este trazo: o el recorrido no tiene pendiente, o el área de aporte es despreciable.':
    'O pico da tormenta não basta para dimensionar uma seção neste traçado: ou o percurso não tem declividade, ou a área de contribuição é desprezível.',
  'El cauce de salida pide {ancho} m de ancho y {profundo} m de profundidad':
    'O canal de saída pede {ancho} m de largura e {profundo} m de profundidade',
  'Es la sección mínima para el pico de {caudal} m³/s de la tormenta de 10 años y 24 h, con el tapiz más pobre que se espera decidiendo el ancho. Mueve del orden de {suelo} m³ de suelo por cada metro de cauce. El detalle, los avisos de rango y las dos condiciones de estabilidad salen con la sección.':
    'É a seção mínima para o pico de {caudal} m³/s da tormenta de 10 anos e 24 h, com o tapete mais pobre que se espera decidindo a largura. Move da ordem de {suelo} m³ de solo por cada metro de canal. O detalhe, os avisos de faixa de validade e as duas condições de estabilidade saem com a seção.',
  'El surco no termina en una salida': 'O sulco não termina em uma saída',
  'El desagüe trazado desde el final de los camellones no llega a un cauce dentro del área. Es exactamente la falla documentada del sistema tradicional: «no outside drainage is constructed to take the field water», y entonces el agua se queda en el surco. El camellón sin desagüe de parcela y cauce de salida no es una obra de drenaje: es una pileta alargada.':
    'O dreno traçado desde o final dos camalhões não chega a um canal dentro da área. É exatamente a falha documentada do sistema tradicional: «no outside drainage is constructed to take the field water», e então a água fica no sulco. O camalhão sem dreno de parcela e canal de saída não é uma obra de drenagem: é uma piscina alongada.',

  // ─── 2d-24 · Los cuatro motores del bloque de confianza ──────────
  //
  // Vocabulario de obra que se fija acá: tensión (esfuerzo cortante), tapete
  // (tapiz de pasto), voçoroca (cárcava), borda livre (resguardo), talude da
  // margem (talud de la orilla), fenda (grieta de contracción), vertissolo,
  // escoamento (escurrimiento), bacia (cuenca), barragem (represa), vala
  // (zanja), marco (mojón), locar (replantear), pousio (barbecho),
  // práticas conservacionistas, erodibilidade, aba (pestaña).
  //
  // Las citas textuales en inglés quedan en inglés. La única cita que viaja
  // traducida es «no muy significativos» de Escobedo 1988, porque el original
  // publicado es «not very significant» y el castellano ya lo trae vertido:
  // dejarla en castellano adentro del portugués sería citar una traducción
  // ajena como si fuera el original.
  //
  // El suelo expansivo en las tres entregas de papel.
  'Suelo expansivo: la cota de un mojón no es un número fijo':
    'Solo expansivo: a cota de um marco não é um número fixo',
  'Puede ser suelo expansivo: la cota de un mojón no es un número fijo':
    'Pode ser solo expansivo: a cota de um marco não é um número fixo',
  'Esta planilla dice cuánto subir o bajar desde un mojón, y en un suelo que se hincha y se contrae esa cota se mueve con el agua.':
    'Esta planilha diz quanto subir ou descer a partir de um marco, e num solo que incha e contrai essa cota se move com a água.',
  'La extensibilidad lineal medida acá es de {lep} %, que sobre el primer metro son del orden de {cm} cm. Es una cota superior y no un pronóstico —se mide sobre un terrón sin confinar y llevado a seco de estufa, y se toma el máximo del perfil—, pero da el orden de magnitud.':
    'A extensibilidade linear medida aqui é de {lep} %, que sobre o primeiro metro são da ordem de {cm} cm. É um limite superior e não uma previsão —mede-se sobre um torrão sem confinamento e levado a seco de estufa, e toma-se o máximo do perfil—, mas dá a ordem de grandeza.',
  'Cuánto se mueve se mide con la extensibilidad lineal del perfil, que acá no está medida: el diagnóstico salió de la actividad de la arcilla.':
    'Quanto se move mede-se com a extensibilidade linear do perfil, que aqui não está medida: o diagnóstico saiu da atividade da argila.',
  'Replantear en seco y construir en húmedo no dan la misma cota. Dos consecuencias para la hoja: anotar en qué estado estaba el suelo el día que se llenó, y renivelar el mojón de referencia al empezar cada tramo en vez de arrastrar la cota del primero. Y una para la estaca: en seco la superficie está partida por grietas cada {min} a {max} cm y los prismas que quedan entre ellas están sueltos, así que una estaca clavada junto a una grieta no marca nada.':
    'Locar em seco e construir em úmido não dão a mesma cota. Duas consequências para a folha: anotar em que estado estava o solo no dia em que foi preenchida, e renivelar o marco de referência ao começar cada trecho em vez de arrastar a cota do primeiro. E uma para a estaca: em seco a superfície está partida por fendas a cada {min} a {max} cm e os prismas que ficam entre elas estão soltos, de modo que uma estaca fincada junto a uma fenda não marca nada.',
  'Suelo expansivo: esta lista no cotiza la obra que este suelo pide':
    'Solo expansivo: esta lista não orça a obra que este solo pede',
  'Puede ser suelo expansivo: esta lista no cotiza la obra que este suelo pide':
    'Pode ser solo expansivo: esta lista não orça a obra que este solo pede',
  'Dos cosas que la lista no sabe. La primera: el diseño publicado para un suelo expansivo —camellón ancho con el surco a pendiente, desagües de parcela y cauces empastados— no tiene acá ningún renglón, porque lo que se cotiza es la obra que el proyecto dibujó. Si esa obra cambia, la lista cambia entera, y el detalle está en «Análisis de suelo». La segunda, antes de comprar para mover tierra: sobre vertisoles de Etiopía central las obras físicas de conservación dieron resultados «no muy significativos» para mucha mano de obra, y la recomendación publicada fue correr el énfasis al manejo agronómico —materia orgánica, fajas de pasto, cultivo en callejones— antes que a excavar. En este suelo conviene mirar dos veces el renglón de movimiento de suelo y una vez más el de semilla de cobertura.':
    'Duas coisas que a lista não sabe. A primeira: o desenho publicado para um solo expansivo —camalhão largo com o sulco em declive, drenos de parcela e canais gramados— não tem aqui nenhuma linha, porque o que se orça é a obra que o projeto desenhou. Se essa obra muda, a lista muda inteira, e o detalhe está em «Análise de solo». A segunda, antes de comprar para mover terra: sobre vertissolos da Etiópia central as obras físicas de conservação deram resultados «não muito significativos» para muita mão de obra, e a recomendação publicada foi deslocar a ênfase para o manejo agronômico —matéria orgânica, faixas de capim, cultivo em aleias— antes de escavar. Neste solo convém olhar duas vezes a linha de movimento de solo e uma vez mais a de semente de cobertura.',
  'Suelo expansivo: acá los dos modos de equivocarse cuestan caro':
    'Solo expansivo: aqui os dois modos de errar custam caro',
  'Puede ser suelo expansivo: acá los dos modos de equivocarse cuestan caro':
    'Pode ser solo expansivo: aqui os dois modos de errar custam caro',
  'En un suelo común, llegar con el suelo demasiado seco se arregla mojando por aspersión. Acá no: el agua se mete por las grietas y moja las capas hondas dejando la superficie seca, y para mojar de verdad un perfil agrietado hace falta una cantidad grande de lluvia. Y seco, este suelo es imposible de arar con tracción animal y puede ser difícil hasta con maquinaria pesada. Del otro lado, mojado es plástico y pegajoso, y la estructura de la superficie se destruye al pisarla: el laboreo sólo es posible dentro de un rango de humedad angosto. Entonces la ventana no es una banda ancha con los costados peores, es angosta de los dos lados, y el mes bueno es el hombro de la temporada: en el altiplano etíope se ara con las lluvias cortas del arranque, cuando la trabajabilidad es razonable, y no en el centro de la seca ni en el de la lluvia. Si el calendario de abajo deja un solo mes verde, en este suelo ese mes es más corto de lo que parece.':
    'Num solo comum, chegar com o solo demasiado seco se resolve molhando por aspersão. Aqui não: a água entra pelas fendas e molha as camadas fundas deixando a superfície seca, e para molhar de verdade um perfil fendilhado é preciso uma quantidade grande de chuva. E seco, este solo é impossível de arar com tração animal e pode ser difícil até com maquinário pesado. Do outro lado, úmido é plástico e pegajoso, e a estrutura da superfície se destrói ao pisá-la: o preparo do solo só é possível dentro de uma faixa de umidade estreita. Então a janela não é uma banda larga com as bordas piores, é estreita dos dois lados, e o mês bom é o ombro da temporada: no altiplano etíope ara-se com as chuvas curtas do início, quando a trabalhabilidade é razoável, e não no meio da seca nem no meio da chuva. Se o calendário de baixo deixa um único mês verde, neste solo esse mês é mais curto do que parece.',

  // El cauce empastado de salida.
  'El caudal queda afuera de las tablas publicadas': 'A vazão fica fora das tabelas publicadas',
  'Las tablas de diseño del capítulo cubren de {min} a {max} m³/s y acá el pico es de {pico} m³/s. Las ecuaciones no tienen ese corte y la sección está calculada con ellas, pero afuera de ese rango no hay una tabla impresa contra la cual contrastar el resultado. Para un cauce de parcela el caudal suele caer por abajo, que es el lado bueno: la sección sale chica y la gobierna el ancho mínimo de la máquina que la va a mantener, no la hidráulica.':
    'As tabelas de projeto do capítulo cobrem de {min} a {max} m³/s e aqui o pico é de {pico} m³/s. As equações não têm esse corte e a seção está calculada com elas, mas fora dessa faixa não há uma tabela impressa contra a qual contrastar o resultado. Para um canal de parcela a vazão costuma cair por baixo, que é o lado bom: a seção sai pequena e quem a governa é a largura mínima da máquina que vai mantê-la, não a hidráulica.',
  'La pendiente del cauce ({pct} %) está afuera del rango publicado':
    'A declividade do canal ({pct} %) está fora da faixa publicada',
  'Las tablas del capítulo van del {min} al {max} %. Arriba del {max} % un cauce empastado deja de ser la obra que corresponde: el capítulo contempla tapiz de piedra, hormigón o bloques perforados, y eso es otro cálculo. Abajo del {min} % el problema es el inverso y es el mismo del surco del camellón: el agua no se va, se queda.':
    'As tabelas do capítulo vão de {min} a {max} %. Acima de {max} % um canal gramado deixa de ser a obra que corresponde: o capítulo contempla revestimento de pedra, concreto ou blocos perfurados, e isso é outro cálculo. Abaixo de {min} % o problema é o inverso e é o mesmo do sulco do camalhão: a água não vai, fica.',
  'Ni ensanchando el cauce el suelo aguanta el esfuerzo':
    'Nem alargando o canal o solo suporta a tensão',
  'El esfuerzo efectivo que llega al suelo con el tapiz pobre sigue arriba del admisible ({efectivo} contra {admisible} Pa). Ensanchar no alcanza: hay que bajar la pendiente del cauce con saltos, mejorar el tapiz —el factor de cobertura entra en la ecuación— o cambiar de tapiz a piedra u hormigón, que es otro cálculo. Un cauce así se abre en cárcava justo por donde se concentró todo el escurrimiento del lote.':
    'A tensão efetiva que chega ao solo com o tapete pobre segue acima da admissível ({efectivo} contra {admisible} Pa). Alargar não basta: é preciso baixar a declividade do canal com degraus, melhorar o tapete —o fator de cobertura entra na equação— ou trocar o tapete por pedra ou concreto, que é outro cálculo. Um canal assim se abre em voçoroca justamente por onde se concentrou todo o escoamento do lote.',
  'El esfuerzo arranca el pasto antes de mover el suelo':
    'A tensão arranca o capim antes de mover o solo',
  'El esfuerzo total del agua ({total} Pa) pasa el que la vegetación aguanta ({admisible} Pa). Es el caso que el capítulo llama poco frecuente —en la mayoría de los suelos el grano se mueve antes de que el pasto se dañe— y pasa en suelos muy resistentes. La consecuencia es la misma: una vez que el tapiz se abre en un punto, se deshilacha rápido.':
    'A tensão total da água ({total} Pa) passa a que a vegetação suporta ({admisible} Pa). É o caso que o capítulo chama de pouco frequente —na maioria dos solos o grão se move antes de o capim se danificar— e acontece em solos muito resistentes. A consequência é a mesma: uma vez que o tapete se abre num ponto, se desfia rápido.',
  'El talud en la orilla queda en {talud}:1': 'O talude da margem fica em {talud}:1',
  'El capítulo pide revisar el diseño cuando la orilla queda más empinada que {revisar}:1, y no por hidráulica: por el corte del pasto. Un cauce que no se puede cortar con la máquina que hay no mantiene el tapiz, y sin tapiz el cálculo de estabilidad no vale. Conviene ensanchar y achatar la sección.':
    'O capítulo pede revisar o desenho quando a margem fica mais inclinada que {revisar}:1, e não por hidráulica: pelo corte do capim. Um canal que não se pode cortar com a máquina que há não mantém o tapete, e sem tapete o cálculo de estabilidade não vale. Convém alargar e achatar a seção.',
  'La sección es la mínima hidráulica: no trae resguardo ni espacio para sedimento':
    'A seção é a mínima hidráulica: não traz borda livre nem espaço para sedimento',
  'El capítulo lo dice así: las dimensiones calculadas son las mínimas para pasar el caudal y «no incluyen un factor por la profundidad extra que ocupa la sedimentación o el resguardo». Donde la norma local pida resguardo, se suma. Y hay una razón de obra para sumarlo igual: la profundidad tiene que alcanzar para que el surco del camellón descargue sin ahogarse en la boca.':
    'O capítulo diz assim: as dimensões calculadas são as mínimas para passar a vazão e «não incluem um fator pela profundidade extra que ocupa a sedimentação ou a borda livre». Onde a norma local pedir borda livre, soma-se. E há uma razão de obra para somá-la de qualquer jeito: a profundidade tem que bastar para que o sulco do camalhão descarregue sem afogar na boca.',
  'Dimensionado contra la tormenta de {anios} años y {horas} h':
    'Dimensionado contra a tormenta de {anios} anos e {horas} h',
  'Es el criterio del capítulo: el cauce se construye para el pico de «al menos» una tormenta de {anios} años de recurrencia y {horas} h de duración. El «al menos» es del capítulo: varios estándares estatales piden 25 años para algunos usos, y donde haya norma local manda la local.':
    'É o critério do capítulo: o canal se constrói para o pico de «ao menos» uma tormenta de {anios} anos de recorrência e {horas} h de duração. O «ao menos» é do capítulo: vários padrões estaduais pedem 25 anos para alguns usos, e onde houver norma local manda a local.',
  'El esfuerzo admisible del suelo sale de la textura, no del ensayo':
    'A tensão admissível do solo sai da textura, não do ensaio',
  'Está tomado de la tabla 7–1, que reparte los suelos en cuatro categorías por clase textural. El capítulo ofrece una vía más fina —índice de plasticidad y relación de vacíos, con dos figuras y una corrección— que acequia no puede recorrer porque no tiene el índice de plasticidad del perfil. Si hay un ensayo de laboratorio del suelo del cauce, ese número manda sobre este.':
    'Está tomado da tabela 7–1, que reparte os solos em quatro categorias por classe textural. O capítulo oferece um caminho mais fino —índice de plasticidade e índice de vazios, com duas figuras e uma correção— que acequia não pode percorrer porque não tem o índice de plasticidade do perfil. Se houver um ensaio de laboratório do solo do canal, esse número manda sobre este.',
  // La hidrología del predio: lo que se asumió y dónde no alcanza.
  'Sin datos de suelo: asumí grupo hidrológico {grupo}':
    'Sem dados de solo: assumi grupo hidrológico {grupo}',
  'El grupo define cuánta lluvia infiltra. Cargá Suelo para que el CN y la infiltración salgan del perfil real del predio.':
    'O grupo define quanta chuva infiltra. Carregue Solo para que o CN e a infiltração saiam do perfil real da propriedade.',
  'Sin datos de cobertura: asumí pastura en estado regular':
    'Sem dados de cobertura: assumi pastagem em estado regular',
  'Cargá Cobertura para que el CN se componga con el bosque, pastizal y cultivo reales del predio en lugar de un valor único.':
    'Carregue Cobertura para que o CN se componha com a mata, o campo e o cultivo reais da propriedade em lugar de um valor único.',
  '{pct} % del predio con cobertura sin equivalencia SCS':
    '{pct} % da propriedade com cobertura sem equivalência SCS',
  'Ese porcentaje quedó fuera del promedio ponderado. El CN sale del resto del predio.':
    'Essa porcentagem ficou fora da média ponderada. O CN sai do resto da propriedade.',
  'CN compuesto por cobertura satelital': 'CN composto por cobertura de satélite',
  'WorldCover no distingue el estado de manejo, así que pasturas y cultivos se toman en condición regular. Si tu manejo es mejor que eso, el CN real es más bajo (menos escorrentía).':
    'O WorldCover não distingue o estado de manejo, então pastagens e cultivos são tomados em condição regular. Se o seu manejo é melhor que isso, o CN real é mais baixo (menos escoamento).',
  'Sin tormenta de diseño: asumí {mm} mm': 'Sem tormenta de projeto: assumi {mm} mm',
  'Es un número inventado, no el de tu lugar. Cargá Clima → Extremos para que la lluvia salga del ajuste de Gumbel sobre 30+ años de tu ubicación.':
    'É um número inventado, não o do seu lugar. Carregue Clima → Extremos para que a chuva saia do ajuste de Gumbel sobre 30+ anos da sua localização.',
  'T{t} extrapolado desde {anios} años de serie':
    'T{t} extrapolado a partir de {anios} anos de série',
  'Estás pidiendo una recurrencia más larga que la serie disponible. El valor sale de la cola de la distribución, no de un evento observado. Para dimensionar, T{t} con {anios} años es una extrapolación fuerte.':
    'Você está pedindo uma recorrência mais longa que a série disponível. O valor sai da cauda da distribuição, não de um evento observado. Para dimensionar, T{t} com {anios} anos é uma extrapolação forte.',
  'Serie climática corta ({anios} años)': 'Série climática curta ({anios} anos)',
  'Gumbel se banca series cortas pero pierde precisión en las recurrencias altas. Tomá el número como orden de magnitud.':
    'Gumbel aguenta séries curtas, mas perde precisão nas recorrências altas. Tome o número como ordem de grandeza.',
  'La tormenta no está calibrada y el dato local llueve un {pct} % más':
    'A tormenta não está calibrada e o dado local chove {pct} % mais',
  'El total anual de esta serie se escaló a un pluviómetro, pero la tormenta de diseño sigue saliendo de la serie cruda: el escalado lineal corrige la media y no la distribución, así que multiplicar el cuantil de Gumbel por el mismo factor no tendría respaldo. El efecto práctico es que esta lluvia de diseño queda del lado corto. Mientras no haya una serie diaria de estación, subir un escalón el período de retorno es la forma barata de cubrirlo.':
    'O total anual desta série foi escalado a um pluviômetro, mas a tormenta de projeto continua saindo da série crua: o escalonamento linear corrige a média e não a distribuição, de modo que multiplicar o quantil de Gumbel pelo mesmo fator não teria respaldo. O efeito prático é que esta chuva de projeto fica do lado curto. Enquanto não houver uma série diária de estação, subir um degrau o período de retorno é a forma barata de cobrir isso.',
  'Con este CN y esta lluvia, el SCS da escurrimiento cero':
    'Com este CN e esta chuva, o SCS dá escoamento zero',
  'CN {cn} sobre {mm} mm: toda la lluvia se va en abstracción inicial e infiltración. Es un resultado válido (suelo permeable y bien cubierto) pero no sirve para dimensionar: subí el período de retorno.':
    'CN {cn} sobre {mm} mm: toda a chuva se vai em abstração inicial e infiltração. É um resultado válido (solo permeável e bem coberto), mas não serve para dimensionar: suba o período de retorno.',
  'Suelo, cobertura y clima cargados': 'Solo, cobertura e clima carregados',
  'El CN, la tormenta y el coeficiente salen de datos del predio, no de supuestos.':
    'O CN, a tormenta e o coeficiente saem de dados da propriedade, não de suposições.',
  'El relieve llegó escalonado: {pct} % de los nodos repite la cota de su vecino':
    'O relevo chegou escalonado: {pct} % dos nós repete a cota do vizinho',
  'El servicio devolvió una cota por nodo en vez del ráster: cada valor es el píxel más cercano, sin interpolar. Sobre esas mesetas el modelo de flujo no encuentra por dónde baja el agua, así que todo lo que dependa de escorrentías —cuenca, represa, erosión, swales, keyline— puede salir vacío o muy por debajo de lo real. Volvé a cargar la topografía en unos minutos: el relieve se vuelve a pedir y, si el servicio responde, llega interpolado.':
    'O serviço devolveu uma cota por nó em vez do raster: cada valor é o pixel mais próximo, sem interpolar. Sobre esses patamares o modelo de fluxo não encontra por onde desce a água, de modo que tudo o que dependa de escoamentos —bacia, barragem, erosão, swales, keyline— pode sair vazio ou muito abaixo do real. Carregue a topografia de novo em alguns minutos: o relevo é pedido outra vez e, se o serviço responder, chega interpolado.',
  'La grilla se pidió más fina que la fuente y los valores llegaron repetidos en vez de interpolados. Sobre esas mesetas el modelo de flujo no encuentra por dónde baja el agua, así que todo lo que dependa de escorrentías —cuenca, represa, erosión, swales, keyline— puede salir vacío o muy por debajo de lo real. Volvé a cargar la topografía en unos minutos: el relieve se vuelve a pedir y, si el servicio responde, llega interpolado.':
    'A grade foi pedida mais fina que a fonte e os valores chegaram repetidos em vez de interpolados. Sobre esses patamares o modelo de fluxo não encontra por onde desce a água, de modo que tudo o que dependa de escoamentos —bacia, barragem, erosão, swales, keyline— pode sair vazio ou muito abaixo do real. Carregue a topografia de novo em alguns minutos: o relevo é pedido outra vez e, se o serviço responder, chega interpolado.',
  'DEM de {res} m para {objeto} de {area} ha': 'DEM de {res} m para {objeto} de {area} ha',
  'Entra en unas {celdas} celdas de lado: cada celda del modelo cubre {ha} ha. El resultado es orientativo — para replantear, cargá un DEM propio (dron o LiDAR) en Topografía.':
    'Entra em umas {celdas} células de lado: cada célula do modelo cobre {ha} ha. O resultado é orientativo — para locar, carregue um DEM próprio (drone ou LiDAR) em Topografia.',
  'DEM de {res} m: resolución justa para {area} ha':
    'DEM de {res} m: resolução no limite para {area} ha',
  'Alcanza para ver la forma del terreno y decidir, no para cotas de obra.':
    'Basta para ver a forma do terreno e decidir, não para cotas de obra.',
  'Pendiente media {pct} %: fuera del rango de swales':
    'Declividade média {pct} %: fora da faixa dos swales',
  'Por encima de 15 % las zanjas a nivel se vuelven inestables y el talud aguas abajo falla. En esa pendiente corresponden terrazas, andenes o forestación, no swales.':
    'Acima de 15 % as valas em nível se tornam instáveis e o talude de jusante falha. Nessa declividade cabem terraços, patamares ou florestamento, não swales.',
  'Pendiente media {pct} %: terreno casi llano':
    'Declividade média {pct} %: terreno quase plano',
  'Con tan poca pendiente el agua no se concentra: las curvas de nivel se separan muchísimo y el trazado pierde sentido. Revisá si el problema es de anegamiento (drenaje) y no de escorrentía.':
    'Com tão pouca declividade a água não se concentra: as curvas de nível se separam muitíssimo e o traçado perde sentido. Verifique se o problema é de encharcamento (drenagem) e não de escoamento.',
  'La cuenca de aporte excede la grilla cargada':
    'A bacia de contribuição excede a grade carregada',
  'Parte del agua que llega viene de afuera del área calculada, así que el volumen está SUBESTIMADO. Ampliá la topografía más allá del límite del predio.':
    'Parte da água que chega vem de fora da área calculada, de modo que o volume está SUBESTIMADO. Amplie a topografia além do limite da propriedade.',
  // La salud del cálculo: la cuenca, la represa, la erosión, la obra sobre
  // suelo expansivo y el paisaje de lámina.
  'La cuenca está acotada al terreno': 'A bacia está limitada ao terreno',
  'Se cortó en el límite del predio, así que el área de aporte —y con ella el volumen y el caudal pico— está SUBESTIMADA. Usá "Extender hasta la divisoria real" para que suba hasta el filo, aunque se salga del lote.':
    'Cortou-se no limite da propriedade, de modo que a área de contribuição —e com ela o volume e a vazão de pico— está SUBESTIMADA. Use "Estender até o divisor de águas real" para que suba até a crista, mesmo que saia do lote.',
  'Grupo hidrológico elegido a mano': 'Grupo hidrológico escolhido à mão',
  'El grupo define cuánta lluvia infiltra antes de escurrir: entre A y D, el mismo aguacero puede escurrir el triple. Analizá el suelo (pestaña Suelo) para que salga del perfil real.':
    'O grupo define quanta chuva infiltra antes de escoar: entre A e D, o mesmo aguaceiro pode escoar o triplo. Analise o solo (aba Solo) para que saia do perfil real.',
  'Tormenta de diseño puesta a mano ({mm} mm)': 'Tormenta de projeto posta à mão ({mm} mm)',
  'Es un número tuyo, no el de tu lugar. Cargá Clima → Extremos y la lluvia sale del ajuste de Gumbel sobre la serie de tu ubicación: el vertedero se dimensiona con eso.':
    'É um número seu, não o do seu lugar. Carregue Clima → Extremos e a chuva sai do ajuste de Gumbel sobre a série da sua localização: o vertedouro se dimensiona com isso.',
  'Con este CN y esta lluvia el SCS da escurrimiento cero':
    'Com este CN e esta chuva o SCS dá escoamento zero',
  'CN {cn} sobre {mm} mm: toda la lluvia se va en abstracción inicial e infiltración. Es un resultado válido, pero no sirve para dimensionar nada: subí la tormenta de diseño al T50 o T100.':
    'CN {cn} sobre {mm} mm: toda a chuva se vai em abstração inicial e infiltração. É um resultado válido, mas não serve para dimensionar nada: suba a tormenta de projeto ao T50 ou T100.',
  'Cuenca de {area} ha: fuera del rango de Kirpich':
    'Bacia de {area} ha: fora da faixa de validade de Kirpich',
  'La fórmula del tiempo de concentración se calibró en cuencas de hasta ~{max} ha. Más grande que eso, subestima el tc y por lo tanto SOBREESTIMA el caudal pico: queda del lado seguro para el vertedero, pero no es el caudal real.':
    'A fórmula do tempo de concentração foi calibrada em bacias de até ~{max} ha. Maior que isso, subestima o tc e portanto SOBRESTIMA a vazão de pico: fica do lado seguro para o vertedouro, mas não é a vazão real.',
  'Arriba de ~{max} ha el método racional tampoco corresponde: en cuencas así hace falta un hidrograma con tránsito, no un pico de fórmula.':
    'Acima de ~{max} ha o método racional também não cabe: em bacias assim é preciso um hidrograma com propagação, não um pico de fórmula.',
  'Pendiente media {pct} %: fuera del {min}–{max} % de Kirpich':
    'Declividade média {pct} %: fora do {min}–{max} % de Kirpich',
  'En terreno tan llano el agua no se encauza: se extiende en lámina y tarda bastante más de lo que dice la fórmula. El tiempo de concentración queda CORTO y el caudal pico, alto. Sirve para dimensionar del lado seguro; no lo tomes como el caudal que va a pasar.':
    'Em terreno tão plano a água não se encaixa num canal: se espalha em lâmina e demora bem mais do que diz a fórmula. O tempo de concentração fica CURTO e a vazão de pico, alta. Serve para dimensionar do lado seguro; não a tome como a vazão que vai passar.',
  'En pendientes así de fuertes la fórmula extrapola hacia arriba. Con una obra que no perdone, verificá el tiempo de concentración con el método de velocidades del NRCS (NEH-630, cap. 15).':
    'Em declividades assim fortes a fórmula extrapola para cima. Com uma obra que não perdoa, verifique o tempo de concentração com o método das velocidades do NRCS (NEH-630, cap. 15).',
  'Tiempo de concentración ajustado ×{factor}: {sin} → {con} min':
    'Tempo de concentração ajustado ×{factor}: {sin} → {con} min',
  'Kirpich se calibró en cuencas con cauce definido, y el agua desparramada sobre el suelo tarda alrededor del doble. El factor es el publicado (FHWA HEC-22; Rossmiller 1980), no un ajuste nuestro. Si el recorrido de tu cuenca va por una cuneta, una zanja o un arroyito ya formado, el factor no corresponde y el tc real está más cerca del valor sin ajustar.':
    'Kirpich foi calibrado em bacias com canal definido, e a água espalhada sobre o solo demora cerca do dobro. O fator é o publicado (FHWA HEC-22; Rossmiller 1980), não um ajuste nosso. Se o percurso da sua bacia vai por uma sarjeta, uma vala ou um riachinho já formado, o fator não cabe e o tc real está mais perto do valor sem ajuste.',
  'CN {cn} elegido a mano · la cobertura satelital da {cnPredio}':
    'CN {cn} escolhido à mão · a cobertura de satélite dá {cnPredio}',
  'La cobertura que elegiste escurre MÁS que la que ve el satélite sobre el predio. Si la cuenca cae mayormente adentro del lote, revisá la cobertura; si viene de campos vecinos con otro uso, está bien que difieran.':
    'A cobertura que você escolheu escoa MAIS que a que o satélite vê sobre a propriedade. Se a bacia cai majoritariamente dentro do lote, revise a cobertura; se vem de campos vizinhos com outro uso, está certo que difiram.',
  'La cobertura que elegiste escurre MENOS que la que ve el satélite sobre el predio. Si la cuenca cae mayormente adentro del lote, revisá la cobertura; si viene de campos vecinos con otro uso, está bien que difieran.':
    'A cobertura que você escolheu escoa MENOS que a que o satélite vê sobre a propriedade. Se a bacia cai majoritariamente dentro do lote, revise a cobertura; se vem de campos vizinhos com outro uso, está certo que difiram.',
  'El pico sale de una ráfaga de {dur} min a {intensidad} mm/h':
    'O pico sai de uma rajada de {dur} min a {intensidad} mm/h',
  'El volumen es de todo el evento de 24 h; el caudal pico, no: lo produce la ráfaga corta que coincide con el tiempo de concentración. Como el clima sólo da la lámina diaria, esa ráfaga se desagrega con la ley potencia P(d) = P(24h)·(d/24)^0.30, que es la aproximación empírica clásica. Si conseguís curvas IDF de una estación cercana, mandan ellas.':
    'O volume é de todo o evento de 24 h; a vazão de pico, não: quem a produz é a rajada curta que coincide com o tempo de concentração. Como o clima só dá a lâmina diária, essa rajada se desagrega com a lei de potência P(d) = P(24h)·(d/24)^0.30, que é a aproximação empírica clássica. Se você conseguir curvas IDF de uma estação próxima, mandam elas.',
  'Acá el tc dio menos de {dur} min y se recortó ahí: abajo de eso la ley se dispara y daría una intensidad irreal.':
    'Aqui o tc deu menos de {dur} min e foi cortado ali: abaixo disso a lei dispara e daria uma intensidade irreal.',
  'Suelo expansivo: este perfil tiene dos infiltraciones, no una':
    'Solo expansivo: este perfil tem duas infiltrações, não uma',
  'Puede ser suelo expansivo: serían dos infiltraciones, no una':
    'Pode ser solo expansivo: seriam duas infiltrações, não uma',
  'Las grietas de contracción controlan la infiltración mientras están abiertas, incluso rellenas de material de la superficie (WRB 2022). Medido en el vertisol del ICRISAT: 76 mm/h en la primera media hora, 34 en la segunda, 4 en la segunda hora y 0,21 ± 0,1 después de 144 h. Un factor 360 entre el suelo agrietado y el sellado, y el CN describe uno de los dos estados. Para la tormenta de diseño el estado sellado es el que corresponde —un T10 o un T50 cae con el perfil ya húmedo y las grietas cerradas—, así que este caudal pico no cambia. Lo que sí queda sobreestimado es el coeficiente ANUAL que usa la represa: miralo en esa pestaña.':
    'As fendas de contração controlam a infiltração enquanto estão abertas, mesmo preenchidas com material da superfície (WRB 2022). Medido no vertissolo do ICRISAT: 76 mm/h na primeira meia hora, 34 na segunda, 4 na segunda hora e 0,21 ± 0,1 depois de 144 h. Um fator 360 entre o solo fendilhado e o selado, e o CN descreve um dos dois estados. Para a tormenta de projeto o estado selado é o que corresponde —um T10 ou um T50 cai com o perfil já úmido e as fendas fechadas—, de modo que esta vazão de pico não muda. O que sim fica sobrestimado é o coeficiente ANUAL que a barragem usa: olhe-o nessa aba.',
  'CN en humedad antecedente media (AMC II)': 'CN em umidade antecedente média (AMC II)',
  'El método asume el suelo en estado medio al empezar a llover. Si el aguacero cae sobre suelo ya saturado —dos días de lluvia seguidos— el escurrimiento real puede ser cerca del doble. Para obras que no perdonan, dimensioná con la tormenta de mayor recurrencia.':
    'O método assume o solo em estado médio ao começar a chover. Se o aguaceiro cai sobre solo já saturado —dois dias de chuva seguidos— o escoamento real pode ser perto do dobro. Para obras que não perdoam, dimensione com a tormenta de maior recorrência.',
  'Sin clima cargado no hay balance': 'Sem clima carregado não há balanço',
  'La simulación necesita la lluvia y la evapotranspiración mes a mes. Cargá la pestaña Clima.':
    'A simulação precisa da chuva e da evapotranspiração mês a mês. Carregue a aba Clima.',
  'Infiltración del vaso asumida en {mm} mm/día': 'Infiltração do vaso assumida em {mm} mm/dia',
  'Es el valor típico de un vaso en suelo medio. Analizá el suelo (pestaña Suelo) y sabrás si el terreno retiene o si hay que impermeabilizar: entre un vaso arcilloso y uno arenoso, la pérdida cambia de 1 a 10.':
    'É o valor típico de um vaso em solo médio. Analise o solo (aba Solo) e saberá se o terreno retém ou se é preciso impermeabilizar: entre um vaso argiloso e um arenoso, a perda muda de 1 para 10.',
  'Suelo grupo A (arenoso): el vaso pierde agua': 'Solo grupo A (arenoso): o vaso perde água',
  'Con {mm} mm/día el modelo está siendo optimista para un suelo así — es de los que se vacían solos. Contá con impermeabilizar (arcilla compactada, bentonita o membrana) o subí la infiltración a 8–15 mm/día para ver el caso realista.':
    'Com {mm} mm/dia o modelo está sendo otimista para um solo assim — é dos que se esvaziam sozinhos. Conte com impermeabilizar (argila compactada, bentonita ou membrana) ou suba a infiltração a 8–15 mm/dia para ver o caso realista.',
  'Suelo grupo B: vaso medianamente permeable': 'Solo grupo B: vaso medianamente permeável',
  '{mm} mm/día es razonable, pero es el parámetro más incierto de toda la simulación. Si la represa es clave, hacé un pozo de infiltración en el sitio antes de excavar.':
    '{mm} mm/dia é razoável, mas é o parâmetro mais incerto de toda a simulação. Se a barragem é decisiva, faça um poço de infiltração no local antes de escavar.',
  'Suelo grupo {grupo}: buen vaso': 'Solo grupo {grupo}: bom vaso',
  'Los suelos pesados retienen: la infiltración cargada probablemente esté del lado conservador. Lo mismo que hace bueno al vaso hace mala la infiltración de la cuenca — por eso también escurre más y la llena antes.':
    'Os solos pesados retêm: a infiltração carregada provavelmente está do lado conservador. O mesmo que faz o vaso bom faz ruim a infiltração da bacia — por isso também escoa mais e a enche antes.',
  'Área de aporte puesta a mano ({ha} ha)': 'Área de contribuição posta à mão ({ha} ha)',
  'Todo el llenado sale de ese número: si está al doble, la represa "aguanta" en la pantalla y se seca en el campo. Marcá la cuenca en la pestaña Cuenca o desde el muro para que la calcule el relieve.':
    'Todo o enchimento sai desse número: se está no dobro, a barragem "aguenta" na tela e seca no campo. Marque a bacia na aba Bacia ou a partir do barramento para que o relevo a calcule.',
  'El balance corre sobre el año promedio': 'O balanço roda sobre o ano médio',
  'Son las normales mensuales, no una serie de años. Un año seco real cae bastante por debajo de esta curva: si la confiabilidad da justa en el año medio, en el año seco no alcanza. Miralo como el mejor caso razonable.':
    'São as normais mensais, não uma série de anos. Um ano seco real cai bem abaixo desta curva: se a confiabilidade dá no limite no ano médio, no ano seco não basta. Olhe isso como o melhor caso razoável.',
  'Suelo expansivo: el aporte anual está sobreestimado':
    'Solo expansivo: a contribuição anual está sobrestimada',
  'Puede ser suelo expansivo, y entonces el aporte anual está sobreestimado':
    'Pode ser solo expansivo, e então a contribuição anual está sobrestimada',
  'No cambia el vaso —un suelo así retiene—: cambia el agua que llega. Lo que hay que hacer es bajar el coeficiente a mano hacia el extremo inferior y ver si la represa sigue aguantando; si no aguanta, el dato que decide no es un pozo de infiltración sino el escurrimiento medido de una temporada en el mismo predio.':
    'Não muda o vaso —um solo assim retém—: muda a água que chega. O que se deve fazer é baixar o coeficiente à mão para o extremo inferior e ver se a barragem continua aguentando; se não aguenta, o dado que decide não é um poço de infiltração e sim o escoamento medido de uma temporada na mesma propriedade.',
  'Acá el coeficiente de escorrentía es ANUAL': 'Aqui o coeficiente de escoamento é ANUAL',
  'Es la fracción de la lluvia del año que llega al vaso, y es bastante menor que el coeficiente de un aguacero (el que usan Swales y Cuenca). No los mezcles: con el de evento, la represa se llenaría en la pantalla tres veces de más.':
    'É a fração da chuva do ano que chega ao vaso, e é bem menor que o coeficiente de um aguaceiro (o que Swales e Bacia usam). Não os misture: com o de evento, a barragem se encheria na tela três vezes a mais.',
  'Sin cobertura: el mapa es puro relieve': 'Sem cobertura: o mapa é puro relevo',
  'Con pendiente y flujo solos, un monte cerrado y un barbecho en la misma ladera se pintan igual. Cargá Cobertura y entra el factor C de la USLE, que es el que más mueve la erosión real.':
    'Com declividade e fluxo apenas, uma mata fechada e um pousio na mesma encosta se pintam igual. Carregue Cobertura e entra o fator C da USLE, que é o que mais move a erosão real.',
  'La cobertura entra como magnitud, no como dibujo':
    'A cobertura entra como magnitude, não como desenho',
  'WorldCover llega como porcentajes del predio, no celda por celda, así que C corre los umbrales de severidad para todo el lote — no puede señalar cuál rincón está pelado.':
    'O WorldCover chega como porcentagens da propriedade, não célula por célula, de modo que o C desloca os limiares de severidade para todo o lote — não pode apontar qual canto está pelado.',
  'El mapa es relativo a ESTE predio': 'O mapa é relativo a ESTA propriedade',
  'El índice se normaliza contra el propio terreno, así que siempre va a haber celdas en rojo aunque el lote entero sea suave (y al revés). Sirve para decidir dónde proteger primero adentro del predio, no para comparar un campo con otro.':
    'O índice se normaliza contra o próprio terreno, de modo que sempre vai haver células em vermelho mesmo que o lote inteiro seja suave (e ao contrário). Serve para decidir onde proteger primeiro dentro da propriedade, não para comparar um campo com outro.',
  'La pérdida en t/ha/año es una banda, no un número':
    'A perda em t/ha/ano é uma faixa, não um número',
  'A = R·K·LS·C·P. La erosividad R sale de una regresión global sobre la lluvia anual{lluvia}, K de la tabla de valores típicos por textura corregida por materia orgánica, y LS de la pendiente media y la longitud de ladera de cada clase sobre el DEM.':
    'A = R·K·LS·C·P. A erosividade R sai de uma regressão global sobre a chuva anual{lluvia}, o K da tabela de valores típicos por textura corrigida por matéria orgânica, e o LS da declividade média e do comprimento de encosta de cada classe sobre o DEM.',
  'A = R·K·LS·C·P. La erosividad R sale de una regresión global sobre la lluvia anual{lluvia}, K de la tabla de valores típicos por textura ({textura}) corregida por materia orgánica, y LS de la pendiente media y la longitud de ladera de cada clase sobre el DEM.':
    'A = R·K·LS·C·P. A erosividade R sai de uma regressão global sobre a chuva anual{lluvia}, o K da tabela de valores típicos por textura ({textura}) corrigida por matéria orgânica, e o LS da declividade média e do comprimento de encosta de cada classe sobre o DEM.',
  'Por eso se muestra una banda de ×÷2: sirve para saber si estás arriba o abajo de la tolerancia, no para llevar al papel.':
    'Por isso se mostra uma faixa de ×÷2: serve para saber se você está acima ou abaixo da tolerância, não para levar ao papel.',
  'Se asume P = 1: sin prácticas de conservación':
    'Assume-se P = 1: sem práticas conservacionistas',
  'La app no sabe si hay terrazas, siembra en contorno o fajas. Si las hay, la pérdida real es menor —hasta la mitad con contorno en pendientes medias—. Se asume que no, porque suponer que sí subestimaría, que es el error caro.':
    'O app não sabe se há terraços, plantio em contorno ou faixas. Se houver, a perda real é menor —até a metade com contorno em declividades médias—. Assume-se que não, porque supor que sim subestimaria, que é o erro caro.',
  'Índice de relieve y cobertura, no USLE completa':
    'Índice de relevo e cobertura, não USLE completa',
  'Falta la erodabilidad del suelo (K) y las prácticas de conservación (P). Tu suelo es {textura}: los limosos se van con mucha menos energía que los arcillosos, así que la misma ladera puede erosionar bastante más o menos que lo que muestra el mapa. Cargá Clima y se completa la USLE con la pérdida en t/ha/año.':
    'Falta a erodibilidade do solo (K) e as práticas conservacionistas (P). Seu solo é {textura}: os siltosos se vão com muito menos energia que os argilosos, de modo que a mesma encosta pode erodir bem mais ou menos do que o mapa mostra. Carregue Clima e a USLE se completa com a perda em t/ha/ano.',
  'Falta la erodabilidad del suelo (K) y las prácticas de conservación (P). Un suelo limoso se va con mucha menos energía que uno arcilloso sobre la misma pendiente. Con Clima y Suelo cargados, la app cierra la USLE y estima la pérdida en t/ha/año.':
    'Falta a erodibilidade do solo (K) e as práticas conservacionistas (P). Um solo siltoso se vai com muito menos energia que um argiloso sobre a mesma declividade. Com Clima e Solo carregados, o app fecha a USLE e estima a perda em t/ha/ano.',
  'El tiempo de vaciado de la zanja sale de un solo Ksat y este suelo tiene dos: medido en el mismo vertisol, {agrietado} mm/h en la primera media hora contra {sellado} mm/h después de 144 horas, un factor 360 entre el suelo agrietado y el sellado.':
    'O tempo de esvaziamento da vala sai de um só Ksat e este solo tem dois: medido no mesmo vertissolo, {agrietado} mm/h na primeira meia hora contra {sellado} mm/h depois de 144 horas, um fator 360 entre o solo fendilhado e o selado.',
  'Cargá el suelo y el panel puede poner el vaciado entre los dos extremos.':
    'Carregue o solo e o painel pode pôr o esvaziamento entre os dois extremos.',
  'El perfil de acá declara {ksat} mm/h, así que la misma zanja se vaciaría unas {rapido} veces más rápido con el suelo recién agrietado. El número que muestra el panel no es ninguno de los dos.':
    'O perfil daqui declara {ksat} mm/h, de modo que a mesma vala se esvaziaria umas {rapido} vezes mais rápido com o solo recém-fendilhado. O número que o painel mostra não é nenhum dos dois.',
  'El perfil de acá declara {ksat} mm/h, así que la misma zanja se vaciaría unas {lento} veces más lento con el perfil húmedo y las grietas cerradas. El número que muestra el panel no es ninguno de los dos.':
    'O perfil daqui declara {ksat} mm/h, de modo que a mesma vala se esvaziaria umas {lento} vezes mais lento com o perfil úmido e as fendas fechadas. O número que o painel mostra não é nenhum dos dois.',
  'El perfil de acá declara {ksat} mm/h, así que la misma zanja se vaciaría unas {rapido} veces más rápido con el suelo recién agrietado y unas {lento} veces más lento con el perfil húmedo y las grietas cerradas. El número que muestra el panel no es ninguno de los dos.':
    'O perfil daqui declara {ksat} mm/h, de modo que a mesma vala se esvaziaria umas {rapido} vezes mais rápido com o solo recém-fendilhado e umas {lento} vezes mais lento com o perfil úmido e as fendas fechadas. O número que o painel mostra não é nenhum dos dois.',
  'El diseño publicado para este suelo no es una zanja a nivel: es un camellón ancho con el surco a pendiente, entre {min} y {max} %, que termina en desagües de parcela y cauces empastados. El surco está ahí para sacar el exceso y evitar el encharcamiento, y el lomo del camellón es el que conserva humedad. En el altiplano etíope el mismo camellón sólo rindió más donde la lluvia era alta: en el año seco del ensayo no hubo diferencia, justamente porque no hubo exceso que drenar.':
    'O desenho publicado para este solo não é uma vala em nível: é um camalhão largo com o sulco em declive, entre {min} e {max} %, que termina em drenos de parcela e canais gramados. O sulco está ali para tirar o excesso e evitar o encharcamento, e a crista do camalhão é a que conserva umidade. No altiplano etíope o mesmo camalhão só rendeu mais onde a chuva era alta: no ano seco do ensaio não houve diferença, justamente porque não houve excesso a drenar.',
  'Suelo expansivo: la zanja a nivel no es la obra que se publica para este suelo':
    'Solo expansivo: a vala em nível não é a obra que se publica para este solo',
  'Puede ser suelo expansivo, y entonces la zanja a nivel no es la obra':
    'Pode ser solo expansivo, e então a vala em nível não é a obra',
  'Lo que corresponde no es borrar la zanja sino decidirla por el clima y por el destino del agua. Si el limitante es la seca hay poco que juntar: en los años de menos de 500 mm el escurrimiento medido no llegó al 2 %. Si la lluvia se concentra, el riesgo es el contrario —agua parada sobre un perfil que ya está lleno—, y ahí el surco va con pendiente y termina en un cauce empastado, no cerrado a nivel. El dato que decide no es un ensayo de infiltración puntual, que daría cualquiera de los dos valores según el día, sino el escurrimiento medido de una temporada en el mismo predio.':
    'O que cabe não é apagar a vala e sim decidi-la pelo clima e pelo destino da água. Se o limitante é a seca há pouco a juntar: nos anos de menos de 500 mm o escoamento medido não chegou a 2 %. Se a chuva se concentra, o risco é o contrário —água parada sobre um perfil que já está cheio—, e aí o sulco vai com declividade e termina em um canal gramado, não fechado em nível. O dado que decide não é um ensaio de infiltração pontual, que daria qualquer um dos dois valores conforme o dia, e sim o escoamento medido de uma temporada na mesma propriedade.',
  'Suelo expansivo: el surco necesita más pendiente que el piso del estándar':
    'Solo expansivo: o sulco precisa de mais declividade que o piso do padrão normativo',
  'Puede ser suelo expansivo, y entonces el surco necesita más pendiente':
    'Pode ser solo expansivo, e então o sulco precisa de mais declividade',
  'El patrón de líneas clave mueve el agua con una deriva, así que la geometría no es el problema acá: es la misma idea que el surco del camellón. El problema sería leerlo como obra de retención.':
    'O padrão de linhas-chave move a água com uma deriva, de modo que a geometria não é o problema aqui: é a mesma ideia do sulco do camalhão. O problema seria lê-lo como obra de retenção.',
  'Esa banda de {min} a {max} % es de dos a cuatro veces el piso de {piso} % que la app ya le aplica a cualquier suelo de infiltración lenta.':
    'Essa faixa de {min} a {max} % é de duas a quatro vezes o piso de {piso} % que o app já aplica a qualquer solo de infiltração lenta.',
  'El techo de la deriva es la mitad de la pendiente del terreno, así que para que la banda llegue al {max} % del diseño publicado hace falta un {necesaria} % de pendiente. Generá el patrón y el panel compara la banda de acá contra esa.':
    'O teto da deriva é a metade da declividade do terreno, de modo que para que a faixa chegue a {max} % do desenho publicado é preciso {necesaria} % de declividade. Gere o padrão e o painel compara a faixa daqui contra essa.',
  'Acá el techo de la banda es {techo} % y no llega ni al piso de {min} % de ese diseño: con esta pendiente de terreno el surco no puede drenar como el diseño pide, porque el techo es la mitad de la pendiente y harían falta {necesaria} % para llegar al extremo superior. En un terreno así de plano la herramienta no es el patrón de cultivo sino el desagüe de parcela.':
    'Aqui o teto da faixa é {techo} % e não chega nem ao piso de {min} % desse desenho: com esta declividade de terreno o sulco não pode drenar como o desenho pede, porque o teto é a metade da declividade e seriam precisos {necesaria} % para chegar ao extremo superior. Em um terreno assim plano a ferramenta não é o padrão de cultivo e sim o dreno da parcela.',
  'Acá el techo de la banda es {techo} %, así que entra en la mitad baja de la banda publicada: el surco puede drenar, pero sin margen. Llevalo al techo y no al piso.':
    'Aqui o teto da faixa é {techo} %, de modo que entra na metade baixa da faixa publicada: o sulco pode drenar, mas sem margem. Leve-o ao teto e não ao piso.',
  'Acá el techo de la banda es {techo} %, así que la banda publicada entra entera: apuntá al {min} a {max} % y no al piso de {piso} % del estándar.':
    'Aqui o teto da faixa é {techo} %, de modo que a faixa publicada entra inteira: aponte para {min} a {max} % e não para o piso de {piso} % do padrão normativo.',
  'Y lo que el arado de cincel busca —abrir el perfil en profundidad— acá lo hace la contracción sola en cada estación seca: son grietas de 0,5 cm o más que abren y cierran con el agua y que, dice WRB, controlan la infiltración y la percolación incluso rellenas de material de la superficie. Eso es una consecuencia de la definición y no una medición: ensayos de arado Yeomans sobre vertisol no se encontraron publicados, así que el beneficio de pasarlo no se puede dar por hecho ni descartar.':
    'E o que o arado de cinzel busca —abrir o perfil em profundidade— aqui a contração faz sozinha em cada estação seca: são fendas de 0,5 cm ou mais que abrem e fecham com a água e que, diz a WRB, controlam a infiltração e a percolação mesmo preenchidas com material da superfície. Isso é uma consequência da definição e não uma medição: ensaios de arado Yeomans sobre vertissolo não foram encontrados publicados, de modo que o benefício de passá-lo não se pode dar por certo nem descartar.',
  'Acá {obra} puede ser exactamente el error': 'Aqui {obra} pode ser exatamente o erro',
  'En este paisaje el objetivo correcto no es interceptar el escurrimiento: es no interrumpirlo.':
    'Nesta paisagem o objetivo correto não é interceptar o escoamento: é não interrompê-lo.',
  'Lo dice el relevamiento oficial de la región, no acequia: {fuente}':
    'Quem diz isso é o levantamento oficial da região, não acequia: {fuente}',
  'La geometría que la app calcula está bien calculada; lo que está en discusión es si la obra corresponde. Y esto vale para el paisaje que el relevamiento describe —una planicie de lámina con vegetación en bandas—, no para cualquier punto de la ecorregión: si estás en una quebrada o en un pie de sierra del mismo polígono, el mecanismo es otro.':
    'A geometria que o app calcula está bem calculada; o que está em discussão é se a obra cabe. E isso vale para a paisagem que o levantamento descreve —uma planície de lâmina com vegetação em faixas—, não para qualquer ponto da ecorregião: se você está em uma grota ou em um pé de serra do mesmo polígono, o mecanismo é outro.',
  // Lo que se está midiendo con el DEM, que llena la marca `{objeto}`.
  'un predio': 'uma propriedade',
  'una cuenca': 'uma bacia',
  'un espejo de agua': 'um espelho de água',

  // ─── 2d-25 · La cortina rompevientos: la pantalla y su motor ──────────
  //
  // Vocabulario de la rebanada. «Cortina rompevientos» es **quebra-vento**,
  // que ya estaba en el catálogo desde la 2b por los avisos del mapa; el
  // ancho de una franja de plantación es **largura** y no «ancho»; el largo
  // es **comprimento**; las hileras son **fileiras**; el reparo que da la
  // barrera es **abrigo** —y de ahí «ha abrigadas» y «hectares abrigados»—;
  // los remolinos de una barrera cerrada son **turbilhões**; y el vivero es
  // **viveiro**.
  //
  // Y una decisión que vale anotar: «aguas arriba» acá es contra el viento,
  // no contra el agua, así que va **a barlavento** y no «a montante», que es
  // lo que usan los taludes de la represa y la boca de la alcantarilla. Es la
  // primera vez que la palabra entra al catálogo, y entra por el par que la
  // pantalla ya tenía escrito del otro lado: «a sotavento».
  'Franja multiestrato de árboles y arbustos (varias alturas) que frena el viento de forma porosa. Diseñá su *ancho* y *altura* y el sistema calcula los metros de protección a sotavento.':
    'Faixa multiestrato de árvores e arbustos (várias alturas) que freia o vento de forma porosa. Desenhe sua *largura* e *altura* e o sistema calcula os metros de proteção a sotavento.',
  'Cargá el terreno (al menos 3 mojones) para diseñar cortinas.':
    'Carregue o terreno (ao menos 3 marcos) para desenhar quebra-ventos.',
  'Ancho de la franja': 'Largura da faixa',
  'Cuántos metros de ancho ocupa la plantación (varias hileras).':
    'Quantos metros de largura ocupa o plantio (várias fileiras).',
  'Altura a la madurez (estrato más alto)': 'Altura na maturidade (estrato mais alto)',
  'Define el alcance del reparo: la protección llega a ~{factor}× la altura.':
    'Define o alcance do abrigo: a proteção chega a ~{factor}× a altura.',
  'Protección estimada a sotavento: *{alcance} m* (≈{factor}× la altura). Y para que el aire no dé la vuelta por las puntas, la cortina tendría que medir al menos *{largo} m* de largo.':
    'Proteção estimada a sotavento: *{alcance} m* (≈{factor}× a altura). E para que o ar não dê a volta pelas pontas, o quebra-vento teria que medir ao menos *{largo} m* de comprimento.',
  'Hacé clic en el mapa para marcar el *eje* de la cortina. *Enter* finaliza · *Esc* cancela.':
    'Clique no mapa para marcar o *eixo* do quebra-vento. *Enter* finaliza · *Esc* cancela.',
  'Cancelar dibujo': 'Cancelar desenho',
  'Sugerir': 'Sugerir',
  'Dibujar': 'Desenhar',
  '«Sugerir» ubica la cortina aguas arriba de tu casa (zona 0) para protegerla del viento.':
    '«Sugerir» põe o quebra-vento a barlavento da sua casa (zona 0) para protegê-la do vento.',
  '«Sugerir» ubica la cortina aguas arriba del centro del predio para protegerlo del viento; marcá la zona 0 en Master Plan para apuntar a la casa.':
    '«Sugerir» põe o quebra-vento a barlavento do centro da propriedade para protegê-lo do vento; marque a zona 0 no Master Plan para apontar à casa.',
  // Las tres unidades del resultado. Son minúscula sin acento, así que el
  // guardia de textos no las puede ver: las nombra una por una
  // `tests/unit/diseno/cortinasIdioma.test.ts`.
  'm de cortina': 'm de quebra-vento',
  'm protegidos': 'm protegidos',
  'ha resguardadas': 'ha abrigadas',
  'Franja de {ancho} m · altura {alto} m · reparo del viento que entra del {rumbo} ({az}°).':
    'Faixa de {ancho} m · altura {alto} m · abrigo do vento que entra do {rumbo} ({az}°).',
  'Ubicación sugerida — ajustala o redibujala.':
    'Localização sugerida — ajuste-a ou redesenhe-a.',
  'Le faltan *{falta} m* de largo para llegar a {veces} veces su altura. Por debajo de eso el aire da la vuelta por las puntas, así que las *hectáreas resguardadas de arriba están sobreestimadas*.':
    'Faltam *{falta} m* de comprimento para chegar a {veces} vezes sua altura. Abaixo disso o ar dá a volta pelas pontas, então os *hectares abrigados acima estão superestimados*.',
  'Los tres estratos, y para qué sirve cada uno':
    'Os três estratos, e para que serve cada um',
  'Flora nativa de este ecosistema': 'Flora nativa deste ecossistema',
  'Sale de la ficha del ecosistema del predio (pestaña Contexto), que no dice la altura de cada una: cuál va en cada estrato lo decide el vivero, no la app.':
    'Sai da ficha do ecossistema da propriedade (aba Contexto), que não diz a altura de cada uma: qual vai em cada estrato quem decide é o viveiro, não o app.',
  'Las especies no se sugieren: la ficha del ecosistema de este predio todavía no trae flora nativa, y una lista de otra región no es una lista de nativas.':
    'As espécies não são sugeridas: a ficha do ecossistema desta propriedade ainda não traz flora nativa, e uma lista de outra região não é uma lista de nativas.',
  'Orientativo — no elige el vivero real ni valida densidades. La protección es una estimación (≈{factor}× la altura, dentro de la banda de 10 a 30 que publica la literatura).':
    'Orientativo — não escolhe o viveiro real nem valida densidades. A proteção é uma estimativa (≈{factor}× a altura, dentro da faixa de 10 a 30 que a literatura publica).',
  // De dónde entra el viento, y de dónde salió esa respuesta. Los meses de
  // `{meses}` son los abreviados de `MESES` de `lib/clima.ts`, que están más
  // arriba en este archivo, y el panel los pasa por `t()` uno por uno: sin
  // eso el renglón portugués decía «mais frio (Dic, Ene, Feb)».
  'Contra qué viento se orienta': 'Contra que vento se orienta',
  'Medido: el viento entra del *{rumbo}* ({az}°), promedio del trimestre más frío ({meses}).':
    'Medido: o vento entra do *{rumbo}* ({az}°), média do trimestre mais frio ({meses}).',
  'Medido: el viento entra del *{rumbo}* ({az}°), promedio del año, porque los meses fríos no traen dirección.':
    'Medido: o vento entra do *{rumbo}* ({az}°), média do ano, porque os meses frios não trazem direção.',
  'La rosa de esos meses está partida (concentración {r} de 1): entra por más de un lado, y una sola cortina no alcanza.':
    'A rosa desses meses está partida (concentração {r} de 1): entra por mais de um lado, e um só quebra-vento não basta.',
  'Concentración {r} de 1.': 'Concentração {r} de 1.',
  'No hay viento medido todavía. *Calculá el clima* o elegí abajo el rumbo del que entra. Sin una de las dos cosas la cortina no se dibuja: el default por hemisferio que había acá erraba por más de 130° en dos de los tres predios que la app tiene medidos.':
    'Ainda não há vento medido. *Calcule o clima* ou escolha abaixo o rumo do qual entra. Sem uma das duas coisas o quebra-vento não se desenha: o padrão por hemisfério que havia aqui errava por mais de 130° em duas das três propriedades que o app tem medidas.',
  'Corregilo si conocés el predio': 'Corrija se você conhece a propriedade',
  'Rumbo del que entra el viento': 'Rumo do qual entra o vento',
  'Usar el medido ({rumbo})': 'Usar o medido ({rumbo})',
  'Elegí un rumbo…': 'Escolha um rumo…',
  'Se usa el {elegido}, que elegiste vos, y no el {medido} que mide la serie.':
    'Usa-se o {elegido}, que você escolheu, e não o {medido} que a série mede.',
  'Falta esto para poder sugerir o dibujar.':
    'Falta isto para poder sugerir ou desenhar.',
  // Los tres estratos de `ESTRATOS_CORTINA`. La altura de cada uno es un
  // rango de números con la unidad y sale igual en los dos idiomas: está en
  // el catálogo igual, porque el día que haya inglés «m» se queda pero el
  // rótulo del estrato cambia entero.
  'Emergente (alto)': 'Emergente (alto)',
  '12–20 m': '12–20 m',
  'Fija la altura H de la barrera, que es lo que decide hasta dónde llega el reparo.':
    'Fixa a altura H da barreira, que é o que decide até onde chega o abrigo.',
  'Dosel medio': 'Dossel médio',
  '6–12 m': '6–12 m',
  'Da la porosidad del cuerpo: una barrera cerrada genera remolinos y protege menos que una porosa.':
    'Dá a porosidade do corpo: uma barreira fechada gera turbilhões e protege menos que uma porosa.',
  'Arbustivo / borde': 'Arbustivo / borda',
  '1–4 m': '1–4 m',
  'Cierra el pie, por donde el aire se cuela y acelera. Es el estrato que falta cuando el caducifolio pierde la hoja.':
    'Fecha o pé, por onde o ar se infiltra e acelera. É o estrato que falta quando o caducifólio perde a folha.',

  // ─── 2d-26 · La sombra para el ganado: la pantalla y su motor ─────────────
  //
  // El motor es el que más oraciones trae de todos los que entraron hasta acá,
  // y no por largo: porque la mitad de lo que averiguó es que un número **no**
  // existe publicado —no hay radio de uso de la sombra, no hay fila de oveja,
  // no hay una tabla de superficie sino tres que no coinciden— y eso no se dice
  // con una cifra.
  //
  // Vocabulario de ganadería que se fija acá, y es el de Brasil y no el de
  // Portugal: «bovino de carne» es **bovino de corte**, «vaca de tambo» es
  // **vaca leiteira**, «vaquillona» es **novilha**, «novillo» **novilho**,
  // «ternero» **bezerro**, «toro» **touro**, «ave de corral» **ave de
  // capoeira**. El rodeo sigue siendo **rebanho** y el potrero **piquete**,
  // como desde la 2d-9. «Pasto» es **capim**, «estiércol» **esterco**,
  // «pisoteo» **pisoteio** y «sobrepastoreo» **sobrepastejo**. El «alambrado»
  // es **a cerca**, el «arroyo» **o córrego** y su ribera **a margem**.
  //
  // Y dos palabras que en castellano son la misma y en portugués no: el
  // «techo» de una estructura es **telhado** y el «techo» de un rango es
  // **teto**. La oración «el techo de la tabla es el piso del óptimo» lleva las
  // dos ideas y ninguna es un tejado.
  'Sombra para el ganado': 'Sombra para o gado',
  'Ninguna de las categorías cargadas tiene superficie de sombra publicada en las tres tablas leídas, así que acá no hay número.':
    'Nenhuma das categorias carregadas tem superfície de sombra publicada nas três tabelas lidas, então aqui não há número.',
  'Sombra que pide el rodeo': 'Sombra que o rebanho pede',
  '({cabezas} cabezas)': '({cabezas} cabeças)',
  'La banda es de la fuente que las otras dos citan y la única que explica de dónde sale su tabla. Las otras dos publican *{arizona} m²* y *{nrcs} m²* para el mismo rodeo, y las dos se presentan como mínimo.':
    'A faixa é da fonte que as outras duas citam e a única que explica de onde sai a sua tabela. As outras duas publicam *{arizona} m²* e *{nrcs} m²* para o mesmo rebanho, e as duas se apresentam como mínimo.',
  'Y lo que la misma publicación llama *óptimo* —{min}–{max} pies² por cabeza para vaca adulta a campo— son *{m2Min}–{m2Max} m²* para las {cabezas} adultas. El número más alto de la banda de arriba es el más bajo de este óptimo: no es un techo, es donde el óptimo empieza.':
    'E o que a mesma publicação chama de *ótimo* —{min}–{max} pés² por cabeça para vaca adulta a pasto— são *{m2Min}–{m2Max} m²* para as {cabezas} adultas. O número mais alto da faixa de cima é o mais baixo deste ótimo: não é um teto, é onde o ótimo começa.',
  'Si se le da sombra al {pct} % del rodeo y no a todo —que es lo que la fuente pide como mínimo para animales de alta producción— son {min}–{max} m².':
    'Se der sombra a {pct} % do rebanho e não a todo ele —que é o que a fonte pede como mínimo para animais de alta produção— são {min}–{max} m².',
  'Meses que la piden': 'Meses que a pedem',
  '(umbral {umbral}, {categoria})': '(limiar {umbral}, {categoria})',
  '{piden} de {total}': '{piden} de {total}',
  '{mes}: índice {thi} · máxima {tmax} °C · humedad a esa hora {rh} %':
    '{mes}: índice {thi} · máxima {tmax} °C · umidade nessa hora {rh} %',
  'El peor es {mes}, con índice {thi} —{margen} puntos arriba del umbral— con {tmax} °C de máxima media y {rh} % de humedad *a esa hora*.':
    'O pior é {mes}, com índice {thi} —{margen} pontos acima do limiar— com {tmax} °C de máxima média e {rh} % de umidade *nessa hora*.',
  'Con la humedad media del día ({rhMedia} %) el índice daría {thi}: ésa es la cuenta que sobreestima, porque la humedad baja justo cuando sube la temperatura.':
    'Com a umidade média do dia ({rhMedia} %) o índice daria {thi}: essa é a conta que superestima, porque a umidade cai justamente quando a temperatura sobe.',
  'Para decir en qué meses hace falta hay que cargar el clima del predio.':
    'Para dizer em que meses é necessária, é preciso carregar o clima da propriedade.',
  'Con qué se hace esa sombra': 'Com o que se faz essa sombra',
  'Sombras de {ancho} × {largo} pies': 'Sombras de {ancho} × {largo} pés',
  'de {m2} m²': 'de {m2} m²',
  'O de {ancho} × {largo} pies': 'Ou de {ancho} × {largo} pés',
  'Los dos topes son publicados y miden cosas distintas: uno es lo que resiste el marco de caño y el otro lo que una persona puede mover entre potreros.':
    'Os dois limites são publicados e medem coisas distintas: um é o que a armação de tubo resiste e o outro o que uma pessoa consegue mover entre piquetes.',
  'La tela tiene que cortar al menos el {pct} % de la luz; bien hecha, la sombra portátil baja la carga térmica del animal entre {min} y {max} %.':
    'A tela tem de cortar pelo menos {pct} % da luz; bem feita, a sombra portátil baixa a carga térmica do animal entre {min} e {max} %.',
  'O *{min}–{max} árboles* de copa madura de {copa} m ({area} m² cada uno)':
    'Ou *{min}–{max} árvores* de copa madura de {copa} m ({area} m² cada uma)',
  'Dónde cae la sombra en {mes}': 'Onde cai a sombra em {mes}',
  'altura del techo': 'altura do telhado',
  'Al mediodía solar el sol está a {elevacion}° y la sombra queda *{corrimiento}* corrida.':
    'Ao meio-dia solar o sol está a {elevacion}° e a sombra fica *{corrimiento}* deslocada.',
  'Tres horas después el sol está a {elevacion}° y la sombra está a *{corrimiento}*, hacia el este.':
    'Três horas depois o sol está a {elevacion}° e a sombra está a *{corrimiento}*, para o leste.',
  'La máxima de temperatura del aire llega después del mediodía, así que la sombra que el animal usa es la segunda: si el techo es angosto, a esa hora no está debajo de la estructura.':
    'A máxima de temperatura do ar chega depois do meio-dia, então a sombra que o animal usa é a segunda: se o telhado é estreito, nessa hora ela não está debaixo da estrutura.',
  'La altura mínima libre que publica la fuente para esta hacienda es {m} m, y no es por la cabeza del animal: es para que el aire corra.':
    'A altura mínima livre que a fonte publica para este rebanho é {m} m, e não é pela cabeça do animal: é para o ar correr.',
  'Dónde va': 'Onde vai',
  'qué hay que mirar con cuidado acá': 'o que olhar com cuidado aqui',
  'Fuentes: {citas}': 'Fontes: {citas}',

  // Las plantillas del motor, que son casi todo lo que este análisis dice.
  'Ninguna de las tres tablas leídas publica una superficie de sombra para ovinos. Las fuentes coinciden en que la oveja y la cabra toleran el calor mejor que el bovino, pero eso no es un número: acá no se inventa uno y los ovinos se cuentan aparte.':
    'Nenhuma das três tabelas lidas publica uma superfície de sombra para ovinos. As fontes concordam que a ovelha e a cabra toleram o calor melhor que o bovino, mas isso não é um número: aqui não se inventa um e os ovinos são contados em separado.',
  '«{categoria}» no tiene fila en ninguna de las tres tablas, así que no entra en la superficie y se cuenta aparte.':
    '«{categoria}» não tem linha em nenhuma das três tabelas, então não entra na superfície e é contada em separado.',
  'La norma de la NRCS no tiene fila para «{categoria}»; en su columna se usó el techo de AEN-99.':
    'A norma da NRCS não tem linha para «{categoria}»; na sua coluna usou-se o teto da AEN-99.',
  'La tabla de Arizona no tiene fila para «{categoria}»; en su columna se usó el piso de AEN-99.':
    'A tabela do Arizona não tem linha para «{categoria}»; na sua coluna usou-se o piso da AEN-99.',
  '{categoria}: {nota}': '{categoria}: {nota}',
  'Ojo con leer el número más alto como un techo: la tabla de diseño es, según su propia fuente, el {pct} % del óptimo, y ese {pct} % cierra en el extremo de abajo del óptimo ({optimo} × 0,75 = {piso} pies²) y no en el de arriba, donde daría {esperado} pies² y la tabla dice {techo}. El techo de la tabla es el piso del óptimo.':
    'Cuidado ao ler o número mais alto como um teto: a tabela de projeto é, segundo a sua própria fonte, {pct} % do ótimo, e esses {pct} % fecham no extremo de baixo do ótimo ({optimo} × 0,75 = {piso} pés²) e não no de cima, onde daria {esperado} pés² e a tabela diz {techo}. O teto da tabela é o piso do ótimo.',
  'Las otras dos tablas no coinciden entre sí: {bajo} m² contra {alto} m² (un factor {factor}), y las dos se presentan como mínimo.':
    'As outras duas tabelas não coincidem entre si: {bajo} m² contra {alto} m² (um fator {factor}), e as duas se apresentam como mínimo.',
  'La superficie no es sólo para que entren: si el ganado se apiña bajo una sombra chica se corta el movimiento de aire, que es la mitad del enfriamiento. Por eso el número es por cabeza y no por rodeo.':
    'A superfície não é só para caberem: se o gado se aglomera sob uma sombra pequena, corta-se o movimento do ar, que é metade do resfriamento. Por isso o número é por cabeça e não por rebanho.',
  'Los dos topes de unidad portátil que publican las fuentes difieren {veces} veces: {anchoManejo} × {largoManejo} pies por manejo (lo que se puede mover) y {anchoMarco} × {largoMarco} pies por estructura (lo que resiste el marco).':
    'Os dois limites de unidade portátil que as fontes publicam diferem {veces} vezes: {anchoManejo} × {largoManejo} pés por manejo (o que se consegue mover) e {anchoMarco} × {largoMarco} pés por estrutura (o que a armação resiste).',
  'La tela tiene que cortar al menos el {pct} % de la luz, y la estructura portátil se mueve de lugar cada tanto: si se queda, abajo no hay más pasto y hay barro.':
    'A tela tem de cortar pelo menos {pct} % da luz, e a estrutura portátil se muda de lugar de vez em quando: se fica, embaixo não há mais capim e há lama.',
  'El ganado prefiere la sombra de árbol a la construida, y ahí está la trampa: si los árboles no alcanzan para el rodeo, el ganado se amontona abajo, compacta, deja las raíces a la vista y los árboles se mueren. Poner de menos no da menos sombra: da menos árboles.':
    'O gado prefere a sombra de árvore à construída, e aí está a armadilha: se as árvores não bastam para o rebanho, o gado se amontoa embaixo, compacta o solo, deixa as raízes à vista e as árvores morrem. Pôr de menos não dá menos sombra: dá menos árvores.',
  'La cuenta vale para copa madura. Un monte recién plantado no da esta sombra por años, y mientras tanto hace falta otra.':
    'A conta vale para copa madura. Um bosque recém-plantado não dá esta sombra por anos, e nesse meio-tempo é preciso outra.',
  'El punto de rocío del mes es mayor que la máxima media, que no puede ser: la humedad quedó topeada en 100 % y el índice es el peor caso.':
    'O ponto de orvalho do mês é maior que a máxima média, o que não pode ser: a umidade ficou limitada em 100 % e o índice é o pior caso.',
  'Este mes no trae punto de rocío, así que se usó la humedad relativa media de las 24 horas. A la hora de más calor la humedad real es menor, así que el índice sale alto: el error va para el lado de pedir más sombra.':
    'Este mês não traz ponto de orvalho, então usou-se a umidade relativa média das 24 horas. Na hora de mais calor a umidade real é menor, então o índice sai alto: o erro vai para o lado de pedir mais sombra.',
  'Sólo {n} de los 12 meses traen humedad; los otros quedaron sin índice.':
    'Apenas {n} dos 12 meses trazem umidade; os outros ficaram sem índice.',
  'Hay meses calculados con la humedad media de las 24 horas en vez de la de la hora de calor: ésos salen altos.':
    'Há meses calculados com a umidade média das 24 horas em vez da umidade da hora de calor: esses saem altos.',
  'Ningún mes pasa el umbral de {umbral} para {categoria}. Eso no significa que la sombra no sirva: el índice es un promedio de días medios, y un día de ola de calor pasa el umbral igual. La sombra además corre al ganado del arroyo y reparte el pastoreo, que es razón suficiente.':
    'Nenhum mês passa do limiar de {umbral} para {categoria}. Isso não significa que a sombra não sirva: o índice é uma média de dias médios, e um dia de onda de calor passa do limiar de todo jeito. A sombra ainda tira o gado do córrego e distribui o pastejo, o que já é razão suficiente.',
  'Los doce meses pasan el umbral. Acá la sombra no es un refugio de verano: es parte de la infraestructura del campo.':
    'Os doze meses passam do limiar. Aqui a sombra não é um refúgio de verão: é parte da infraestrutura do campo.',
  'El umbral está calibrado sobre razas británicas y continentales. Un rodeo cebú o cruza índica tolera más, y ninguna de las fuentes leídas publica un umbral corregido por raza.':
    'O limiar está calibrado sobre raças britânicas e continentais. Um rebanho zebu ou cruzado zebuíno tolera mais, e nenhuma das fontes lidas publica um limiar corrigido por raça.',
  'Esto sale de las medias mensuales del predio. Los días de ola de calor —que son los que matan animales— no están acá: están en los extremos de la serie diaria.':
    'Isto sai das médias mensais da propriedade. Os dias de onda de calor —que são os que matam animais— não estão aqui: estão nos extremos da série diária.',
  'Hay novillos en engorde, y la fuente les da el umbral más bajo de las categorías de carne: manda el más sensible y no el promedio.':
    'Há novilhos em engorda, e a fonte lhes dá o limiar mais baixo das categorias de corte: manda o mais sensível e não a média.',
  'Rodeo de carne. Si hubiera vacas de tambo en producción el umbral bajaría a {umbralTambo}, pero acequia todavía no tiene esa categoría.':
    'Rebanho de corte. Se houvesse vacas leiteiras em lactação o limiar baixaria para {umbralTambo}, mas acequia ainda não tem essa categoria.',
  'La sombra de un techo plano tiene el área del techo sea cual sea la altura del sol: lo que cambia es dónde cae. Por eso la tabla publicada está en superficie de techo y no depende de la latitud.':
    'A sombra de um telhado plano tem a área do telhado qualquer que seja a altura do sol: o que muda é onde ela cai. Por isso a tabela publicada está em superfície de telhado e não depende da latitude.',
  'Al mediodía solar la sombra está casi debajo de la estructura. La máxima de temperatura del aire llega después, con el sol más bajo, y ahí la sombra ya está corrida hacia el este: si el techo es angosto, a esa hora el animal tiene que salirse de abajo para estar a la sombra.':
    'Ao meio-dia solar a sombra está quase debaixo da estrutura. A máxima de temperatura do ar chega depois, com o sol mais baixo, e aí a sombra já está deslocada para o leste: se o telhado é estreito, nessa hora o animal tem de sair de baixo dele para estar na sombra.',
  'Eje largo {aCampo} a campo, para que la faja sombreada barra y el suelo de abajo se seque; {encierre} sólo si los animales quedan confinados debajo.':
    'Eixo maior {aCampo} a pasto, para que a faixa sombreada varra e o solo de baixo seque; {encierre} só se os animais ficarem confinados embaixo.',
  'Este mes el sol no pasa el horizonte al mediodía en esta latitud: no hay sombra que calcular.':
    'Neste mês o sol não passa do horizonte ao meio-dia nesta latitude: não há sombra a calcular.',
  'La sombra no va al lado del agua ni del bloque de sal, y eso es textual en las dos normas: la proximidad al agua y a los minerales se planifica «para crear el patrón de pastoreo que se busca». Juntar las tres cosas concentra el pisoteo, el estiércol y el sobrepastoreo en un solo lugar.':
    'A sombra não vai ao lado da água nem do bloco de sal, e isso é textual nas duas normas: a proximidade da água e dos minerais se planeja «para criar o padrão de pastejo que se busca». Juntar as três coisas concentra o pisoteio, o esterco e o sobrepastejo num só lugar.',
  'Va, al contrario, a correr al rodeo de la costa del arroyo: con calor el ganado se mete al agua y a la ribera, y ahí es donde el campo pierde suelo y el agua se ensucia. Una sombra lejos del arroyo es una obra de calidad de agua.':
    'Vai, ao contrário, para tirar o rebanho da beira do córrego: com calor o gado entra na água e na margem, e é ali que o campo perde solo e a água suja. Uma sombra longe do córrego é uma obra de qualidade de água.',
  'A {superficial} m o más de cualquier agua superficial, {pozoArriba} m de un pozo que esté aguas arriba y {pozoAbajo} m de uno aguas abajo.':
    'A {superficial} m ou mais de qualquer água superficial, {pozoArriba} m de um poço que esteja a montante e {pozoAbajo} m de um que esteja a jusante.',
  'A {m} m o más de cualquier construcción que corte el aire. El alambrado no cuenta como obstrucción, salvo que impida llegar a la sombra.':
    'A {m} m ou mais de qualquer construção que corte o ar. A cerca não conta como obstrução, a não ser que impeça chegar à sombra.',
  'Sitio bien drenado; si no lo hay, que la sombra sea portátil. Y moverla cada tanto, porque abajo se termina el pasto.':
    'Local bem drenado; se não houver, que a sombra seja portátil. E movê-la de vez em quando, porque embaixo o capim acaba.',
  'Repartida por el potrero en vez de junta: un solo grupo de árboles en el medio de un potrero grande junta todo el estiércol y toda la compactación en un punto.':
    'Distribuída pelo piquete em vez de junta: um só grupo de árvores no meio de um piquete grande junta todo o esterco e toda a compactação num ponto.',
  'Ninguna de las fuentes leídas publica a qué distancia tiene que estar la sombra para que el rodeo la use. Lo que publican es a qué distancia tiene que estar el AGUA —más de {m} m y el pastoreo deja de ser parejo— y la regla de no pegar la sombra al agua. acequia no convierte eso en un radio de sombra: diría un número que nadie publicó.':
    'Nenhuma das fontes lidas publica a que distância a sombra tem de estar para que o rebanho a use. O que publicam é a que distância a ÁGUA tem de estar —mais de {m} m e o pastejo deixa de ser uniforme— e a regra de não encostar a sombra na água. acequia não converte isso num raio de sombra: diria um número que ninguém publicou.',
  'Con los árboles hay un orden que la fuente marca y es fácil invertir: plantarlos del lado oeste del potrero, que es de donde viene el sol de la tarde.':
    'Com as árvores há uma ordem que a fonte marca e é fácil inverter: plantá-las do lado oeste do piquete, que é de onde vem o sol da tarde.',

  // Las notas de por qué cada categoría del rodeo se lee en tal fila publicada.
  // Son el juicio del mapeo, y viajan adentro de un aviso como rótulo.
  'La vaca lactando produce más calor metabólico y es más sensible —AEN-99 lo dice— pero la tabla no tiene una fila aparte: el número es el de la vaca adulta.':
    'A vaca em lactação produz mais calor metabólico e é mais sensível —a AEN-99 o diz— mas a tabela não tem uma linha separada: o número é o da vaca adulta.',
  'A 250 kg queda entre las dos filas de recría (181 y 363 kg); se lee la de arriba, que es la que no desprovee.':
    'Com 250 kg fica entre as duas linhas de recria (181 e 363 kg); lê-se a de cima, que é a que não deixa faltar.',
  'A 200 kg está apenas arriba de los 181 kg de la fila; es la que corresponde.':
    'Com 200 kg está logo acima dos 181 kg da linha; é a que corresponde.',
  'A 250 kg queda entre las dos filas de recría; se lee la de arriba.':
    'Com 250 kg fica entre as duas linhas de recria; lê-se a de cima.',
  'A 430 kg pasa los 363 kg de la fila de novillo, así que se lee la del animal adulto.':
    'Com 430 kg passa dos 363 kg da linha do novilho, então lê-se a do animal adulto.',
  'La tabla se termina en la vaca adulta y el toro pesa 700 kg. AEN-99 avisa que el animal más pesado es MÁS sensible al calor por la grasa de cobertura, así que este número es un piso y no el requerimiento.':
    'A tabela termina na vaca adulta e o touro pesa 700 kg. A AEN-99 avisa que o animal mais pesado é MAIS sensível ao calor por causa da gordura de cobertura, então este número é um piso e não a exigência.',
  'La tabla no distingue edad en el equino.': 'A tabela não distingue idade no equino.',
  'La tabla no distingue edad en el equino; para un potrillo de 150 kg el número queda holgado.':
    'A tabela não distingue idade no equino; para um potro de 150 kg o número fica folgado.',
  'Arizona es la única de las tres que nombra a la cabra, y la agrupa con el cerdo en 10 pies². Virginia da 20 para el cerdo adulto: entre las dos hay un factor 2 para la misma fila.':
    'O Arizona é o único dos três que nomeia a cabra, e a agrupa com o suíno em 10 pés². A Virgínia dá 20 para o suíno adulto: entre os dois há um fator 2 para a mesma linha.',
  'Virginia publica 20 pies² para el cerdo adulto y Arizona 10 para «cerdo o cabra»: un factor 2 en la misma fila, y las dos se presentan como mínimo.':
    'A Virgínia publica 20 pés² para o suíno adulto e o Arizona 10 para «suíno ou cabra»: um fator 2 na mesma linha, e as duas se apresentam como mínimo.',

  // Las cinco categorías de umbral del aviso del Climate Hub. En Brasil el
  // bovino de carne es «de corte» y la vaca de tambo es «leiteira».
  'Bovino de carne': 'Bovino de corte',
  'Bovino de carne en terminación': 'Bovino de corte em terminação',
  'Vaca de tambo en producción': 'Vaca leiteira em lactação',
  'Vaquillona de tambo, hasta 1 año': 'Novilha leiteira, até 1 ano',
  'Vaquillona de tambo, de 1 a 2 años': 'Novilha leiteira, de 1 a 2 anos',

  // Los dos rótulos de orientación que el guardia no puede ver: minúscula con
  // guión y sin acento es, para su filtro de prosa, indistinguible de un `id`.
  // Los nombra `tests/unit/diseno/sombraGanadoIdioma.test.ts`.
  'norte-sur': 'norte-sul',
  'este-oeste': 'leste-oeste',

  // ─── 2d-27 · El calendario agroclimático: la pantalla y sus cuatro motores ──
  //
  // Vocabulario de huerta y de vivero de Brasil, que es donde más se separa
  // del castellano rioplatense: la papa es `batata` y la batata es
  // `batata-doce`, así que traducir «batata» por «batata» cambiaría el
  // cultivo; el poroto es `feijão`, el zapallo `abóbora`, la frutilla
  // `morango`, el arándano `mirtilo`, la piña `abacaxi`, la papaya `mamão`,
  // el mijo `milheto` y el caupí `feijão-caupi`. El plátano de freír es
  // `banana-da-terra` y no `plátano`, que en portugués es un árbol de vereda.
  //
  // Y el árbol frutal lleva su nombre propio: el manzano es `macieira`, el
  // cerezo `cerejeira`, el durazno `pessegueiro`, la higuera `figueira`, el
  // granado `romãzeira`, la vid `videira`, el avellano `aveleira`, el
  // pistacho `pistacheira` y el pecán `nogueira-pecã`. «Cuajar» es
  // `frutificar`.

  // Las trece familias vegetales y sus ejemplos.
  'Hortalizas de hoja': 'Hortaliças de folha',
  'lechuga, espinaca, acelga, rúcula': 'alface, espinafre, acelga, rúcula',
  'Crucíferas': 'Crucíferas',
  'brócoli, repollo, coliflor, kale': 'brócolis, repolho, couve-flor, couve',
  'Solanáceas': 'Solanáceas',
  'tomate, pimiento, berenjena': 'tomate, pimentão, berinjela',
  'Cucurbitáceas': 'Cucurbitáceas',
  'zapallo, pepino, sandía, melón': 'abóbora, pepino, melancia, melão',
  'Leguminosas': 'Leguminosas',
  'poroto, arveja, haba, soja': 'feijão, ervilha, fava, soja',
  'Raíces y tubérculos': 'Raízes e tubérculos',
  'zanahoria, remolacha, ajo, papa': 'cenoura, beterraba, alho, batata',
  'Aromáticas y medicinales': 'Aromáticas e medicinais',
  'albahaca, perejil, cilantro, orégano': 'manjericão, salsa, coentro, orégano',
  'Cereales / gramíneas': 'Cereais / gramíneas',
  'maíz, trigo, avena, sorgo': 'milho, trigo, aveia, sorgo',
  'Frutales menores': 'Frutíferas menores',
  'frutilla, frambuesa, arándano, higo': 'morango, framboesa, mirtilo, figo',
  'Raíces tropicales': 'Raízes tropicais',
  'mandioca, batata, taro, ñame': 'mandioca, batata-doce, taro, inhame',
  'Musáceas': 'Musáceas',
  'banano, plátano': 'banana, banana-da-terra',
  'Frutales tropicales': 'Frutíferas tropicais',
  'papaya, piña, mango, maracuyá': 'mamão, abacaxi, manga, maracujá',
  'Granos de clima cálido': 'Grãos de clima quente',
  'arroz, sorgo, mijo, caupí': 'arroz, sorgo, milheto, feijão-caupi',

  // Los diez cultivos de la lista genérica, con su Kc.
  'Huerta mixta': 'Horta mista',
  'Tomate': 'Tomate',
  'Maíz': 'Milho',
  'Alfalfa': 'Alfafa',
  'Papa': 'Batata',
  'Zapallo/Cucurb.': 'Abóbora/Cucurb.',
  'Soja': 'Soja',
  'Pasturas': 'Pastagens',
  'Olivo': 'Oliveira',
  'Girasol': 'Girassol',

  // Las cuatro bandas de frío invernal y qué se planta con cada una.
  'Sin frío invernal útil': 'Sem frio invernal útil',
  'Frío bajo': 'Frio baixo',
  'Frío medio': 'Frio médio',
  'Frío alto': 'Frio alto',
  'Acá el frutal de hoja caduca no cuaja. La fruta viene de perennes de clima cálido, no de manzano ni de cerezo.':
    'Aqui a frutífera de folha caduca não frutifica. A fruta vem de perenes de clima quente, não de macieira nem de cerejeira.',
  'Alcanza para higuera, granado y vid, y para las variedades de bajo requerimiento de durazno y almendro. Manzano y cerezo de variedad común no van a cuajar parejo.':
    'Dá para figueira, romãzeira e videira, e para as variedades de baixa exigência de pessegueiro e amendoeira. Macieira e cerejeira de variedade comum não vão frutificar parelho.',
  'Entra casi todo el carozo y el pecán. Manzano, cerezo y avellano piden variedades elegidas por requerimiento, no cualquiera.':
    'Entra quase toda a fruta de caroço e a nogueira-pecã. Macieira, cerejeira e aveleira pedem variedades escolhidas por exigência de frio, não qualquer uma.',
  'Frío de sobra para todo el caduco, incluido manzano, cerezo, avellano y pistacho. Acá el límite lo pone la helada tardía sobre la flor, no el frío del invierno.':
    'Frio de sobra para toda a caduca, inclusive macieira, cerejeira, aveleira e pistacheira. Aqui o limite é a geada tardia sobre a flor, não o frio do inverno.',

  // Las tres lecturas del fotoperiodo. La lista de meses entra como rótulos
  // sueltos y se une del lado del idioma: ver `lib/aviso.ts`.
  'El día nunca baja de {min} h: acá la luz no manda, mandan la temperatura y el agua.':
    'O dia nunca cai abaixo de {min} h: aqui a luz não manda, mandam a temperatura e a água.',
  'Cinco meses o más por debajo de las 10 h de luz ({meses}). Es medio año en que lo sembrado se conserva pero no engorda: la huerta de invierno se planta en otoño, con la planta ya hecha.':
    'Cinco meses ou mais abaixo das 10 h de luz ({meses}). É meio ano em que o que está semeado se conserva mas não engorda: a horta de inverno se planta no outono, com a planta já feita.',
  'Luz corta en {meses}: menos de 10 h de día. La temperatura de esos meses puede engañar —da para sembrar y la planta no crece—, así que la ventana real arranca cuando vuelve la luz.':
    'Luz curta em {meses}: menos de 10 h de dia. A temperatura desses meses pode enganar —dá para semear e a planta não cresce—, então a janela real começa quando a luz volta.',

  // El veredicto de cada especie contra el clima del predio. Las dos últimas
  // formas se unen en un párrafo de dos oraciones enteras.
  'Faltan datos de clima para evaluarla.': 'Faltam dados de clima para avaliá-la.',
  'El invierno es demasiado duro: {min} °C de mínima media contra {letal} °C que tolera.':
    'O inverno é duro demais: {min} °C de mínima média contra {letal} °C que tolera.',
  'Sobrevive el invierno pero no junta calor para producir: {gdd} grados-día al año contra {pide} que pide.':
    'Sobrevive ao inverno mas não junta calor para produzir: {gdd} graus-dia ao ano contra {pide} que pede.',
  'El invierno es demasiado tibio para que despierte: {horas} horas de frío contra {pide} que pide la variedad común. Vive, pero no cuaja.':
    'O inverno é morno demais para que ela desperte: {horas} horas de frio contra {pide} que pede a variedade comum. Vive, mas não frutifica.',
  'Justo en el límite de frío: {horas} horas contra {pide} de la variedad común. Va, pero eligiendo variedad de bajo requerimiento.':
    'Justo no limite de frio: {horas} horas contra {pide} da variedade comum. Vai, mas escolhendo variedade de baixa exigência.',
  'Pasa el invierno y junta el calor. Faltan unos {mm} mm al año que hay que reponer con riego o cosecha de agua.':
    'Passa o inverno e junta o calor. Faltam uns {mm} mm ao ano que é preciso repor com irrigação ou colheita de água.',
  'Pasa el invierno, junta el calor y la lluvia alcanza sin riego.':
    'Passa o inverno, junta o calor e a chuva basta sem irrigação.',
  'No hay ningún mes en que la planta sobreviva a la mínima.':
    'Não há nenhum mês em que a planta sobreviva à mínima.',
  'La ventana sin frío no le alcanza: junta {gdd} grados-día y su ciclo pide {pide}.':
    'A janela sem frio não basta: junta {gdd} graus-dia e seu ciclo pede {pide}.',
  'Se puede sembrar en cualquier mes del año.': 'Pode-se semear em qualquer mês do ano.',
  'Se siembra de {mes} en adelante (1 mes de ventana).':
    'Semeia-se de {mes} em diante (1 mês de janela).',
  'Se siembra de {mes} en adelante ({n} meses de ventana).':
    'Semeia-se de {mes} em diante ({n} meses de janela).',
  'Cierra el ciclo en unos {meses} meses y pide unos {mm} mm de riego.':
    'Fecha o ciclo em uns {meses} meses e pede uns {mm} mm de irrigação.',
  'Cierra el ciclo en unos {meses} meses con la lluvia sola.':
    'Fecha o ciclo em uns {meses} meses com a chuva sozinha.',

  // La caída al catálogo por clase climática, con sus tres motivos. `{uso}` y
  // `{detalle}` los escribe la ficha del ecosistema y todavía salen en
  // castellano: la prosa de las fichas es la fase 4.
  'La ecorregión todavía no tiene su lista de cultivos curada: estas especies salen del catálogo por clase climática, que es más grueso. Verificá con quien cultive en tu zona.':
    'A ecorregião ainda não tem sua lista de cultivos curada: estas espécies saem do catálogo por classe climática, que é mais grosso. Confira com quem cultiva na sua região.',
  'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos.':
    'Nesta ecorregião o sistema produtivo documentado é {uso}, não a agricultura de cultivos.',
  'En esta ecorregión el uso agrícola no es la pregunta, y por eso la ficha no lleva lista de cultivos.':
    'Nesta ecorregião o uso agrícola não é a pergunta, e por isso a ficha não traz lista de cultivos.',
  '{detalle} Lo que sigue sale del catálogo por clase climática —el clima solo— y se muestra porque el borde de un polígono no es el borde de un sistema productivo: si tu predio está en el sector que sí se trabaja, acá tenés de dónde arrancar.':
    '{detalle} O que segue sai do catálogo por classe climática —o clima sozinho— e aparece porque a borda de um polígono não é a borda de um sistema produtivo: se a sua propriedade está no setor que de fato se trabalha, aqui você tem de onde começar.',
  'Estos diez cultivos no son los de tu ecorregión: son la lista genérica de acequia —soja, girasol, olivo, alfalfa y otros del Cono Sur— y el Kc con que se calcula el balance es el de esa lista.':
    'Estes dez cultivos não são os da sua ecorregião: são a lista genérica de acequia —soja, girassol, oliveira, alfafa e outros do Cone Sul— e o Kc com que se calcula o balanço é o dessa lista.',
  'La ecorregión todavía no tiene su lista de cultivos curada.':
    'A ecorregião ainda não tem sua lista de cultivos curada.',
  'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos. {detalle}':
    'Nesta ecorregião o sistema produtivo documentado é {uso}, não a agricultura de cultivos. {detalle}',
  'En esta ecorregión el uso agrícola no es la pregunta. {detalle}':
    'Nesta ecorregião o uso agrícola não é a pergunta. {detalle}',

  // Lo que la ficha dice cuando declara otro uso y no lo nombra. Es una
  // palabra en minúscula, así que el guardia no puede verla: la nombra
  // `tests/unit/diseno/calendarioIdioma.test.ts`.
  'otro': 'outro',

  // Los seis roles de una especie dentro del sistema.
  'Cultivo principal': 'Cultivo principal',
  'Sombra': 'Sombra',
  'Asociado': 'Associado',
  'Cobertura de suelo': 'Cobertura de solo',
  'Cerco vivo / cortina': 'Cerca viva / cortina',
  'Abono verde': 'Adubo verde',

  // La tabla de ventanas de siembra y la leyenda de la franja mensual.
  'Óptimo': 'Ótimo',
  'Posible': 'Possível',
  'No apto': 'Não apto',
  'Helada': 'Geada',
  'Lluv.': 'Chuva',
  'Seco': 'Seco',
  'Día corto': 'Dia curto',

  // La pantalla.
  'Identificando la ecorregión: de ahí sale la lista de cultivos del lugar.':
    'Identificando a ecorregião: é de lá que sai a lista de cultivos do lugar.',
  'Necesitás cargar los datos climáticos para ver el calendario.':
    'Você precisa carregar os dados climáticos para ver o calendário.',
  'Calendario agroclimático': 'Calendário agroclimático',
  'Sin heladas': 'Sem geadas',
  '{n} meses': '{n} meses',
  'heladas todo el año': 'geadas todo o ano',
  'Meses secos': 'Meses secos',
  '1 mes con superávit': '1 mês com superávit',
  '{n} meses con superávit': '{n} meses com superávit',
  'Mes más cálido': 'Mês mais quente',
  '{temp}°C media': '{temp}°C média',
  'Mes más frío': 'Mês mais frio',
  'Frío invernal': 'Frio invernal',
  'Horas entre 0 y 7,2 °C acumuladas de {desde} a {hasta}, estimadas desde las medias mensuales. Es el modelo en el que están publicados los requerimientos del frutal caduco, y sirve para comparar y descartar — no reemplaza una medición con registro horario en el predio.':
    'Horas entre 0 e 7,2 °C acumuladas de {desde} a {hasta}, estimadas a partir das médias mensais. É o modelo em que estão publicadas as exigências da frutífera caduca, e serve para comparar e descartar — não substitui uma medição com registro horário na propriedade.',
  'Condiciones mensuales': 'Condições mensais',
  'T: {min}–{max}°C (media {media}°C)': 'T: {min}–{max}°C (média {media}°C)',
  'Precip: {mm}mm | Balance: {bal}mm': 'Precip: {mm}mm | Balanço: {bal}mm',
  'Luz: {h} h de día': 'Luz: {h} h de dia',
  'Ventanas de siembra': 'Janelas de semeadura',
  'Familia': 'Família',
  '{familia} en {mes}: {veredicto}': '{familia} em {mes}: {veredicto}',
  'No se lista 1 familia más: en este clima no tiene ningún mes posible.':
    'Não se lista 1 família a mais: neste clima ela não tem nenhum mês possível.',
  'No se listan {n} familias más: en este clima no tienen ningún mes posible.':
    'Não se listam {n} famílias a mais: neste clima elas não têm nenhum mês possível.',
  'Los meses de día corto ya están descontados de la tabla: la temperatura sola los daba por buenos.':
    'Os meses de dia curto já estão descontados da tabela: a temperatura sozinha os dava por bons.',
  'En esta ecorregión': 'Nesta ecorregião',
  '{viables} de {total} cierran acá': '{viables} de {total} fecham aqui',
  'Cada especie se cruza con los doce meses del predio en el orden en que decide cualquiera que planifica: primero si sobrevive a la mínima, después si junta el calor que su ciclo pide, y recién al final cuánta agua falta. Un cultivo que no sobrevive no se salva con riego, así que el agua no decide.':
    'Cada espécie é cruzada com os doze meses da propriedade na ordem em que decide qualquer um que planeja: primeiro se sobrevive à mínima, depois se junta o calor que seu ciclo pede, e só no fim quanta água falta. Um cultivo que não sobrevive não se salva com irrigação, então a água não decide.',
  'El clima también permite': 'O clima também permite',
  'Estas no figuran en la ficha de la ecorregión y el clima del predio las banca. Son una pista, no una recomendación: preguntá en la zona antes de plantar cualquiera de éstas.':
    'Estas não figuram na ficha da ecorregião e o clima da propriedade as banca. São uma pista, não uma recomendação: pergunte na região antes de plantar qualquer uma delas.',
  'Grados-día de crecimiento': 'Graus-dia de crescimento',
  'Base:': 'Base:',
  'GDD anual: *{gdd}* °C·día': 'GDD anual: *{gdd}* °C·dia',
  'Balance hídrico por cultivo': 'Balanço hídrico por cultivo',
  'De dónde salen estos cultivos.': 'De onde saem estes cultivos.',
  'ETc = ETP × Kc {kc} — *Sin déficit hídrico*': 'ETc = ETP × Kc {kc} — *Sem déficit hídrico*',
  'ETc = ETP × Kc {kc} — *1 mes con déficit*': 'ETc = ETP × Kc {kc} — *1 mês com déficit*',
  'ETc = ETP × Kc {kc} — *{n} meses con déficit*': 'ETc = ETP × Kc {kc} — *{n} meses com déficit*',
  'Kc promedio FAO-56 simplificado. No reemplaza diseño agronómico específico.':
    'Kc médio FAO-56 simplificado. Não substitui projeto agronômico específico.',
  'Detalle mensual': 'Detalhe mensal',
  'Fuente: {fuente}. Temperaturas promedio históricas — orientativas.':
    'Fonte: {fuente}. Temperaturas médias históricas — orientativas.',

  // ─── 2d-28 · Las 109 especies del catálogo productivo ──────────────────
  //
  // El nombre de planta y la nota de para qué sirve en el sistema. El binomio
  // latino no entra: es latín, y es con lo que se busca la especie en
  // cualquier idioma. Tampoco las clases Köppen, que son siglas. Las dos cosas
  // las saltea `salvo` en `tests/unit/estetica/textos.test.ts`.
  //
  // Es vocabulario de huerta, de vivero y de monte brasileño, y es donde más
  // se separa del castellano: cada una de estas trampas sale mal en un
  // diccionario automático y bien en la boca de cualquiera que cultive acá.
  //
  // · La **papa** es `batata` y la **batata** es `batata-doce`. Ya estaba
  //   clavado en la 2d-27 y vuelve acá con las dos especies enteras.
  // · El **ñame** y el **taro** se dan vuelta por región: en el nordeste
  //   `inhame` es la Dioscorea y en el sudeste es la Colocasia, que ahí se
  //   llama `taro` o `inhame-coco`. No hay una palabra que signifique lo mismo
  //   en todo Brasil, así que cada entrada lleva las dos y el binomio al lado
  //   desempata. Es el mismo criterio que la papa, con el agravante de que
  //   acá **ninguna** de las dos opciones es la correcta en todas partes.
  // · El **algarrobo europeo** es `alfarrobeira` y el **algarrobo criollo** es
  //   `algaroba`: una letra de diferencia, dos géneros distintos
  //   --*Ceratonia* y *Prosopis*--.
  // · El **azafrán** es `açafrão-verdadeiro` y no `açafrão`, que en Brasil es
  //   la cúrcuma. La diferencia de precio entre los dos es de tres órdenes de
  //   magnitud.
  // · El **nopal** es `palma forrageira`, que es el nombre con el que se lo
  //   maneja en el nordeste; `nopal` no se entiende.
  // · La **canavalia** es `feijão-de-porco`, el **mijo perla** es `milheto`,
  //   el **sésamo** es `gergelim`, el **garbanzo** es `grão-de-bico`, la
  //   **veza** es `ervilhaca`, el **arándano** es `mirtilo`, el **raigrás**
  //   es `azevém`, el **arce** es `bordo`, el **aliso** es `amieiro`, la
  //   **arracacha** es `mandioquinha-salsa` y el **alcornoque** es `sobreiro`.
  // · La **dehesa** es el `montado`, que es el mismo sistema con nombre
  //   portugués, y el **renoval** valdiviano es la `capoeira`.
  //
  // Trece quedan **igual que su clave**, y no es un copiar y pegar. Ocho se
  // escriben igual en los dos idiomas: `Arroz`, `Sorgo`, `Açaí`, `Sisal`,
  // `Moringa`, `Quinoa`, `Lúpulo` y `Soja`. Cinco son el nombre propio de una
  // planta que Brasil no cultiva y que la literatura en portugués nombra así:
  // `Mistol`, `Chañar`, `Tamarugo`, `Maguey / agave` y `Lulo / naranjilla`.
  // Las nombra una por una `tests/unit/diseno/especiesIdioma.test.ts`, así que
  // la lista no puede crecer sin que alguien lo decida.
  //
  // `Soja`, `Olivo`, `Papa`, `Girasol` y `Alfalfa` no aparecen más abajo y no
  // faltan: ya estaban en el catálogo, puestas por la lista de cultivos con
  // Kc de la 2d-27. Una clave es una sola entrada, venga de donde venga.

  // Trópico húmedo (A)
  'Café arábigo': 'Café arábica',
  'Quiere sombra: a pleno sol produce más años pero se agota antes.':
    'Quer sombra: a pleno sol produz mais, mas se esgota antes.',
  'Cacao': 'Cacau',
  'Sotobosque por naturaleza; no tolera sol directo ni estación seca larga.':
    'Sub-bosque por natureza; não tolera sol direto nem estação seca longa.',
  'Plátano (sombra temporaria)': 'Bananeira (sombra temporária)',
  'Da sombra y cosecha desde el primer año mientras el dosel definitivo crece.':
    'Dá sombra e colheita desde o primeiro ano enquanto o dossel definitivo cresce.',
  'Plátano / banano': 'Banana-da-terra / banana',
  'Exige agua pareja todo el año; el viento le rompe la hoja.':
    'Exige água regular todo o ano; o vento rasga a folha.',
  'Guaba / pacay': 'Ingá-cipó / ingá-de-metro',
  'Sombra permanente que además fija nitrógeno y se poda para mulch.':
    'Sombra permanente que além disso fixa nitrogênio e se poda para cobertura morta.',
  'Yuca / mandioca': 'Mandioca / macaxeira',
  'Aguanta suelos pobres y sequía; se cosecha cuando hace falta, no en fecha.':
    'Aguenta solos pobres e seca; colhe-se quando é preciso, não em data fixa.',
  'Maíz de ciclo corto': 'Milho de ciclo curto',
  'Primer piso de la milpa: da el soporte a la trepadora.':
    'Primeiro andar da milpa: dá o suporte para a trepadeira.',
  'Poroto trepador': 'Feijão-de-vara',
  'Trepa el maíz y le devuelve nitrógeno; la milpa es un sistema, no dos cultivos.':
    'Trepa no milho e lhe devolve nitrogênio; a milpa é um sistema, não dois cultivos.',
  'Zapallo de guía': 'Abóbora rasteira',
  'Tapa el suelo entre las matas: menos maleza y menos evaporación.':
    'Tapa o solo entre as touceiras: menos mato e menos evaporação.',
  'Canavalia': 'Feijão-de-porco',
  'Leguminosa de verano para incorporar antes de floración.':
    'Leguminosa de verão para incorporar antes da floração.',
  'Caña de azúcar': 'Cana-de-açúcar',
  'Rebrota de soca varios años; el problema no es plantarla sino que la cosecha quemada deja el suelo desnudo.':
    'Rebrota de soca vários anos; o problema não é plantá-la, é que a colheita queimada deixa o solo nu.',
  'Arroz': 'Arroz',
  'De secano en tierra alta o inundado: el consumo de agua lo decide el sistema, no la planta.':
    'De sequeiro em terra alta ou inundado: o consumo de água é decidido pelo sistema, não pela planta.',
  'Maracuyá': 'Maracujá',
  'Trepadora de vida corta: da tres o cuatro años y se replanta; sin espaldera no hay cosecha.':
    'Trepadeira de vida curta: dá três ou quatro anos e se replanta; sem espaldeira não há colheita.',
  'Vainilla': 'Baunilha',
  'Trepa un tutor vivo y se poliniza a mano: es cultivo de sotobosque, no de parcela abierta.':
    'Trepa num tutor vivo e é polinizada à mão: é cultivo de sub-bosque, não de parcela aberta.',
  'Nogal cafetero / laurel': 'Freijó / louro-pardo',
  'Sombra del cafetal que además se cosecha como madera; se regenera sola de semilla.':
    'Sombra do cafezal que além disso se colhe como madeira; regenera sozinha de semente.',
  'Pasto elefante': 'Capim-elefante',
  'Corte y acarreo: mucha biomasa por hectárea para forraje o mulch, a cambio de exigir fertilidad.':
    'Corte e transporte: muita biomassa por hectare para forragem ou cobertura morta, em troca de exigir fertilidade.',
  'Crotalaria': 'Crotalária',
  'Abono verde de verano que además baja la población de nematodos del suelo.':
    'Adubo verde de verão que além disso baixa a população de nematoides do solo.',
  'Açaí': 'Açaí',
  'Palma de várzea: aguanta el pie inundado meses, que es justo lo que mata a casi todo lo demás.':
    'Palmeira de várzea: aguenta o pé alagado meses, que é justo o que mata quase todo o resto.',
  'Pupunha / chontaduro': 'Pupunha',
  'Fruto y palmito del mismo pie, que rebrota: se cosecha sin voltear la planta.':
    'Fruto e palmito do mesmo pé, que rebrota: colhe-se sem derrubar a planta.',
  'Castaña de Brasil': 'Castanha-do-pará',
  'No se planta en cuadros: da en pie de bosque, con la abeja grande y el dosel alrededor.':
    'Não se planta em quadras: dá em pé de mata, com a abelha grande e o dossel em volta.',
  'Cocotero': 'Coqueiro',
  'Banca arena y salpicadura salina: primera línea de costa donde no entra otra cosa.':
    'Suporta areia e respingo salino: primeira linha de costa onde não entra outra coisa.',
  'Ñame': 'Inhame / cará',
  'Tubérculo trepador: pide tutor y después guarda meses sin necesidad de frío.':
    'Tubérculo trepador: pede tutor e depois guarda meses sem precisar de frio.',
  'Taro / malanga': 'Taro / inhame-coco',
  'Se cultiva en pileta inundada: es el cultivo del suelo que la huerta descarta por mojado.':
    'Cultiva-se em leito alagado: é o cultivo do solo que a horta descarta por ser molhado.',
  'Árbol del pan': 'Fruta-pão',
  'Un árbol adulto da el almidón de una familia: despensa que no se vuelve a sembrar.':
    'Uma árvore adulta dá o amido de uma família: despensa que não se semeia de novo.',

  // Trópico y subtrópico con estación seca (Aw, Cw, BSh)
  'Maguey / agave': 'Maguey / agave',
  'Borde vivo del metepantle: corta el viento, frena la erosión y da aguamiel.':
    'Borda viva do metepantle: corta o vento, freia a erosão e dá aguamiel.',
  'Nopal': 'Palma forrageira / figo-da-índia',
  'Verdura, fruta y forraje de reserva en el año seco.':
    'Verdura, fruta e forragem de reserva no ano seco.',
  'Sorgo': 'Sorgo',
  'Donde el maíz se corta por seca, el sorgo todavía cierra ciclo.':
    'Onde o milho é cortado pela seca, o sorgo ainda fecha ciclo.',
  'Mijo perla': 'Milheto',
  'El cereal de las lluvias cortas: ciclo breve y raíz profunda.':
    'O cereal das chuvas curtas: ciclo breve e raiz profunda.',
  'Madre de cacao': 'Gliricídia',
  'Se planta de estaca, rebrota a la poda y el corte va al suelo como abono.':
    'Planta-se de estaca, rebrota na poda e o corte vai ao solo como adubo.',
  'Palta / aguacate': 'Abacate',
  'Raíz superficial que se ahoga: el drenaje decide más que la lluvia.':
    'Raiz superficial que se afoga: a drenagem decide mais que a chuva.',
  'Amaranto / kiwicha': 'Amaranto',
  'Grano de la milpa de altura: cierra ciclo con poca agua y la hoja se come tierna.':
    'Grão da milpa de altitude: fecha ciclo com pouca água e a folha se come tenra.',
  'Chía': 'Chia',
  'Florece por día corto: sembrada fuera de fecha crece mucho y no grana.':
    'Floresce por dia curto: semeada fora de época cresce muito e não forma grão.',
  'Chile / ají de secado': 'Pimenta para secagem',
  'Se seca al sol después de cosechar: pide el final del ciclo sin lluvia.':
    'Seca ao sol depois de colhida: pede o fim do ciclo sem chuva.',
  'Guandul / gandul': 'Feijão-guandu / andu',
  'Arbusto leguminoso que da grano y sombra baja; la raíz rompe el piso duro.':
    'Arbusto leguminoso que dá grão e sombra baixa; a raiz rompe a camada compactada.',
  'Mezquite': 'Mesquite',
  'El algarrobo del altiplano: sombra, vaina de forraje y nitrógeno donde no llueve.':
    'A algaroba do altiplano: sombra, vagem de forragem e nitrogênio onde não chove.',
  'Mistol': 'Mistol',
  'Fruta de secano del monte chaqueño; se aprovecha en arrope y en harina.':
    'Fruta de sequeiro do mato chaquenho; aproveita-se em melado e em farinha.',
  'Chañar': 'Chañar',
  'Rebrota de raíz y arma cortina espinosa; el fruto llega en pleno verano seco.':
    'Rebrota de raiz e forma cortina espinhosa; o fruto chega em pleno verão seco.',
  'Vetiver': 'Capim-vetiver',
  'Barrera viva en curva de nivel: raíz vertical de metros que no compite de costado.':
    'Barreira viva em curva de nível: raiz vertical de metros que não compete de lado.',
  'Umbú': 'Umbu / imbuzeiro',
  'Guarda agua en tubérculos de raíz: da fruta en el año seco en que no da nada más.':
    'Guarda água em tubérculos de raiz: dá fruta no ano seco em que nada mais dá.',
  'Sisal': 'Sisal',
  'Fibra sin riego: se corta hoja por hoja durante años antes de que la planta se vaya en flor.':
    'Fibra sem irrigação: corta-se folha por folha durante anos antes de a planta ir para a flor.',
  'Caupí / poroto de vaca': 'Feijão-caupi / feijão-de-corda',
  'Poroto de secano corto: cierra el ciclo con la lluvia que queda y deja nitrógeno.':
    'Feijão de sequeiro curto: fecha o ciclo com a chuva que resta e deixa nitrogênio.',
  'Maní': 'Amendoim',
  'Fructifica bajo tierra: quiere suelo suelto, no el que se compacta con la máquina.':
    'Frutifica debaixo da terra: quer solo solto, não o que se compacta com a máquina.',
  'Lablab / poroto chaucha': 'Feijão-lablab',
  'Fija nitrógeno, tapa el suelo y da grano y forraje; una vez prendido aguanta la seca.':
    'Fixa nitrogênio, tapa o solo e dá grão e forragem; uma vez pegado aguenta a seca.',
  'Poroto bambara': 'Feijão-bambara',
  'Fructifica bajo tierra en suelo arenoso y pobre: da cosecha donde el maní ya no.':
    'Frutifica debaixo da terra em solo arenoso e pobre: dá colheita onde o amendoim já não dá.',
  'Batata / camote': 'Batata-doce',
  'Tapa el suelo mientras engorda raíz y se replanta de guía, sin semilla.':
    'Tapa o solo enquanto engrossa a raiz e se replanta de rama, sem semente.',
  'Sésamo / ajonjolí': 'Gergelim',
  'Aceite de cola de temporada: aguanta el calor seco que ya voltea al maíz.':
    'Óleo do fim da temporada: aguenta o calor seco que já derruba o milho.',
  'Fija nitrógeno, pero sola se lleva el suelo: vale como rotación, no como sistema.':
    'Fixa nitrogênio, mas sozinha leva o solo embora: vale como rotação, não como sistema.',
  'Algodón': 'Algodão',
  'Ciclo largo de calor; sin manejo de plaga se come todo el margen del año.':
    'Ciclo longo de calor; sem manejo de praga come toda a margem do ano.',
  'Moringa': 'Moringa',
  'Hoja comestible todo el año y rebrote rápido: se maneja podada, como forraje, no como árbol.':
    'Folha comestível todo o ano e rebrote rápido: maneja-se podada, como forragem, não como árvore.',
  'Acacia de goma arábiga': 'Acácia-da-goma-arábica',
  'Da goma en plena estación seca y fija nitrógeno donde la lluvia no llega a 400 mm.':
    'Dá goma em plena estação seca e fixa nitrogênio onde a chuva não chega a 400 mm.',

  // Andes tropicales de altura (Cwb, Cfb de montaña, ET)
  'Lulo / naranjilla': 'Lulo / naranjilla',
  'Quiere media sombra y humedad pareja: a pleno sol se le quema la hoja.':
    'Quer meia sombra e umidade regular: a pleno sol a folha queima.',
  'Mora de Castilla': 'Amora-de-castela',
  'Se conduce en espaldera y se poda cada año; sin poda se cierra y deja de producir.':
    'Conduz-se em espaldeira e se poda todo ano; sem poda fecha e para de produzir.',
  'Uchuva / aguaymanto': 'Physalis / camapu',
  'Perenne que conviene manejar como bienal: rinde dos años y después decae.':
    'Perene que convém manejar como bienal: rende dois anos e depois decai.',
  'Tomate de árbol': 'Tomate-de-árvore / tamarilho',
  'Raíz superficial y copa pesada: sin cortina de viento se tumba cargado.':
    'Raiz superficial e copa pesada: sem quebra-vento tomba carregada.',
  'Arracacha': 'Mandioquinha-salsa / batata-baroa',
  'Ciclo de diez a doce meses: ocupa la parcela el año entero.':
    'Ciclo de dez a doze meses: ocupa a parcela o ano inteiro.',
  'Oca': 'Oca-do-peru',
  'Tuberiza por día corto, después de la papa: alarga la cosecha del año andino.':
    'Tuberiza por dia curto, depois da batata: alonga a colheita do ano andino.',
  'Ulluco / papa lisa': 'Ulluco',
  'Aguanta la helada mejor que la papa, pero se guarda bastante menos tiempo.':
    'Aguenta a geada melhor que a batata, mas se guarda bem menos tempo.',
  'Tarwi / chocho': 'Tremoço-andino / tarwi',
  'Fija nitrógeno en altura y además da grano; el amargor se saca lavando, no cocinando.':
    'Fixa nitrogênio em altitude e além disso dá grão; o amargor sai lavando, não cozinhando.',

  // Mediterráneo (Cs)
  'Necesita frío de invierno para florecer y aguanta la seca de verano.':
    'Precisa de frio de inverno para florescer e aguenta a seca de verão.',
  'Vid': 'Videira',
  'La calidad sale del déficit controlado, no del riego pleno.':
    'A qualidade sai do déficit controlado, não da irrigação plena.',
  'Almendro': 'Amendoeira',
  'Florece temprano: la helada tardía es el riesgo real, no el frío.':
    'Floresce cedo: a geada tardia é o risco real, não o frio.',
  'Higuera': 'Figueira',
  'Se conforma con poco y da sombra de copa baja al ganado.':
    'Contenta-se com pouco e dá sombra de copa baixa ao gado.',
  'Algarrobo europeo': 'Alfarrobeira',
  'Cortina de secano y vaina de forraje para el verano sin pasto.':
    'Cortina de sequeiro e vagem de forragem para o verão sem pasto.',
  'Veza': 'Ervilhaca',
  'Cobertura de invierno bajo frutales: se siega antes del verano seco.':
    'Cobertura de inverno sob fruteiras: ceifa-se antes do verão seco.',
  'Alcornoque': 'Sobreiro',
  'Se saca corcho cada nueve años: la renta no es anual y el árbol queda en pie.':
    'Tira-se cortiça a cada nove anos: a renda não é anual e a árvore fica em pé.',
  'Encina': 'Azinheira',
  'Dosel de la dehesa: bellota para el cerdo y sombra que le baja el golpe de agosto al pasto.':
    'Dossel do montado: bolota para o porco e sombra que baixa o golpe de agosto no pasto.',
  'Lavanda': 'Lavanda / alfazema',
  'Renta de secano en suelo pobre y calcáreo, donde el cereal ya no paga la labor.':
    'Renda de sequeiro em solo pobre e calcário, onde o cereal já não paga a lavoura.',
  'Garbanzo': 'Grão-de-bico',
  'Legumbre de invierno: vive de la humedad guardada en el perfil, no de la lluvia del ciclo.':
    'Legume de inverno: vive da umidade guardada no perfil, não da chuva do ciclo.',
  'Lenteja': 'Lentilha',
  'La más sobria de las legumbres de secano: se cosecha antes del primer golpe de calor.':
    'A mais sóbria das leguminosas de sequeiro: colhe-se antes do primeiro golpe de calor.',
  'Pistacho': 'Pistache',
  'Verano largo y seco con invierno frío; la humedad en floración le arruina el año entero.':
    'Verão longo e seco com inverno frio; a umidade na floração arruína o ano inteiro.',
  'Damasco / albaricoque': 'Damasco',
  'Florece temprano: en valle con helada tardía se pierde la cosecha, no el árbol.':
    'Floresce cedo: em vale com geada tardia se perde a colheita, não a árvore.',
  'Azafrán': 'Açafrão-verdadeiro',
  'Florece en otoño y se junta a mano flor por flor: renta altísima por hectárea, y jornal también.':
    'Floresce no outono e se junta à mão flor por flor: renda altíssima por hectare, e diária também.',

  // Templado húmedo y oceánico (Cf)
  'Manzano': 'Macieira',
  'Pide horas de frío: en invierno tibio no cuaja aunque el verano sobre.':
    'Pede horas de frio: em inverno morno não frutifica mesmo que o verão sobre.',
  'Nogal': 'Nogueira',
  'Dosel de dehesa y madera; su hoja inhibe a la vecina de abajo.':
    'Dossel de montado e madeira; sua folha inibe a vizinha de baixo.',
  'Avellano': 'Aveleira',
  'Estrato medio de setos productivos; rebrota de cepa para leña.':
    'Estrato médio de cercas-vivas produtivas; rebrota de touça para lenha.',
  'Trigo de invierno': 'Trigo de inverno',
  'Se siembra en otoño y usa el agua del invierno; escapa a la seca de verano.':
    'Semeia-se no outono e usa a água do inverno; escapa da seca de verão.',
  'La helada le quema la planta; el tubérculo aguanta si el suelo no congela.':
    'A geada queima a planta; o tubérculo aguenta se o solo não congela.',
  'Trébol blanco': 'Trevo-branco',
  'Tapiz permanente entre frutales: fija nitrógeno y aguanta el pisoteo.':
    'Tapete permanente entre fruteiras: fixa nitrogênio e aguenta o pisoteio.',
  'Sauce mimbre': 'Vimeiro',
  'Cortina de bajo húmedo; se corta cada año y la vara se usa.':
    'Cortina de baixada úmida; corta-se todo ano e a vara se usa.',
  'Yerba mate': 'Erva-mate',
  'Nació de sotobosque: bajo dosel rinde menos por planta y el yerbal dura décadas más.':
    'Nasceu de sub-bosque: sob dossel rende menos por planta e o erval dura décadas mais.',
  'Naranjo': 'Laranjeira',
  'La helada arruina la fruta antes de matar el árbol: el bajo frío es el peor lugar del predio.':
    'A geada arruína a fruta antes de matar a árvore: a baixada fria é o pior lugar da propriedade.',
  'Durazno': 'Pessegueiro',
  'Pide menos frío que el manzano, pero florece antes y por eso se hiela más seguido.':
    'Pede menos frio que a macieira, mas floresce antes e por isso leva geada mais vezes.',
  'Cerezo': 'Cerejeira',
  'La lluvia sobre la fruta madura la parte: el riesgo es la primavera húmeda, no el invierno.':
    'A chuva sobre a fruta madura a racha: o risco é a primavera úmida, não o inverno.',
  'Avellano chileno': 'Aveleira-chilena',
  'Estrato medio del bosque valdiviano: crece a la sombra del renoval y fructifica en otoño.':
    'Estrato médio da mata valdiviana: cresce à sombra da capoeira e frutifica no outono.',
  'Avena': 'Aveia',
  'Cobertura de invierno que se pastorea o se rola: tapa el suelo hasta la siembra de verano.':
    'Cobertura de inverno que se pastoreia ou se rola: tapa o solo até a semeadura de verão.',
  'Raíz pivotante que busca agua profunda: entra donde el maíz ya no cierra el ciclo.':
    'Raiz pivotante que busca água profunda: entra onde o milho já não fecha o ciclo.',
  'Castaño': 'Castanheiro',
  'Pan de monte: quiere suelo ácido y profundo, y no perdona ni la cal ni el pie encharcado.':
    'Pão do monte: quer solo ácido e profundo, e não perdoa nem a cal nem o pé encharcado.',
  'Colza': 'Canola / colza',
  'Cabeza de rotación de invierno: corta el ciclo de enfermedad que arrastra el cereal.':
    'Cabeça de rotação de inverno: corta o ciclo de doença que o cereal arrasta.',
  'Remolacha azucarera': 'Beterraba açucareira',
  'Raíz de suelo profundo y sin piedra; si se entra a cosechar con lluvia queda compactado.':
    'Raiz de solo profundo e sem pedra; se entrar para colher com chuva, fica compactado.',
  'Lúpulo': 'Lúpulo',
  'Trepa seis metros cada temporada sobre estructura fija: la inversión es el emparrado.':
    'Trepa seis metros por safra sobre estrutura fixa: o investimento é a latada.',
  'Lino': 'Linho',
  'Fibra o aceite según variedad; el textil se arranca de raíz, no se siega.':
    'Fibra ou óleo conforme a variedade; o têxtil se arranca pela raiz, não se ceifa.',
  'Raigrás perenne': 'Azevém perene',
  'Pastura de rotación corta: responde al pisoteo y al nitrógeno como pocas, y pide los dos.':
    'Pastagem de rotação curta: responde ao pisoteio e ao nitrogênio como poucas, e pede os dois.',
  'Pecán': 'Nogueira-pecã',
  'Verano largo y caliente con agua: más al norte cuaja igual, pero no llega a llenar la nuez.':
    'Verão longo e quente com água: mais ao norte frutifica igual, mas não chega a encher a noz.',
  'Arce azucarero': 'Bordo-açucareiro',
  'La savia sube cuando la noche hiela y el día deshiela: sin esa alternancia no hay zafra.':
    'A seiva sobe quando a noite geia e o dia desgela: sem essa alternância não há safra.',

  // Continental y frío (D, ET)
  'Centeno': 'Centeio',
  'El cereal del suelo pobre y el invierno duro; también cobertura de otoño.':
    'O cereal do solo pobre e do inverno duro; também cobertura de outono.',
  'Cebada': 'Cevada',
  'Ciclo más corto que el trigo: entra donde el verano es breve.':
    'Ciclo mais curto que o trigo: entra onde o verão é breve.',
  'Quinoa': 'Quinoa',
  'De altura y de salobre: aguanta lo que casi ningún grano aguanta.':
    'De altitude e de salobre: aguenta o que quase nenhum grão aguenta.',
  'Arándano': 'Mirtilo',
  'Quiere suelo ácido y mucho frío invernal; no se adapta al pH alto.':
    'Quer solo ácido e muito frio de inverno; não se adapta a pH alto.',
  'Aliso': 'Amieiro',
  'Fija nitrógeno y sostiene la barranca del arroyo con la raíz.':
    'Fixa nitrogênio e sustenta a barranca do córrego com a raiz.',
  'Alforfón / trigo sarraceno': 'Trigo-sarraceno / trigo-mourisco',
  'Setenta días en suelo pobre y ácido: tapa el hueco que deja un cultivo perdido.':
    'Setenta dias em solo pobre e ácido: tapa o buraco que deixa um cultivo perdido.',
  'Espino amarillo': 'Espinheiro-amarelo',
  'Fija nitrógeno y sujeta duna o talud salino donde ningún frutal se queda parado.':
    'Fixa nitrogênio e segura duna ou talude salino onde nenhuma fruteira fica de pé.',
  'Arroz salvaje / manoomin': 'Arroz-selvagem / manoomin',
  'Crece en lago poco hondo de agua limpia y se cosecha desde canoa: no es cultivo de tierra.':
    'Cresce em lago raso de água limpa e se colhe de canoa: não é cultivo de terra.',

  // Árido y semiárido (B)
  'Palmera datilera': 'Tamareira',
  'Dosel del oasis: los pies en el agua, la cabeza en el fuego del sol.':
    'Dossel do oásis: os pés na água, a cabeça no fogo do sol.',
  'Granado': 'Romãzeira',
  'Segundo estrato del oasis, bajo la palmera y sobre la huerta.':
    'Segundo estrato do oásis, sob a palmeira e sobre a horta.',
  'Raíz profunda y forraje de corte; en árido sólo cierra con riego.':
    'Raiz profunda e forragem de corte; em árido só fecha com irrigação.',
  'Algarrobo criollo': 'Algaroba / algarobeira',
  'Sombra, vaina, madera y nitrógeno en el monte seco.':
    'Sombra, vagem, madeira e nitrogênio no mato seco.',
  'Cebolla': 'Cebola',
  'Bulbifica por largo del día: la variedad tiene que ser de la latitud.':
    'Bulbifica por comprimento do dia: a variedade tem que ser da latitude.',
  'Tamarugo': 'Tamarugo',
  'Vive de la napa salina, no de la lluvia: se planta donde hay agua abajo, no donde llueve.':
    'Vive do lençol salino, não da chuva: planta-se onde há água embaixo, não onde chove.',
  'Trébol de Alejandría (berseem)': 'Trevo-de-alexandria (berseem)',
  'Trébol de invierno bajo riego: cuatro cortes de forraje y nitrógeno antes del cultivo de verano.':
    'Trevo de inverno sob irrigação: quatro cortes de forragem e nitrogênio antes do cultivo de verão.',

  // ─── 2d-29 · La manguera móvil y las trampas de aire ─────────────────
  //
  // Los dos hijos de la red de servicios y sus dos motores. El vocabulario es
  // de plomería de campo, que es donde un diccionario se equivoca:
  //
  //   · la cañería es `tubulação` y el caño suelto es `cano`;
  //   · la canilla es `torneira`, no `canela`;
  //   · los acoples son `conexões` y los codos son `joelhos`;
  //   · el bebedero es `bebedouro`;
  //   · el caudal es `vazão` y la fricción es `atrito`;
  //   · la tapada —el suelo que queda arriba del caño enterrado— es
  //     `recobrimento`, que es el término de obra; `tapada` no existe;
  //   · y la trampa de aire es un `bolsão de ar`.
  //
  // `ventosa` se escribe igual y es la palabra correcta: en la hidráulica
  // brasileña la válvula de aire es la `válvula ventosa`. Las siglas CAV y AVR
  // tampoco se tocan, y `m.c.a.` se abrevia igual en los dos idiomas.

  // la pantalla: la manguera móvil
  'Si el tramo final es manguera móvil': 'Se o trecho final for mangueira móvel',
  'Una manguera no es un caño nuevo de catálogo. El único ensayo publicado que la midió da un coeficiente de rugosidad más desfavorable que el del caño, y la diferencia no es menor: la fórmula va a la potencia 1,852, así que pasar de {catalogo} a {medido} es un *21 % más de pérdida* sobre la misma manguera. Y el error está del lado peligroso: el número de catálogo hace parecer suficiente una manguera que no alcanza.':
    'Uma mangueira não é um cano novo de catálogo. O único ensaio publicado que a mediu dá um coeficiente de rugosidade mais desfavorável que o do cano, e a diferença não é pequena: a fórmula vai à potência 1,852, então passar de {catalogo} para {medido} é *21 % mais de perda* sobre a mesma mangueira. E o erro está do lado perigoso: o número de catálogo faz parecer suficiente uma mangueira que não chega.',
  'Largo de la manguera (m)': 'Comprimento da mangueira (m)',
  '{mm} mm interior': '{mm} mm interno',
  'Pierde': 'Perde',
  'con el caño de catálogo daría {m} m': 'com o cano de catálogo daria {m} m',
  'Queda en la punta': 'Fica na ponta',
  'a {v} m/s · techo {tope}': 'a {v} m/s · teto {tope}',
  'Con esa carga y ese largo no llega ningún diámetro de la serie.':
    'Com essa carga e esse comprimento nenhum diâmetro da série chega.',
  '{tajrishy}. El ensayo midió 76 y 102 mm: para una manguera más fina acequia usa el más desfavorable de los dos en vez de extrapolar un valor que nadie midió. Los límites de velocidad y de presión de trabajo son de {nrcs}.':
    '{tajrishy}. O ensaio mediu 76 e 102 mm: para uma mangueira mais fina acequia usa o mais desfavorável dos dois em vez de extrapolar um valor que ninguém mediu. Os limites de velocidade e de pressão de trabalho são de {nrcs}.',

  // la pantalla: las trampas de aire
  'Trampas de aire: 1 ventosa sobre esta traza': 'Bolsões de ar: 1 ventosa neste traçado',
  'Trampas de aire: {n} ventosas sobre esta traza': 'Bolsões de ar: {n} ventosas neste traçado',
  'Una cañería que sube y baja junta aire en los puntos altos, y una burbuja atrapada estrangula la sección: la línea pierde caudal sin que se rompa nada y sin que haya nada que ver. Es la falla más difícil de encontrar de una red rural, porque el síntoma es «llega menos que antes» y la causa está enterrada en una loma. La norma da tres criterios geométricos y acequia los aplica sobre este perfil.':
    'Uma tubulação que sobe e desce acumula ar nos pontos altos, e uma bolha presa estrangula a seção: a linha perde vazão sem que nada se rompa e sem que haja nada para ver. É a falha mais difícil de encontrar de uma rede rural, porque o sintoma é «chega menos que antes» e a causa está enterrada numa elevação. A norma dá três critérios geométricos e acequia os aplica sobre este perfil.',
  'Prominencia mínima para contar como punto alto (m)':
    'Proeminência mínima para contar como ponto alto (m)',
  'Este umbral es de acequia, no de la norma: la norma dice «todos los puntos altos» porque quien la escribió tenía un plano, no un modelo de elevación con ruido. Con un DEM de 30 m, bajarlo mucho marca ventosas que no existen; con un DEM de dron se puede bajar.':
    'Este limiar é de acequia, não da norma: a norma diz «todos os pontos altos» porque quem a escreveu tinha uma planta, não um modelo de elevação com ruído. Com um DEM de 30 m, baixá-lo muito marca ventosas que não existem; com um DEM de drone pode-se baixar.',
  '*{motivo}* — {detalle}': '*{motivo}* — {detalle}',
  '{nrcs}: ventosa en todos los puntos altos; una cada {espaciado} m (2.500 pies) en tramos parejos; y de doble efecto en los quiebres hacia abajo de más de {grados}°. El orificio de purga continua va de {orificioMin} a {orificioMax} mm. *CAV* purga aire con la línea en presión, *AVR* lo saca al llenar y lo deja entrar al vaciar. Si en un punto alto ya hay un bebedero o un hidrante, la salida ventea y la norma no pide ventosa. El perfil es el del terreno: la cañería se supone enterrada a tapada constante.':
    '{nrcs}: ventosa em todos os pontos altos; uma a cada {espaciado} m (2.500 pés) em trechos uniformes; e de duplo efeito nas quebras para baixo de mais de {grados}°. O orifício de purga contínua vai de {orificioMin} a {orificioMax} mm. *CAV* purga ar com a linha em pressão, *AVR* o tira ao encher e o deixa entrar ao esvaziar. Se num ponto alto já há um bebedouro ou um hidrante, a saída ventila e a norma não pede ventosa. O perfil é o do terreno: supõe-se a tubulação enterrada com recobrimento constante.',

  // los cinco rótulos del motivo
  'Punto alto': 'Ponto alto',
  'Quiebre hacia abajo': 'Quebra para baixo',
  'Tramo largo': 'Trecho longo',
  'Entrada': 'Entrada',
  'Extremo': 'Extremidade',

  // el motor de la manguera
  'Interpolado entre los dos diámetros medidos en el ensayo.':
    'Interpolado entre os dois diâmetros medidos no ensaio.',
  'El ensayo midió 76 y 102 mm; {d} mm queda por debajo. Se usa C = {c}, el más desfavorable de los dos medidos, en lugar de extrapolar.':
    'O ensaio mediu 76 e 102 mm; {d} mm fica abaixo. Usa-se C = {c}, o mais desfavorável dos dois medidos, em vez de extrapolar.',
  'El ensayo midió 76 y 102 mm; {d} mm queda por encima. Se usa C = {c} para no acreditarle a la manguera una lisura que no se midió.':
    'O ensaio mediu 76 e 102 mm; {d} mm fica acima. Usa-se C = {c} para não creditar à mangueira uma lisura que não foi medida.',
  'La velocidad es de {v} m/s y la norma de cañerías de riego pone el techo en {tope} m/s (5 pies/s) cuando la línea termina en una canilla, que es el caso de toda manguera. No es por fricción: es por el golpe al cerrar.':
    'A velocidade é de {v} m/s e a norma de tubulações de irrigação põe o teto em {tope} m/s (5 pés/s) quando a linha termina numa torneira, que é o caso de toda mangueira. Não é por atrito: é pelo golpe ao fechar.',
  'Sin largo equivalente por acoples: la cuenta es sólo fricción del tubo. La norma pide incluir las pérdidas locales de acoples, codos y canillas.':
    'Sem comprimento equivalente por conexões: a conta é só atrito do tubo. A norma pede incluir as perdas locais de conexões, joelhos e torneiras.',
  'Si la manguera no trae presión nominal impresa —el caso habitual—, la norma la limita a {carga} m.c.a. de carga de trabajo; y cuando sí la trae, sólo se puede usar el {pct} % de esa nominal como margen contra el golpe de ariete.':
    'Se a mangueira não vem com pressão nominal impressa —o caso habitual—, a norma a limita a {carga} m.c.a. de carga de trabalho; e quando vem, só se pode usar {pct} % dessa nominal como margem contra o golpe de aríete.',
  'Ningún diámetro de la serie llega con esa carga y esa longitud: hay que acortar la tirada, subir la toma o poner una bomba.':
    'Nenhum diâmetro da série chega com essa carga e esse comprimento: é preciso encurtar o trecho, elevar a tomada ou colocar uma bomba.',
  'Con el coeficiente de catálogo (C = {c}) habría alcanzado la de {pulgadas}. Con el medido en manguera no alcanza: es el error que hace comprar una manguera chica.':
    'Com o coeficiente de catálogo (C = {c}) teria bastado a de {pulgadas}. Com o medido em mangueira não basta: é o erro que faz comprar uma mangueira pequena.',

  // el motor de las ventosas
  'El perfil no tiene suficientes puntos para analizar.':
    'O perfil não tem pontos suficientes para analisar.',
  'Punto alto de {prominencia} m de prominencia. Acá se junta el aire mientras la línea trabaja: va una purga continua.':
    'Ponto alto de {prominencia} m de proeminência. Aqui o ar se acumula enquanto a linha trabalha: vai uma purga contínua.',
  'La traza quiebra {grados}° hacia abajo. No es una loma, pero la norma pide ventosa de doble efecto igual: en el llenado el aire se queda acá.':
    'O traçado quebra {grados}° para baixo. Não é uma elevação, mas a norma pede ventosa de duplo efeito de todo jeito: no enchimento o ar fica aqui.',
  'Entrada de la línea: ventosa de doble efecto para el llenado y para que no se aplaste al vaciarse.':
    'Entrada da linha: ventosa de duplo efeito para o enchimento e para que não colapse ao esvaziar.',
  'Extremo de la línea. Si termina en una salida abierta —un bebedero sin válvula— ya ventea y no hace falta.':
    'Extremidade da linha. Se termina numa saída aberta —um bebedouro sem válvula— já ventila e não faz falta.',
  'Tramo largo sin punto alto: la norma pide una ventosa cada {tope} m (2.500 pies) aunque el terreno sea parejo.':
    'Trecho longo sem ponto alto: a norma pede uma ventosa a cada {tope} m (2.500 pés) mesmo que o terreno seja plano.',
  'En el punto alto de {d} m ya hay una salida: la norma no pide ventosa ahí, porque la salida ventea.':
    'No ponto alto de {d} m já há uma saída: a norma não pede ventosa ali, porque a saída ventila.',
  'La línea mide {largo} m. La norma avisa que en cañerías de más de {tope} m puede hacer falta ventear de más para poder llenarla.':
    'A linha mede {largo} m. A norma avisa que em tubulações de mais de {tope} m pode ser necessário ventilar mais para conseguir enchê-la.',
  'No hay ningún punto alto de más de {prom} m de prominencia en esta traza. Con un DEM de 30 m eso puede ser el terreno o puede ser el dato: si la traza se va a enterrar, conviene bajar el umbral o relevar el perfil con GPS.':
    'Não há nenhum ponto alto de mais de {prom} m de proeminência neste traçado. Com um DEM de 30 m isso pode ser o terreno ou pode ser o dado: se o traçado vai ser enterrado, convém baixar o limiar ou levantar o perfil com GPS.',

  // ── 2d-30 · la cobertura del suelo ────────────────────────────────────────
  // El marco del panel, las tres clases de WorldCover que todavía no estaban
  // y las plantillas del motor, que desde esta rebanada no escribe oraciones.

  'Cobertura del suelo (satelital)': 'Cobertura do solo (satelital)',
  'Marcá los mojones del predio para analizar su cobertura vegetal.':
    'Marque os marcos do terreno para analisar sua cobertura vegetal.',
  'Marcá al menos 3 mojones para delimitar el predio.':
    'Marque pelo menos 3 marcos para delimitar o terreno.',
  'No se pudo obtener la cobertura.': 'Não foi possível obter a cobertura.',
  'Analizando cobertura…': 'Analisando cobertura…',
  'Volver a analizar': 'Analisar de novo',
  'Analizar cobertura del predio': 'Analisar a cobertura do terreno',
  'Arbolado': 'Arvoredo',

  // Las tres clases de WorldCover que la tabla del CN no nombra igual: ahí
  // son «Construido», «Suelo desnudo» y «Humedal», y acá llevan el nombre
  // largo de la clasificación.
  'Construido / urbano': 'Construído / urbano',
  'Suelo desnudo / ralo': 'Solo exposto / ralo',
  'Humedal herbáceo': 'Área úmida herbácea',

  // La banda de forraje medido de las clases del predio.
  'Forraje medido en clases de cobertura como las de este predio: *{min} a {max} kg MS/ha·año*.':
    'Forragem medida em classes de cobertura como as deste terreno: *{min} a {max} kg MS/ha·ano*.',
  'Es una banda y no un número: sale de {sitios} sitios medidos en el mundo, y se calculó sobre el {pct} % del predio.':
    'É uma faixa e não um número: sai de {sitios} locais medidos no mundo, e foi calculada sobre {pct} % do terreno.',
  'Pastoreo muestra otro número y no mide lo mismo que este.':
    'Pastoreio mostra outro número e não mede o mesmo que este.',
  'Esta banda sale de mediciones de campo en sitios cuya cobertura satelital es como la de acá: doce sitios, cuatro continentes. El de Pastoreo sale de la lluvia anual y no mira qué crece encima. Cuando difieren mucho es porque el predio tiene monte o suelo desnudo, y el de la lluvia no lo sabe.':
    'Esta faixa sai de medições de campo em locais cuja cobertura de satélite é como a daqui: doze locais, quatro continentes. O de Pastoreio sai da chuva anual e não olha o que cresce em cima. Quando diferem muito é porque o terreno tem mata ou solo exposto, e o da chuva não sabe disso.',
  'Lo que la banda no puede estrechar es justo lo que más mueve el número: cuánta luz llega al piso. Medido contra su propio rodal, la capa herbácea de un bosque va del 0,4 % bajo conífera cerrada al 92 % en una pradera con leñosas dispersas —un factor 236— y la clase de cobertura no distingue entre esos dos. Por eso hay una banda ancha en vez de un número cómodo.':
    'O que a faixa não pode estreitar é justamente o que mais move o número: quanta luz chega ao chão. Medida contra o seu próprio povoamento, a camada herbácea de uma mata vai de 0,4 % sob conífera fechada a 92 % num campo com lenhosas dispersas —um fator 236— e a classe de cobertura não distingue esses dois. Por isso há uma faixa larga em vez de um número cómodo.',
  'Hay una medición que lo muestra adentro de un solo bosque: en Colorado, las parcelas bajo dosel de pino y las aberturas del mismo rodal, cosechadas el mismo día, dan 39 y 658 kg MS/ha·año. El clima de las dos es idéntico.':
    'Há uma medição que mostra isso dentro de uma só mata: no Colorado, as parcelas sob dossel de pinheiro e as clareiras do mesmo povoamento, colhidas no mesmo dia, dão 39 e 658 kg MS/ha·ano. O clima das duas é idêntico.',

  // Las plantillas del motor: la nota de escorrentía, la lectura de la
  // composición y las tres advertencias de la banda.
  'Alta proporción de suelo desnudo/impermeable: esperá más escorrentía (CN alto).':
    'Alta proporção de solo exposto/impermeável: espere mais escoamento (CN alto).',
  'Buena cobertura arbórea: menor escorrentía y más infiltración (CN bajo).':
    'Boa cobertura arbórea: menor escoamento e mais infiltração (CN baixo).',
  'Cobertura mixta: escorrentía moderada.': 'Cobertura mista: escoamento moderado.',
  'Cobertura dominante: {clase} ({pct} %).': 'Cobertura dominante: {clase} ({pct} %).',
  '{pct} % de bosque/arbolado — valor para biodiversidad, sombra y captura de carbono.':
    '{pct} % de mata/arvoredo — valor para biodiversidade, sombra e captura de carbono.',
  '{pct} % de suelo desnudo/ralo: prioridad de restauración con cobertura vegetal.':
    '{pct} % de solo exposto/ralo: prioridade de restauração com cobertura vegetal.',
  '{pct} % construido/urbano dentro del polígono — revisá que el límite del predio sea correcto.':
    '{pct} % construído/urbano dentro do polígono — confira se o limite do terreno está correto.',
  '{pct} % de cultivo: base para planificar rotaciones y riego por sector.':
    '{pct} % de cultivo: base para planejar rotações e irrigação por setor.',
  'Predio mayormente natural. Usá el % de pastizal/arbusto para calibrar la carga de pastoreo.':
    'Terreno predominantemente natural. Use o % de campo/arbusto para calibrar a lotação.',
  '{pct} % del predio tiene clases sin ninguna medición de campo ({clases}): queda afuera de la banda.':
    '{pct} % do terreno tem classes sem nenhuma medição de campo ({clases}): fica fora da faixa.',
  'La banda se calculó sobre el {pct} % del predio, así que dice poco del resto.':
    'A faixa foi calculada sobre {pct} % do terreno, então diz pouco do resto.',
  'La clase de cobertura sola no define el forraje: entre los sitios medidos de estas clases hay un factor {factor}. Lo que estrecha la banda es la lluvia, y el dosel cuando hay monte.':
    'A classe de cobertura sozinha não define a forragem: entre os locais medidos dessas classes há um fator {factor}. O que estreita a faixa é a chuva, e o dossel quando há mata.',
  // ── 2d-31 · lo que se escapaba por el agujero del paréntesis ──
  //
  // Doce oraciones en cinco archivos que `TRADUCIDOS` ya declaraba. No son una
  // rebanada nueva: son el renglon que el guardia no podía ver.
  //
  // El vocabulario de obra de tierra: el terraplén es `aterro`, el banco
  // —la tierra sin esponjar, medida en el corte— es `banco` igual, y el
  // factor de contracción es `fator de contração`. El muro de una represa de
  // tierra es `barragem` cuando se habla de la obra y `macico` cuando se habla
  // del cuerpo; acá las dos oraciones hablan del volumen del cuerpo, así que
  // va `macico`. El vaso que embalsa es `reservatório` y lo embalsado,
  // `represado`.
  'el modelo de elevación': 'o modelo de elevação',
  'Volumen embalsado integrando la elevación de {relieve} bajo el nivel de agua (orientativo). El movimiento de tierra y la eficiencia del sitio están más abajo, según el tipo de obra.':
    'Volume represado integrando a elevação de {relieve} abaixo do nível de água (orientativo). A movimentação de terra e a eficiência do local estão mais abaixo, conforme o tipo de obra.',
  '{agua} m³ de agua ÷ {tierra} m³ de tierra movida (en banco, con factor de contracción {factor}).':
    '{agua} m³ de água ÷ {tierra} m³ de terra movimentada (em banco, com fator de contração {factor}).',
  'm³ de agua embalsada ÷ m³ del muro (terraplén). Cuanto más agua se embalsa con menos muro —un buen cuello de botella entre laderas— mayor la eficiencia y mejor el sitio elegido.':
    'm³ de água represada ÷ m³ do maciço (aterro). Quanto mais água se represa com menos maciço —um bom estrangulamento entre encostas— maior a eficiência e melhor o local escolhido.',
  'Elegí el lado del muro (paso 3) para delinear su cuenca de aporte.':
    'Escolha o lado da barragem (passo 3) para delinear sua bacia de contribuição.',
  'Cargá el clima (pestaña Clima) para simular el balance mensual de agua.':
    'Carregue o clima (aba Clima) para simular o balanço mensal de água.',
  'Ponderado por lo que ve el satélite: {clases}{mas}. Es el mismo criterio con el que se dimensionan swales y cuenca.':
    'Ponderado pelo que o satélite vê: {clases}{mas}. É o mesmo critério com que se dimensionam swales e bacia.',
  // El rango de dias y los ejemplos de especies viajan como dato: el rango no
  // tiene palabras y los ejemplos son la tabla `DESCANSOS` de `lib/manejos.ts`,
  // que todavia no esta declarada. Queda anotado en el plan.
  'Vos tenés: {ejemplos}. Descanso de {fresco} días con tiempo fresco y {caluroso} con calor.':
    'Você tem: {ejemplos}. Descanso de {fresco} dias com tempo fresco e {caluroso} com calor.',
  'Del plano salen {pct} % que no es tierra de pastoreo ({cuales}), así que la superficie arranca en {ha} ha y no en {total}.':
    'Saem da planta {pct} % que não é terra de pastoreio ({cuales}), então a superfície começa em {ha} ha e não em {total}.',
  '{m3} m³ útiles · {muertos} muertos': '{m3} m³ úteis · {muertos} mortos',
  'Los trimestres salen de las superficies y los consumos de *Captación*, que es la pestaña que los tiene. Sin eso acá sólo está la reserva, y falta la mitad de la pregunta.':
    'Os trimestres saem das superfícies e dos consumos de *Captação*, que é a aba que os tem. Sem isso aqui só está a reserva, e falta a metade da pergunta.',
  '{m3} m³/año · {pct} %': '{m3} m³/ano · {pct} %',
  ' · {v} m³ tierra/m³ agua': ' · {v} m³ terra/m³ água',
  'El techo del sitio (Yp), según el agua que tuviera el perfil':
    'O teto do local (Yp), conforme a água que o perfil tivesse',

  // ─── 2d-33 · El master plan ──────────────────────────────────────────────
  //
  // El panel y su motor. El vocabulario: la ladera es `encosta`, la pendiente
  // `declive`, el escurrimiento `escoamento`, la tranquera `porteira`, el
  // potrero `piquete` y el espejo de agua `espelho`. «Posicionar» y no
  // «ubicar»: en portugués de Brasil `ubicar` no existe. La huella de una
  // construcción es su `implantação` —`pegada` es la del pie y la del
  // carbono—, y las geadas de fundo de vale se dicen igual que acá.
  //
  // «Master plan» se queda como está: es el nombre con el que la pestaña y la
  // capa ya se llaman, en los dos idiomas.
  'Sugerencias Master Plan': 'Sugestões Master Plan',
  'Marcá tu *zona 0* (casa / edificio principal) y el *punto de acceso* al terreno, declará el programa del predio con su superficie y el motor ubica las *viviendas y demás elementos* dentro del predio —en relación a la casa (zonas de permacultura)— y traza los *caminos* desde el acceso. Son sugerencias: creá zona, modificá o descartá.':
    'Marque sua *zona 0* (casa / edifício principal) e o *ponto de acesso* ao terreno, declare o programa da propriedade com sua superfície e o motor posiciona as *moradias e demais elementos* dentro da propriedade —em relação à casa (zonas de permacultura)— e traça os *caminhos* desde o acesso. São sugestões: crie zona, modifique ou descarte.',
  'Primero calculá la *topografía* del predio: el motor la usa para ubicar todo.':
    'Primeiro calcule a *topografia* da propriedade: o motor a usa para posicionar tudo.',
  'Herramientas relacionadas': 'Ferramentas relacionadas',
  'sol · viento · fuego': 'sol · vento · fogo',
  'captación · riego': 'captação · irrigação',
  'Potreros': 'Piquetes',
  'pastoreo rotativo': 'pastoreio rotativo',
  'El master plan ubica los elementos; estas herramientas complementan el diseño con sus propios análisis.':
    'O master plan posiciona os elementos; estas ferramentas complementam o desenho com suas próprias análises.',

  // Las dos referencias que el plan necesita antes de poder correr.
  'Zona 0 — casa / edificio principal': 'Zona 0 — casa / edifício principal',
  'Quitar zona 0': 'Remover zona 0',
  'Marcá el punto central de tu casa: el motor ubica todo lo demás en relación a esta referencia (zonas de permacultura).':
    'Marque o ponto central da sua casa: o motor posiciona todo o resto em relação a esta referência (zonas de permacultura).',
  'Reubicar zona 0': 'Reposicionar zona 0',
  'Marcar zona 0 en el mapa': 'Marcar zona 0 no mapa',
  'Punto de acceso al terreno': 'Ponto de acesso ao terreno',
  'Quitar acceso': 'Remover acesso',
  'Marcá por dónde se entra al predio (tranquera / portón): los caminos del plan arrancan desde ahí.':
    'Marque por onde se entra na propriedade (porteira / portão): os caminhos do plano começam dali.',
  'Reubicar acceso': 'Reposicionar acesso',
  'Marcar acceso en el mapa': 'Marcar acesso no mapa',

  // Los campos de cada ítem del programa. 'EV/ha' no está porque no tiene
  // ninguna palabra adentro: está declarado en el guardia.
  'Cantidad': 'Quantidade',
  '¿Qué es?': 'O que é?',
  'Cabezas': 'Cabeças',
  'Especie': 'Espécie',
  'Hectáreas': 'Hectares',
  'Ha a regar': 'Ha a irrigar',

  // El total, que son tres oraciones y no una partida: cada una es una
  // cláusula con su separador, como el renglón de la validación del patrón.
  'Superficie requerida: *{ha} ha*': 'Superfície necessária: *{ha} ha*',
  ' · Predio: *{ha} ha*': ' · Propriedade: *{ha} ha*',
  ' — ⚠ el programa no entra completo en el predio':
    ' — ⚠ o programa não cabe inteiro na propriedade',

  // Las tres maneras de pedir lo que falta, enteras: el artículo y la
  // conjunción son lo primero que cambia de idioma a idioma.
  'Marcá la *zona 0* y el *punto de acceso* arriba para poder generar el master plan.':
    'Marque a *zona 0* e o *ponto de acesso* acima para poder gerar o master plan.',
  'Marcá la *zona 0* arriba para poder generar el master plan.':
    'Marque a *zona 0* acima para poder gerar o master plan.',
  'Marcá el *punto de acceso* arriba para poder generar el master plan.':
    'Marque o *ponto de acesso* acima para poder gerar o master plan.',
  'Regenerar master plan': 'Gerar master plan novamente',
  'Generar master plan': 'Gerar master plan',
  'Ubicaciones sugeridas': 'Localizações sugeridas',
  'Línea punteada en el mapa = sugerencia. «Crear zona» la convierte en zona editable.':
    'Linha pontilhada no mapa = sugestão. «Criar zona» a converte em zona editável.',
  '✓ Crear zona': '✓ Criar zona',

  // ── El dimensionado de cada ítem y el nombre del elemento ubicado. Cinco
  //    de las siete plantillas se escriben igual en portugués y están
  //    declaradas como iguales a propósito en el guardia.
  '{cabezas} cab. {especie} ≈ {ev} EV ÷ {recept} EV/ha = {ha} ha':
    '{cabezas} cab. {especie} ≈ {ev} EV ÷ {recept} EV/ha = {ha} ha',
  '{ha} ha declaradas': '{ha} ha declaradas',
  'riego de {ha} ha ≈ {m3} m³ → espejo {espejo} ha (prof. {prof} m)':
    'irrigação de {ha} ha ≈ {m3} m³ → espelho {espejo} ha (prof. {prof} m)',
  '{n} × {m2} m² (huella + entorno)': '{n} × {m2} m² (implantação + entorno)',
  '{que}': '{que}',
  '{que} {n}': '{que} {n}',
  '{que} ({ha} ha)': '{que} ({ha} ha)',

  // ── Por qué esa celda ganó: lo que el terreno tiene a favor o en contra.
  'terreno casi plano': 'terreno quase plano',
  'pendiente suave': 'declive suave',
  'pendiente alta': 'declive alto',
  'fuera de drenajes': 'fora das drenagens',
  'zona de escorrentía': 'zona de escoamento',
  'ladera al {lado}, al sol': 'encosta ao {lado}, ao sol',
  'ladera sombría': 'encosta sombreada',
  'cerca del acceso': 'perto do acesso',
  'posición elevada protegida': 'posição elevada protegida',
  'posición baja (humedad)': 'posição baixa (umidade)',
  'con vistas': 'com vista',
  'agua cercana sin riesgo': 'água próxima sem risco',
  'reparo del viento': 'abrigo do vento',
  'alta captación de flujos': 'alta captação de fluxos',
  'captación media': 'captação média',
  'poca acumulación': 'pouca acumulação',
  'plano para excavar': 'plano para escavar',
  'punto bajo natural': 'ponto baixo natural',
  'apto pastizal': 'apto para pastagem',
  'plano, apto maquinaria': 'plano, apto para máquinas',
  'pendiente leve': 'declive leve',
  'pendiente excesiva para cultivo': 'declive excessivo para cultivo',
  'a media ladera, sin heladas de fondo': 'a meia encosta, sem geadas de fundo',

  // ── Y lo que tiene a favor o en contra el conjunto. «Junto a» existe en
  //    portugués, pero con un nombre propio adentro lo corriente es «ao lado
  //    de», que además deja la entrada distinta de su clave.
  'a la distancia adecuada de la casa': 'à distância adequada da casa',
  'lejos de su zona ideal respecto de la casa': 'longe de sua zona ideal em relação à casa',
  'junto a {que}': 'ao lado de {que}',
  'demasiado cerca de la casa': 'muito perto da casa',
  '⚠ solo entró el {pct}% de la superficie requerida':
    '⚠ só entrou {pct}% da superfície necessária',

  // Las cuatro especies de ganado, que el portugués escribe igual: están
  // declaradas como iguales a propósito en el guardia.
  'Bovino': 'Bovino',
  'Ovino': 'Ovino',
  'Caprino': 'Caprino',
  'Equino': 'Equino',

  // ─── 2d-33 · Las siete que escondía el rango del guardia ─────────────────
  //
  // `CutFillPanel.tsx` está declarado traducido desde la 2d-4, y estas siete
  // oraciones nunca pasaron por `t()`: el nodo que las contiene empieza con
  // una interpolación que abre otro JSX, y desde la 2d-31 el rango se la
  // comía entera. Dos de ellas son las notas de cómo se calcula el muro, que
  // es de lo más caro que dice este panel.
  'El espejo de agua ya no está en el mapa: la ficha queda, pero no se puede volver a abrir.':
    'O espelho de água já não está no mapa: a ficha fica, mas não se pode abrir de novo.',
  'El muro se calcula punto por punto sobre el perfil del terreno bajo el eje elegido, no como un prisma de altura constante: por eso hay un máximo y un promedio. El volumen del terraplén es la integral de la sección a lo largo del eje.':
    'O maciço é calculado ponto a ponto sobre o perfil do terreno sob o eixo escolhido, e não como um prisma de altura constante: por isso há um máximo e uma média. O volume do aterro é a integral da seção ao longo do eixo.',
  'Sin perfil del terreno bajo el eje: el muro se estima como un prisma de altura constante, que sobredimensiona el terraplén. Elegí el lado del polígono que hace de muro para afinar el cálculo.':
    'Sem perfil do terreno sob o eixo: o maciço é estimado como um prisma de altura constante, o que superdimensiona o aterro. Escolha o lado do polígono que faz de barragem para afinar o cálculo.',
  'Con este nivel de agua el terreno del eje ya está por encima: la obra es una excavación, no un muro. Todo el suelo que saques se convierte en capacidad.':
    'Com este nível de água o terreno do eixo já está acima: a obra é uma escavação, não um maciço. Todo o solo que você tirar se converte em capacidade.',
  'Queda en la lista con sus parámetros y sus números. Después podés mover el nivel o probar otro espejo sin perder ésta.':
    'Fica na lista com seus parâmetros e seus números. Depois você pode mover o nível ou testar outro espelho sem perder esta.',
  'Simulación anual del embalse': 'Simulação anual do reservatório',
  'De dónde salen estos números': 'De onde saem estes números',

  // ─── 2d-34 · El informe · la barra, el índice, el terreno y el clima ─────
  //
  // Las dos rutas del informe —el borrador y el link compartido— no montaban
  // `ProveedorIdioma`, así que `useTextos()` devolvía castellano en silencio.
  // Ahora lo monta `InformeView` y el informe compartido se lee en el idioma
  // de **quien abre el link**: no hay perfil, así que la cadena cae en la
  // cookie y en el `Accept-Language`. El plan que decide la marca de agua y
  // la descarga sigue siendo el del dueño: son dos preguntas distintas.
  'Bajar el informe es del plan Personal.': 'Baixar o relatório é do plano Personal.',
  'Descargar PDF': 'Baixar PDF',
  'Este informe no se puede descargar.': 'Este relatório não pode ser baixado.',
  'El análisis se mira en pantalla y se comparte por link. Bajarlo en PDF forma parte del plan Personal de acequia.':
    'A análise se vê na tela e se compartilha por link. Baixá-la em PDF faz parte do plano Personal de acequia.',
  'Contenido': 'Conteúdo',

  // Los catorce títulos de capítulo, que son el índice y el encabezado.
  'Extremos y riesgo climático': 'Extremos e risco climático',
  'Contexto ecológico y cultural': 'Contexto ecológico e cultural',
  'Contexto vivo (biodiversidad)': 'Contexto vivo (biodiversidade)',
  'Captación de agua de lluvia': 'Captação de água de chuva',
  'Red de agua por tubería': 'Rede de água por tubulação',
  'Represa / reservorio': 'Barragem / reservatório',
  'Riego por sector': 'Irrigação por setor',
  'Presupuesto y retorno': 'Orçamento e retorno',
  'Zonificación predial': 'Zoneamento da propriedade',

  // 1 · Datos del terreno.
  'Datos del terreno': 'Dados do terreno',
  'Sin mojones registrados.': 'Sem marcos registrados.',
  'Área': 'Área',
  'Perímetro': 'Perímetro',
  'vértices': 'vértices',
  'Latitud': 'Latitude',
  'Longitud': 'Longitude',
  'Linderos': 'Divisas',
  'Tramo': 'Trecho',
  'Azimut': 'Azimute',
  'Rumbo cuadrantal': 'Rumo quadrantal',

  // 2 · Clima.
  'Mapa de 1 km — Beck et al. (2023), período 1991–2020':
    'Mapa de 1 km — Beck et al. (2023), período 1991–2020',
  '· con las medias daría {codigo}: el predio está sobre un límite':
    '· com as médias daria {codigo}: a propriedade está sobre um limite',
  'Aridez (P/ETP)': 'Aridez (P/ETP)',
  '{periodo} (hoy)': '{periodo} (hoje)',
  'Las especies de ciclo largo conviene elegirlas para ese clima y no para el actual.':
    'As espécies de ciclo longo convém escolher para esse clima e não para o atual.',
  'El salto ya ocurrió: lo que anduvo históricamente en este lugar puede no ser lo que ande hoy.':
    'O salto já aconteceu: o que funcionou historicamente neste lugar pode não ser o que funciona hoje.',
  'Beck et al. (2023), mismo mapa de 1 km leído en tres períodos. El futuro es el escenario intermedio SSP2-4.5: es una proyección climática, no un pronóstico.':
    'Beck et al. (2023), o mesmo mapa de 1 km lido em três períodos. O futuro é o cenário intermediário SSP2-4.5: é uma projeção climática, não uma previsão.',
  'ETP Hargreaves': 'ETP Hargreaves',
  'GDD (base 10)': 'GDD (base 10)',
  'grados-día anuales': 'graus-dia anuais',
  'Viento': 'Vento',
  '{v} m/s medio': '{v} m/s médio',
  'Amplitud térmica': 'Amplitude térmica',
  'media diaria': 'média diária',
  'Heladas:': 'Geadas:',
  'Meses con riesgo: {meses}.': 'Meses com risco: {meses}.',

  // 3 · Extremos y riesgo climático.
  'Tormenta T10': 'Tempestade T10',
  '24 h · retorno 10 años': '24 h · retorno 10 anos',
  'Tormenta T100': 'Tempestade T100',
  '24 h · retorno 100 años': '24 h · retorno 100 anos',
  'Racha seca máx.': 'Estiagem máx.',
  'sin lluvia (histórica)': 'sem chuva (histórica)',
  'Días ≥ 35 °C': 'Dias ≥ 35 °C',
  'Período de retorno': 'Período de retorno',
  'Lluvia máx. 24 h (mm)': 'Chuva máx. 24 h (mm)',
  'T{n} (1 en {n} años)': 'T{n} (1 em {n} anos)',
  '*Heladas:* ~{dias} días/año (tmín ≤ {umbral} °C).':
    '*Geadas:* ~{dias} dias/ano (tmín ≤ {umbral} °C).',
  'Última típica: {fecha}.': 'Última típica: {fecha}.',
  'Primera típica: {fecha}.': 'Primeira típica: {fecha}.',
  'Período libre de heladas: ~{dias} días.': 'Período livre de geadas: ~{dias} dias.',
  '*Heladas:* sin heladas significativas en el registro.':
    '*Geadas:* sem geadas significativas no registro.',
  '*Precipitación interanual de esta serie:* media {media} mm (mín {min} · máx {max} · variabilidad CV {cv} %).':
    '*Precipitação interanual desta série:* média {media} mm (mín {min} · máx {max} · variabilidade CV {cv} %).',
  '*Las dos lluvias de este informe no coinciden.*':
    '*As duas chuvas deste relatório não coincidem.*',
  'El capítulo de clima da *{climatologia} mm/año* y esta serie, *{serie} mm/año*: {dif} % de diferencia.':
    'O capítulo de clima dá *{climatologia} mm/ano* e esta série, *{serie} mm/ano*: {dif} % de diferença.',
  'Son dos fuentes para el mismo punto, y cada mitad del análisis usa una: la aridez, la receptividad, el escurrimiento y la captación salen de la primera; la variabilidad entre años, las rachas secas y las tormentas de diseño, de la segunda.':
    'São duas fontes para o mesmo ponto, e cada metade da análise usa uma: a aridez, a capacidade de suporte, o escoamento e a captação saem da primeira; a variabilidade entre anos, as estiagens e as tempestades de projeto, da segunda.',
  'Para el total anual pesa más la del capítulo de clima, que está anclada a pluviómetros; el reanálisis no asimila observaciones de lluvia.':
    'Para o total anual pesa mais a do capítulo de clima, que está ancorada em pluviômetros; a reanálise não assimila observações de chuva.',
  'Ninguna de las dos está anclada a pluviómetros acá, así que la diferencia no tiene un lado preferido.':
    'Nenhuma das duas está ancorada em pluviômetros aqui, então a diferença não tem um lado preferido.',
  'Lo decide el registro de una estación cercana. Mientras no esté, de qué lado conviene equivocarse depende de qué se dimensione: para saber si el agua alcanza, la lluvia menor; para dimensionar lo que tiene que aguantarla, la mayor.':
    'Quem decide é o registro de uma estação próxima. Enquanto não houver, para que lado convém errar depende do que se dimensiona: para saber se a água é suficiente, a chuva menor; para dimensionar o que tem de aguentá-la, a maior.',
  '*Esta serie está escalada al dato local.*': '*Esta série está escalada ao dado local.*',
  'De {antes} a {despues} mm/año con {fuente}, que es lo que hace que este capítulo y el de clima hablen de la misma lluvia.':
    'De {antes} para {despues} mm/ano com {fuente}, que é o que faz este capítulo e o de clima falarem da mesma chuva.',
  'De {antes} a {despues} mm/año, que es lo que hace que este capítulo y el de clima hablen de la misma lluvia.':
    'De {antes} para {despues} mm/ano, que é o que faz este capítulo e o de clima falarem da mesma chuva.',
  'Se escalaron las acumulaciones —el balance hídrico y los totales del año— *y no la tormenta de diseño*, que sigue saliendo de la serie cruda: el escalado lineal corrige la media y no la distribución, así que multiplicar el cuantil de Gumbel por el mismo factor no tendría respaldo.':
    'Foram escaladas as acumulações —o balanço hídrico e os totais do ano— *e não a tempestade de projeto*, que continua saindo da série bruta: o escalonamento linear corrige a média e não a distribuição, então multiplicar o quantil de Gumbel pelo mesmo fator não teria respaldo.',
  'Como el dato local llueve más que el reanálisis, esa tormenta queda del lado corto: para vertederos y alcantarillas conviene subir un escalón el período de retorno.':
    'Como no dado local chove mais que na reanálise, essa tempestade fica do lado curto: para vertedores e bueiros convém subir um degrau no período de retorno.',
  'Fuente: {fuente} ({periodo}, {anios} años).': 'Fonte: {fuente} ({periodo}, {anios} anos).',
  'Tormenta de diseño por {metodo}.': 'Tempestade de projeto por {metodo}.',
  'ERA5 (~10 km) puede subestimar heladas en valles — orientativo.':
    'ERA5 (~10 km) pode subestimar geadas em vales — orientativo.',

  // ─── 2d-34 · El informe · contexto ecológico y cultural ──────────────────
  //
  // El capítulo más largo del informe: la ficha del bioma, las prácticas, los
  // siete censos nacionales y los saberes. La **ficha misma** —el resumen del
  // ecosistema, la vegetación, la fauna, los suelos, las especies, el detalle
  // de cada práctica y de cada saber— es contenido y sigue en castellano, con
  // una nota al pie que lo dice; acá está la cáscara que la enmarca.
  'Aspecto': 'Aspecto',
  'Descripción': 'Descrição',
  'Especies clave': 'Espécies-chave',
  'Fechadas y sin atribución de autoría: el registro data la obra, no quién la hizo.':
    'Datadas e sem atribuição de autoria: o registro data a obra, não quem a fez.',

  // Registro de comunidades del INAI (Argentina).
  'Pueblos originarios con comunidades registradas':
    'Povos originários com comunidades registradas',
  'En {departamento}, {provincia}: una comunidad registrada, de {pueblos}.':
    'Em {departamento}, {provincia}: uma comunidade registrada, do povo {pueblos}.',
  'En {departamento}, {provincia}: {comunidades} comunidades registradas, de {pueblos}.':
    'Em {departamento}, {provincia}: {comunidades} comunidades registradas, dos povos {pueblos}.',
  'En toda la provincia de {provincia}: {comunidades} comunidades registradas de {pueblos} pueblos, con el relevamiento territorial de la Ley 26.160 culminado en {culminado} y sin iniciar en {sinRelevar}.':
    'Em toda a província de {provincia}: {comunidades} comunidades registradas de {pueblos} povos, com o levantamento territorial da Ley 26.160 concluído em {culminado} e sem iniciar em {sinRelevar}.',
  'Pueblos: {pueblos}.': 'Povos: {pueblos}.',
  'Fuente: {fuente} · {licencia}.': 'Fonte: {fuente} · {licencia}.',
  'Foto del registro al {fecha}.': 'Foto do registro em {fecha}.',
  'Que un departamento no figure no significa que no haya pueblos originarios: significa que no hay comunidades registradas, y el registro depende de un trámite ante el Estado.':
    'Um departamento não figurar não significa que não haja povos originários: significa que não há comunidades registradas, e o registro depende de um trâmite perante o Estado.',

  // Censo 2022 (Argentina).
  'Personas que se reconocen indígenas (Censo 2022)':
    'Pessoas que se reconhecem indígenas (Censo 2022)',
  'En {departamento}, {provincia}: {personas} personas se reconocen indígenas o descendientes de pueblos originarios, el {porcentaje}% de la población en viviendas particulares.':
    'Em {departamento}, {provincia}: {personas} pessoas se reconhecem indígenas ou descendentes de povos originários, {porcentaje}% da população em domicílios particulares.',
  'En toda la provincia de {provincia}: {personas} personas, el {porcentaje}% de la población en viviendas particulares, contra {pais}% en todo el país.':
    'Em toda a província de {provincia}: {personas} pessoas, {porcentaje}% da população em domicílios particulares, contra {pais}% no país todo.',
  'Pueblos con más población declarada: {lista}, y {resto} pueblos más.':
    'Povos com mais população declarada: {lista}, e outros {resto} povos.',
  'Pueblos con más población declarada: {lista}.':
    'Povos com mais população declarada: {lista}.',
  'Otras {personas} personas no declararon a qué pueblo pertenecen.':
    'Outras {personas} pessoas não declararam a que povo pertencem.',
  'El censo cuenta autorreconocimiento donde la persona vive, no territorio: no dice de quién es la tierra ni quién estuvo antes.':
    'O censo conta autorreconhecimento onde a pessoa vive, não território: não diz de quem é a terra nem quem estava antes.',

  // Censo 2024 (Chile).
  'Pertenencia a un pueblo indígena u originario (Censo 2024, Chile)':
    'Pertencimento a um povo indígena ou originário (Censo 2024, Chile)',
  'En la comuna de {comuna}, {region}: {personas} personas son o se consideran pertenecientes a un pueblo indígena u originario, el {porcentaje}% de las {poblacion} censadas ahí.':
    'Na comuna de {comuna}, {region}: {personas} pessoas são ou se consideram pertencentes a um povo indígena ou originário, {porcentaje}% das {poblacion} censadas ali.',
  'En la provincia de {provincia}, {region}: {personas} personas, el {porcentaje}% de la población censada en sus {comunas} comunas.':
    'Na província de {provincia}, {region}: {personas} pessoas, {porcentaje}% da população censada em suas {comunas} comunas.',
  'La comuna exacta no se pudo determinar.': 'A comuna exata não pôde ser determinada.',
  'En toda la región {region}: {personas} personas, el {porcentaje}% de la población censada, contra {pais}% en todo Chile.':
    'Em toda a região {region}: {personas} pessoas, {porcentaje}% da população censada, contra {pais}% no Chile todo.',
  'Otras {personas} personas marcaron «otro pueblo»: la lista del censo chileno es cerrada, son las {alternativas} alternativas reconocidas por la ley 19.253 y sus modificaciones.':
    'Outras {personas} pessoas marcaram «outro povo»: a lista do censo chileno é fechada, são as {alternativas} alternativas reconhecidas pela ley 19.253 e suas alterações.',
  'El porcentaje se calcula sobre la población censada; el INE publica {porcentajeIne}% para el país porque divide por quienes respondieron la pregunta, y ese denominador no está publicado por comuna.':
    'A porcentagem é calculada sobre a população censada; o INE publica {porcentajeIne}% para o país porque divide por quem respondeu a pergunta, e esse denominador não está publicado por comuna.',
  'La segunda fuente —el {organismo}— no está incluida: {motivo}.':
    'A segunda fonte —o {organismo}— não está incluída: {motivo}.',

  // IV Censo Indígena 2022 (Paraguay).
  'Población indígena (IV Censo Indígena 2022, Paraguay)':
    'População indígena (IV Censo Indígena 2022, Paraguai)',
  'El operativo del IV Censo Indígena 2022 no relevó comunidades en {jurisdiccion}: salió a censar catorce de los diecisiete departamentos del país, más Asunción.':
    'A operação do IV Censo Indígena 2022 não levantou comunidades em {jurisdiccion}: saiu a censar quatorze dos dezessete departamentos do país, mais Assunção.',
  'Eso dice adónde fue el operativo, no que no haya gente.':
    'Isso diz para onde foi a operação, não que não haja gente.',
  'Las {porCarnet} personas que el Censo Nacional contó aparte, por declarar que tienen carnet indígena, no están abiertas por departamento en ningún cuadro.':
    'As {porCarnet} pessoas que o Censo Nacional contou à parte, por declararem ter carteira indígena, não estão abertas por departamento em nenhum quadro.',
  'En el distrito de {distrito}, {departamento}: {personas} personas censadas en una comunidad, aldea, barrio o núcleo de familias.':
    'No distrito de {distrito}, {departamento}: {personas} pessoas censadas em uma comunidade, aldeia, bairro ou núcleo de famílias.',
  'En el distrito de {distrito}, {departamento}: {personas} personas censadas en {localidades} comunidades, aldeas, barrios o núcleos de familias.':
    'No distrito de {distrito}, {departamento}: {personas} pessoas censadas em {localidades} comunidades, aldeias, bairros ou núcleos de famílias.',
  '{nombre} ({censadas} personas: {pueblos})': '{nombre} ({censadas} pessoas: {pueblos})',
  '{lista}; y {resto} más, con {personas} personas entre todas.':
    '{lista}; e outras {resto}, com {personas} pessoas entre todas.',
  'El distrito exacto no se pudo determinar, así que la respuesta es departamental.':
    'O distrito exato não pôde ser determinado, então a resposta é departamental.',
  'En todo {departamento}: {personas} personas indígenas en {distritos} distritos.':
    'Em todo {departamento}: {personas} pessoas indígenas em {distritos} distritos.',
  'Pueblos con más población censada: {lista}, y {resto} pueblos más.':
    'Povos com mais população censada: {lista}, e outros {resto} povos.',
  'Pueblos con más población censada: {lista}.':
    'Povos com mais população censada: {lista}.',
  'Los nombres con barra son un pueblo y no dos: el INE conserva las dos formas porque el pueblo se cambió el nombre y no quiere perder la comparación con los censos anteriores.':
    'Os nomes com barra são um povo e não dois: o INE conserva as duas formas porque o povo mudou de nome e não quer perder a comparação com os censos anteriores.',
  'Relevado desde el 9 de noviembre de 2022, durante quince días.':
    'Levantado a partir de 9 de novembro de 2022, durante quinze dias.',
  'No se publica porcentaje por departamento a propósito: este censo es un operativo aparte del censo nacional, así que el único denominador disponible mediría otra cosa que el numerador.':
    'Não se publica porcentagem por departamento de propósito: este censo é uma operação à parte do censo nacional, então o único denominador disponível mediria outra coisa que o numerador.',
  'El total oficial del país es {total} personas —el {porcentajePais}% de {poblacionPais}—, que suma {operativo} del operativo indígena y {porCarnet} captadas por el Censo Nacional por tenencia de carnet, que ningún cuadro abre por departamento.':
    'O total oficial do país é {total} pessoas —{porcentajePais}% de {poblacionPais}—, que soma {operativo} da operação indígena e {porCarnet} captadas pelo Censo Nacional por posse de carteira, que nenhum quadro abre por departamento.',

  // Censo 2017 (Perú).
  'Población indígena u originaria (Censo 2017, Perú)':
    'População indígena ou originária (Censo 2017, Peru)',
  'En {departamento}: {personas} personas se declararon indígenas u originarias, el {porcentaje}% de las {censadas} censadas de 12 y más años, contra {pais}% en todo el Perú.':
    'Em {departamento}: {personas} pessoas se declararam indígenas ou originárias, {porcentaje}% das {censadas} censadas de 12 anos ou mais, contra {pais}% no Peru todo.',
  'De los Andes {andes} y de la Amazonía {amazonia}; el INEI las publica separadas y el total es esa suma.':
    'Dos Andes {andes} e da Amazônia {amazonia}; o INEI as publica separadas e o total é essa soma.',
  'Lengua materna de esa población: {lista}, y castellano {castellano}.':
    'Língua materna dessa população: {lista}, e espanhol {castellano}.',
  'Lengua materna de esa población: {lista}.': 'Língua materna dessa população: {lista}.',
  'La lengua materna no es el pueblo: es la que se aprendió en la niñez.':
    'A língua materna não é o povo: é a que se aprendeu na infância.',
  'Momento censal del 22 de octubre de 2017.': 'Momento censal de 22 de outubro de 2017.',
  'El universo son las personas de 12 y más años, que es a quienes se les hizo la pregunta: en todo el país {indigena} de {censadas}.':
    'O universo são as pessoas de 12 anos ou mais, que é a quem se fez a pergunta: no país todo {indigena} de {censadas}.',
  'La respuesta es departamental porque los anexos del INEI no bajan a provincia ni a distrito, y el censo no publica un conteo comparable para cada uno de los 55 pueblos que reconoce el Ministerio de Cultura.':
    'A resposta é departamental porque os anexos do INEI não descem a província nem a distrito, e o censo não publica uma contagem comparável para cada um dos 55 povos que o Ministerio de Cultura reconhece.',
  'La segunda fuente —la {organismo}— no está incluida: {motivo}.':
    'A segunda fonte —a {organismo}— não está incluída: {motivo}.',

  // Censo 2022 (Brasil). El encabezado ya está en portugués y por eso está
  // declarado en `IGUALES_A_PROPOSITO` del guardia.
  'En {municipio} ({sigla}): {personas} personas indígenas sobre {poblacion} habitantes, el {porcentaje}%.':
    'Em {municipio} ({sigla}): {personas} pessoas indígenas sobre {poblacion} habitantes, {porcentaje}%.',
  'En todo {estado} son {personas} sobre {poblacion} —el {porcentaje}%—, contra {pais}% en todo Brasil.':
    'Em todo o {estado} são {personas} sobre {poblacion} —{porcentaje}%—, contra {pais}% no Brasil todo.',
  'El municipio brasileño incluye la ciudad y toda su zona rural, así que es la escala que le corresponde a un campo.':
    'O município brasileiro inclui a cidade e toda a sua zona rural, então é a escala que corresponde a uma propriedade rural.',
  'En {estado} ({sigla}): {personas} personas indígenas sobre {poblacion} habitantes, el {porcentaje}%, contra {pais}% en todo Brasil.':
    'Em {estado} ({sigla}): {personas} pessoas indígenas sobre {poblacion} habitantes, {porcentaje}%, contra {pais}% no Brasil todo.',
  '*Este dato es del estado entero y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {estado}.':
    '*Este dado é do estado inteiro e não do município*: o geocodificador devolveu «{buscado}», que não é nenhum dos {municipios} municípios de {estado}.',
  '*Este dato es del estado entero y no del municipio*: no se pudo determinar la localidad del punto.':
    '*Este dado é do estado inteiro e não do município*: não foi possível determinar a localidade do ponto.',
  'A escala de estado el número dice poco, porque la población indígena de Brasil está muy concentrada.':
    'Na escala de estado o número diz pouco, porque a população indígena do Brasil é muito concentrada.',
  'En todo el país son {personas} personas sobre {poblacion} habitantes, en {municipios} municipios —{sinIndigenas} de ellos sin ninguna persona indígena censada—.':
    'No país todo são {personas} pessoas sobre {poblacion} habitantes, em {municipios} municípios —{sinIndigenas} deles sem nenhuma pessoa indígena censada—.',
  'El total combina dos preguntas: {corRaca} declararon «cor ou raça indígena» y {seConsidera} no la declararon pero dijeron considerarse indígenas, pregunta que sólo se hizo dentro de tierras y localidades indígenas.':
    'O total combina duas perguntas: {corRaca} declararam «cor ou raça indígena» e {seConsidera} não a declararam mas disseram considerar-se indígenas, pergunta que só foi feita dentro de terras e localidades indígenas.',
  'Las tierras indígenas no están incluidas: las publica la {organismo} y {motivo}.':
    'As terras indígenas não estão incluídas: quem as publica é a {organismo} e {motivo}.',

  // Censo 2020 (México).
  'Hablantes de lengua indígena (Censo 2020, México)':
    'Falantes de língua indígena (Censo 2020, México)',
  'En {municipio} ({entidad}): {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio, el {porcentaje}%, y de ésas {monolingues} no hablan español.':
    'Em {municipio} ({entidad}): {hablantes} pessoas de 3 anos ou mais falam uma língua indígena, sobre {tresYMas} dessa idade no município, {porcentaje}%, e dessas {monolingues} não falam espanhol.',
  'En {municipio} ({entidad}): {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio, el {porcentaje}%.':
    'Em {municipio} ({entidad}): {hablantes} pessoas de 3 anos ou mais falam uma língua indígena, sobre {tresYMas} dessa idade no município, {porcentaje}%.',
  'En todo {entidad} son {hablantes} —el {porcentaje}%—, contra {pais}% en todo México.':
    'Em todo {entidad} são {hablantes} —{porcentaje}%—, contra {pais}% no México todo.',
  'En {entidad}: {hablantes} personas de 3 años y más hablan una lengua indígena, el {porcentaje}%, contra {pais}% en todo México.':
    'Em {entidad}: {hablantes} pessoas de 3 anos ou mais falam uma língua indígena, {porcentaje}%, contra {pais}% no México todo.',
  '*Este dato es de la entidad entera y no del municipio*: hay {cuantos} municipios llamados «{nombre}» —el censo escribe el nombre sin el distrito que los distingue— y entre ellos la proporción de hablantes va del 4 % al 95 %, así que elegir uno sería arriesgar un número muy equivocado.':
    '*Este dado é da entidade inteira e não do município*: há {cuantos} municípios chamados «{nombre}» —o censo escreve o nome sem o distrito que os distingue— e entre eles a proporção de falantes vai de 4 % a 95 %, então escolher um seria arriscar um número muito errado.',
  'En {entidad}: {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad, el {porcentaje}%, contra {pais}% en todo México.':
    'Em {entidad}: {hablantes} pessoas de 3 anos ou mais falam uma língua indígena, sobre {tresYMas} dessa idade, {porcentaje}%, contra {pais}% no México todo.',
  '*Este dato es de la entidad entera y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {entidad}.':
    '*Este dado é da entidade inteira e não do município*: o geocodificador devolveu «{buscado}», que não é nenhum dos {municipios} municípios de {entidad}.',
  '*Este dato es de la entidad entera y no del municipio*: no se pudo determinar el municipio del punto.':
    '*Este dado é da entidade inteira e não do município*: não foi possível determinar o município do ponto.',
  '*Esto cuenta lengua, no identidad, y la diferencia es grande.*':
    '*Isto conta língua, não identidade, e a diferença é grande.*',
  'El censo le preguntó a toda la población si habla una lengua indígena: {hablantes} personas en el país.':
    'O censo perguntou a toda a população se fala uma língua indígena: {hablantes} pessoas no país.',
  'La pregunta por considerarse indígena se hizo en el cuestionario ampliado, que es una muestra, y da alrededor de {aproximado}, cerca de tres veces más.':
    'A pergunta sobre considerar-se indígena foi feita no questionário ampliado, que é uma amostra, e dá cerca de {aproximado}, quase três vezes mais.',
  'Esa cifra no se puede repartir por municipio porque el INEGI la publica redondeada, así que el número de arriba deja afuera a la mayoría de las personas indígenas de México.':
    'Essa cifra não pode ser repartida por município porque o INEGI a publica arredondada, então o número de cima deixa de fora a maioria das pessoas indígenas do México.',
  '{atribucion} · {licencia}.': '{atribucion} · {licencia}.',
  'En todo el país son {hablantes} personas sobre {tresYMas} de 3 años y más, en {municipios} municipios —{sinHablantes} de ellos sin ningún hablante—.':
    'No país todo são {hablantes} pessoas sobre {tresYMas} de 3 anos ou mais, em {municipios} municípios —{sinHablantes} deles sem nenhum falante—.',
  'Aparte, y sin sumarse, {afro} personas del país se consideran afromexicanas.':
    'À parte, e sem somar-se, {afro} pessoas do país se consideram afro-mexicanas.',
  'El censo no desagrega por pueblo: la lista de los 71 pueblos la publica el {organismo} y {motivo}.':
    'O censo não desagrega por povo: a lista dos 71 povos é publicada pelo {organismo} e {motivo}.',

  // Censo 2018 (Guatemala).
  'Pueblo de pertenencia (Censo 2018, Guatemala)':
    'Povo de pertencimento (Censo 2018, Guatemala)',
  'En {donde}, sobre {poblacion} personas censadas: {maya} del pueblo Maya —el {porcentaje}%, contra {pais}% en todo el país—, {xinka} Xinka y {garifuna} Garífuna.':
    'Em {donde}, sobre {poblacion} pessoas censadas: {maya} do povo Maya —{porcentaje}%, contra {pais}% no país todo—, {xinka} Xinka e {garifuna} Garífuna.',
  '*Este dato es del departamento entero y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {departamento}.':
    '*Este dado é do departamento inteiro e não do município*: o geocodificador devolveu «{buscado}», que não é nenhum dos {municipios} municípios de {departamento}.',
  '*Este dato es del departamento entero y no del municipio*: no se pudo determinar el municipio del punto.':
    '*Este dado é do departamento inteiro e não do município*: não foi possível determinar o município do ponto.',
  '*Los tres no se suman acá, y no es un olvido.*':
    '*Os três não se somam aqui, e não é um esquecimento.*',
  'El INE publica cada pueblo por su cuenta y no publica un total «indígena»; sumarlos daría un número que se vería igual de oficial que los otros y que ningún cuadro del censo avala.':
    'O INE publica cada povo por conta própria e não publica um total «indígena»; somá-los daria um número que pareceria tão oficial quanto os outros e que nenhum quadro do censo avaliza.',
  'Dentro del pueblo Maya, las comunidades lingüísticas más numerosas de {donde} son {lista}.':
    'Dentro do povo Maya, as comunidades linguísticas mais numerosas de {donde} são {lista}.',
  'Son una subdivisión de esos {maya} mayas y suman exactamente ese número: no se agregan.':
    'São uma subdivisão desses {maya} mayas e somam exatamente esse número: não se agregam.',
  'Los municipios con más población {pueblo} de {departamento} son {lista}.':
    'Os municípios com mais população {pueblo} de {departamento} são {lista}.',
  'La pregunta por pueblo de pertenencia se le hizo a toda la población censada —{poblacion} personas en {municipios} municipios— y las categorías del cuadro suman exactamente ese total: no hay «no declarado», así que el porcentaje es directo.':
    'A pergunta sobre povo de pertencimento foi feita a toda a população censada —{poblacion} pessoas em {municipios} municípios— e as categorias do quadro somam exatamente esse total: não há «não declarado», então a porcentagem é direta.',
  'El censo baja hasta lugar poblado y trae el centroide de cada uno; eso no se usa, porque un centroide censal no dibuja dónde vive un pueblo.':
    'O censo desce até lugar povoado e traz o centroide de cada um; isso não se usa, porque um centroide censal não desenha onde vive um povo.',
  'No se encontró {organismo}: {motivo}.': 'Não se encontrou {organismo}: {motivo}.',

  // Los países que sólo publican una cifra nacional.
  // El encabezado brasileño ya está en portugués: nombra el cuadro del
  // IBGE con el título que el IBGE le puso. Está en el catálogo igual, y
  // declarado en `IGUALES_A_PROPOSITO` del guardia, porque es una oración
  // de pantalla: el día que haya inglés hay que decidir qué dice ahí.
  'População indígena (Censo 2022, Brasil)': 'População indígena (Censo 2022, Brasil)',
  'Pueblos originarios en {pais} ({operativo})': 'Povos originários em {pais} ({operativo})',
  'En todo {pais} son {personas} personas, en respuesta a «{pregunta}».':
    'Em todo {pais} são {personas} pessoas, em resposta a «{pregunta}».',
  'En todo {pais} son {personas} personas, el {porcentaje}% de {base} {baseDice}, en respuesta a «{pregunta}».':
    'Em todo {pais} são {personas} pessoas, {porcentaje}% de {base} {baseDice}, em resposta a «{pregunta}».',
  'En todo {pais} son {personas} personas, el {porcentaje}% segun {organismo}, en respuesta a «{pregunta}».':
    'Em todo {pais} são {personas} pessoas, {porcentaje}% segundo {organismo}, em resposta a «{pregunta}».',
  '{organismo} no publica un total de personas y acá no se calcula uno.':
    '{organismo} não publica um total de pessoas e aqui não se calcula nenhum.',
  'En todo {pais}, el {porcentaje}% de las {base} {baseDice} contestó que sí a «{pregunta}».':
    'Em todo {pais}, {porcentaje}% das {base} {baseDice} respondeu que sim a «{pregunta}».',
  '*Este número es de todo el país y no del lugar del predio*: {porQue}.':
    '*Este número é do país todo e não do lugar da propriedade*: {porQue}.',
  'Fuente: {fuente} · {organismo} ({sigla}).': 'Fonte: {fuente} · {organismo} ({sigla}).',
  'Desglose que publica la fuente: {desglose}.': 'Abertura que a fonte publica: {desglose}.',

  // Saberes y análogos.
  'Saber territorial documentado en este predio':
    'Saber territorial documentado nesta propriedade',
  'Portan: {portadores}': 'Portam: {portadores}',
  'Cautela: {cautela}': 'Cautela: {cautela}',
  'Territorio según {fuente} ({licencia}).': 'Território segundo {fuente} ({licencia}).',
  'Aparece por caer dentro del territorio documentado, no por el país ni por la ecorregión.':
    'Aparece por cair dentro do território documentado, não pelo país nem pela ecorregião.',
  'Es una descripción publicada, no una recomendación de manejo.':
    'É uma descrição publicada, não uma recomendação de manejo.',
  'Análogos en el mundo · {titulo} ({clase})': 'Análogos no mundo · {titulo} ({clase})',
  '*Regiones similares:* {regiones}.': '*Regiões similares:* {regiones}.',
  'Contenido de divulgación derivado del clima y la ubicación. Orientativo — verificá los saberes locales con las comunidades de la zona.':
    'Conteúdo de divulgação derivado do clima e da localização. Orientativo — verifique os saberes locais com as comunidades da região.',
  'La ficha del territorio —el ecosistema, las prácticas, los saberes y los análogos— está en castellano: su traducción está en curso.':
    'A ficha do território —o ecossistema, as práticas, os saberes e os análogos— está em espanhol: sua tradução está em andamento.',

  // ─── 2d-34 · El informe · contexto vivo, topografía, captación y suelo ───
  'Contexto vivo (biodiversidad y entorno)': 'Contexto vivo (biodiversidade e entorno)',
  'Registros GBIF': 'Registros GBIF',
  'en {km} km': 'em {km} km',
  'registros': 'registros',
  'Flora': 'Flora',
  'Amenazadas': 'Ameaçadas',
  'registros IUCN': 'registros IUCN',
  'Ubicación: {ubicacion}.': 'Localização: {ubicacion}.',
  'Especie más observada': 'Espécie mais observada',
  'Registros': 'Registros',
  'Áreas protegidas cercanas: {areas}.': 'Áreas protegidas próximas: {areas}.',
  'Contexto actual: actividad industrial, agroindustria e infraestructura en {km} km, y qué se cultiva en {kmCultivo} km':
    'Contexto atual: atividade industrial, agroindústria e infraestrutura em {km} km, e o que se cultiva em {kmCultivo} km',
  'Actividad': 'Atividade',
  'Cuántos': 'Quantos',
  'Distancia y rumbo': 'Distância e rumo',
  'Distancia al borde del rasgo mapeado y rumbo hacia su centro; en ductos y líneas de alta tensión, al punto más cercano de la traza.':
    'Distância até a borda da feição mapeada e rumo até o seu centro; em dutos e linhas de alta tensão, até o ponto mais próximo do traçado.',
  'La infraestructura eléctrica y los ductos se buscan en un radio de {km} km y no en el del resto: no contaminan, restringen, y una restricción lejos no restringe.':
    'A infraestrutura elétrica e os dutos são buscados num raio de {km} km e não no do resto: não contaminam, restringem, e uma restrição longe não restringe.',
  'Los cultivos se buscan en un radio menor, de {km} km, y sólo figuran los campos que declaran qué se siembra en ellos, que son una minoría: es un radio de vecindad y no un modelo de deriva de agroquímicos.':
    'As lavouras são buscadas num raio menor, de {km} km, e só figuram as áreas que declaram o que se semeia nelas, que são uma minoria: é um raio de vizinhança e não um modelo de deriva de agrotóxicos.',
  'Se nombra la actividad y no a quien la realiza.':
    'Nomeia-se a atividade e não quem a realiza.',
  'Las cantidades son un piso: hay más de los que entran en una consulta.':
    'As quantidades são um piso: há mais do que cabe numa consulta.',
  'No hay actividad industrial, agroindustria ni infraestructura de paso mapeada en OpenStreetMap dentro del radio, ni campos que declaren qué se siembra en ellos.':
    'Não há atividade industrial, agroindústria nem infraestrutura de passagem mapeada no OpenStreetMap dentro do raio, nem áreas que declarem o que se semeia nelas.',
  'La cobertura del mapa es despareja y se releva a mano: que no figure no significa que no exista.':
    'A cobertura do mapa é desigual e é levantada à mão: não figurar não significa que não exista.',
  'GBIF (biodiversidad) + OpenStreetMap — datos abiertos de ciencia ciudadana, orientativos.':
    'GBIF (biodiversidade) + OpenStreetMap — dados abertos de ciência cidadã, orientativos.',

  // Las ocho clases de actividad del contexto del predio.
  'Minería': 'Mineração',
  'Petróleo y gas': 'Petróleo e gás',
  'Generación de energía': 'Geração de energia',
  'Residuos y efluentes': 'Resíduos e efluentes',
  'Industria': 'Indústria',
  'Agroindustria': 'Agroindústria',
  'Qué se cultiva alrededor': 'O que se cultiva em volta',
  'Ductos y líneas': 'Dutos e linhas',

  // Topografía.
  'Elev. mínima': 'Elev. mínima',
  'Elev. máxima': 'Elev. máxima',
  'máx − mín': 'máx − mín',
  'Pendiente general': 'Declividade geral',
  '{grados}° · de la punta más alta a la más baja':
    '{grados}° · da ponta mais alta à mais baixa',
  'Elev. media': 'Elev. média',
  'de las celdas del predio': 'das células da propriedade',
  'de los puntos muestreados': 'dos pontos amostrados',
  'Escurrimiento': 'Escoamento',
  'escurrimiento': 'escoamento',
  'fluye hacia el {rumbo}': 'flui para o {rumbo}',
  'Medido sobre {celdas} celdas del modelo de elevación que caen adentro del perímetro —el mismo relieve con el que se trazan las curvas de nivel—.':
    'Medido sobre {celdas} células do modelo de elevação que caem dentro do perímetro —o mesmo relevo com que se traçam as curvas de nível—.',
  '*Medido sobre una muestra* de {puntos} puntos —los mojones, el centro y una grilla interior—, y no sobre el relieve completo: un pico o una vaguada que caiga entre dos puntos no entra en estas cifras, y la pendiente general se calcula entre los dos extremos de esa muestra.':
    '*Medido sobre uma amostra* de {puntos} pontos —os marcos, o centro e uma grade interna—, e não sobre o relevo completo: um pico ou uma grota que caia entre dois pontos não entra nestes números, e a declividade geral é calculada entre os dois extremos dessa amostra.',
  'Mojón': 'Marco',
  'Elevación (m s.n.m.)': 'Elevação (m s.n.m.)',
  'Resolución {resolucion}.': 'Resolução {resolucion}.',
  'Datos de 2000 — orientativos. No apto para diseño de obras sin relevamiento GPS.':
    'Dados de 2000 — orientativos. Não serve para projeto de obras sem levantamento GPS.',

  // Captación de agua de lluvia.
  'Consumo total': 'Consumo total',
  'Categorías': 'Categorias',
  'tipos de uso registrados': 'tipos de uso registrados',
  'Consumo por categoría': 'Consumo por categoria',
  'Categoría': 'Categoria',
  'Anual (m³)': 'Anual (m³)',
  'Superficies de captación': 'Superfícies de captação',
  'Tipo': 'Tipo',
  'Coef.': 'Coef.',
  'Captación anual': 'Captação anual',
  'Consumo anual': 'Consumo anual',
  'estimado': 'estimado',
  'Balance anual': 'Balanço anual',
  '1 mes con déficit': '1 mês com déficit',
  'Tanque recomendado': 'Cisterna recomendada',
  'Lo que falta en el año': 'O que falta no ano',
  'no es un tanque': 'não é uma cisterna',
  'El año no cierra: entra menos agua de la que sale, así que la curva de masa con la que se dimensiona una cisterna nunca vuelve a llenarse y lo de arriba no es un tanque sino el faltante del año.':
    'O ano não fecha: entra menos água do que sai, então a curva de massa com que se dimensiona uma cisterna nunca volta a enchê-la e o de cima não é uma cisterna, é o que falta no ano.',
  'Con {captacion} m³ de captación anual, un depósito más grande que eso no se llena nunca.':
    'Com {captacion} m³ de captação anual, um reservatório maior que isso nunca enche.',
  'Para que cierre con el consumo declarado harían falta unos *{techo} m²* de superficie captante con los mismos coeficientes; si no, hay que bajar el consumo o traer agua de otra fuente.':
    'Para fechar com o consumo declarado seriam necessários cerca de *{techo} m²* de superfície de captação com os mesmos coeficientes; se não, é preciso baixar o consumo ou trazer água de outra fonte.',
  'Balance estacional': 'Balanço sazonal',
  'Temporada': 'Temporada',
  'Meses': 'Meses',
  'Captación (m³)': 'Captação (m³)',
  'Consumo (m³)': 'Consumo (m³)',
  'Balance (m³)': 'Balanço (m³)',

  // Análisis de suelo.
  'pH (0–5 cm)': 'pH (0–5 cm)',
  'C. orgánico': 'C. orgânico',
  'Textura': 'Textura',
  '{arcilla}% arc · {arena}% are': '{arcilla}% arg · {arena}% are',
  'estimada': 'estimada',
  'Propiedad': 'Propriedade',
  'Valor': 'Valor',
  'Detalle': 'Detalhe',
  'C. orgánico (SOC)': 'C. orgânico (SOC)',
  '% vol. 0–5 cm': '% vol. 0–5 cm',
  'Dens. aparente': 'Dens. aparente',
  'Agua útil 0–100 cm': 'Água disponível 0–100 cm',
  'Agua útil 0–200 cm': 'Água disponível 0–200 cm',
  'perfil total': 'perfil total',
  'Infiltr. {clase}': 'Infiltr. {clase}',
  'CN referencia': 'CN referência',
  'pastura buena': 'pastagem boa',
  'Agua útil': 'Água disponível',
  'Unidad geológica': 'Unidade geológica',
  'período no declarado': 'período não declarado',
  'Edad': 'Idade',
  's/d': 's/d',
  'millones de años': 'milhões de anos',
  'Detalle del mapa': 'Detalhe do mapa',
  'lado del polígono medio': 'lado do polígono médio',
  'Litologías declaradas: {litologias}.': 'Litologias declaradas: {litologias}.',
  'En este mapa el polígono promedio cubre {km2} km².':
    'Neste mapa o polígono médio cobre {km2} km².',
  '{nombre} · {cita} — vía {fuente}, {licencia}.':
    '{nombre} · {cita} — via {fuente}, {licencia}.',
  'Un suelo es el resultado de cinco factores: clima, organismos, relieve, material parental y tiempo (Jenny, 1941).':
    'Um solo é o resultado de cinco fatores: clima, organismos, relevo, material de origem e tempo (Jenny, 1941).',
  'De los cinco, este informe conoce bien uno —el clima del punto, medido mes por mes—, así que lo que sigue no explica: predice qué suelo haría este clima y lo compara con el medido.':
    'Dos cinco, este relatório conhece bem um —o clima do ponto, medido mês a mês—, então o que vem a seguir não explica: prevê que solo este clima faria e o compara com o medido.',
  'Donde no coinciden, manda el material parental, la edad de la superficie o la posición en la ladera, y eso se dice en vez de inventar una causa.':
    'Onde não coincidem, quem manda é o material de origem, a idade da superfície ou a posição na encosta, e isso se diz em vez de inventar uma causa.',
  'Balance P/ETP': 'Balanço P/ETP',
  'Media anual': 'Média anual',
  'Meteorización': 'Meteorização',
  'del clima del punto': 'do clima do ponto',
  '*Este clima haría:* {esperado} *El predio mide:* {medido}':
    '*Este clima faria:* {esperado} *A propriedade mede:* {medido}',
  'No coinciden, y ahí está lo interesante: {quienManda}':
    'Não coincidem, e aí está o interessante: {quienManda}',
  '*La arcilla bajó.*': '*A argila desceu.*',
  'La capa {capa} tiene {razon} veces la arcilla de la superficie: agua arrastrando arcilla hacia abajo durante mucho tiempo, que donde se deposita arma una capa más pesada y frena el agua y las raíces.':
    'A camada {capa} tem {razon} vezes a argila da superfície: água arrastando argila para baixo durante muito tempo, que onde se deposita forma uma camada mais pesada e freia a água e as raízes.',
  'Es una sospecha y no un diagnóstico — el criterio del horizonte argílico (USDA) pide 1,2× dentro de 30 cm verticales, sobre horizontes descriptos a campo, y acá se compara entre profundidades fijas y suavizadas.':
    'É uma suspeita e não um diagnóstico — o critério do horizonte argílico (USDA) pede 1,2× dentro de 30 cm verticais, sobre horizontes descritos em campo, e aqui se compara entre profundidades fixas e suavizadas.',
  'La banda es ancha a propósito: el factor Q10 está entre 1,5 y 2,5 según el sustrato y el sitio, y un solo número sería precisión falsa.':
    'A faixa é larga de propósito: o fator Q10 está entre 1,5 e 2,5 conforme o substrato e o sítio, e um número só seria precisão falsa.',
  'El {fraccion} % del carbono del primer metro está en los primeros 20 cm, sobre un stock de {stock} t/ha.':
    '{fraccion} % do carbono do primeiro metro está nos primeiros 20 cm, sobre um estoque de {stock} t/ha.',
  'La referencia son 2.700 perfiles y no este predio: Jobbágy y Jackson (2000) midieron cerca del 50 % en bosques, 42 % en pastizales y 33 % en matorrales.':
    'A referência são 2.700 perfis e não esta propriedade: Jobbágy e Jackson (2000) mediram cerca de 50 % em florestas, 42 % em campos e 33 % em matagais.',
  'La distribución dice quién puso el carbono, no qué especie había; un suelo arado durante décadas puede haber perdido la firma original.':
    'A distribuição diz quem pôs o carbono, não que espécie havia; um solo arado durante décadas pode ter perdido a assinatura original.',
  'Fuentes de esta sección: {citas}': 'Fontes desta seção: {citas}',
  'SoilGrids (ISRIC) · agua útil, Ksat y grupo hidrológico por pedotransferencia Saxton-Rawls (2006)':
    'SoilGrids (ISRIC) · água disponível, Ksat e grupo hidrológico por pedotransferência Saxton-Rawls (2006)',
  'No reemplaza un análisis de laboratorio.': 'Não substitui uma análise de laboratório.',

  // ─── 2d-34 · El informe · obra, anexos, portada y resumen ejecutivo ──────
  // Cobertura del suelo.
  'Dominante': 'Dominante',
  'cobertura vegetal': 'cobertura vegetal',
  'bosque/arbolado': 'floresta/arvoredo',
  'ralo/expuesto': 'ralo/exposto',
  'Clase de cobertura': 'Classe de cobertura',
  '% del predio': '% da propriedade',
  'ESA WorldCover 10 m ({anio}) vía Microsoft Planetary Computer — clasificación satelital, orientativo.':
    'ESA WorldCover 10 m ({anio}) via Microsoft Planetary Computer — classificação por satélite, orientativo.',

  // Red de agua por tubería.
  'dinámica residual': 'dinâmica residual',
  'punto más exigido': 'ponto mais exigido',
  'en la tubería': 'na tubulação',
  'Clase de caño': 'Classe do cano',
  'recomendada': 'recomendada',
  'Parámetro': 'Parâmetro',
  'Traza (camino)': 'Traçado (caminho)',
  'Caudal de diseño': 'Vazão de projeto',
  'Bombeo requerido': 'Bombeamento necessário',
  'Pérdida de carga por Hazen-Williams · cotas de {fuente}.':
    'Perda de carga por Hazen-Williams · cotas de {fuente}.',
  'Diseño preliminar.': 'Projeto preliminar.',

  // Represa / reservorio.
  'Represa / reservorio — balance anual': 'Barragem / reservatório — balanço anual',
  'aguanta el año': 'aguenta o ano',
  'con déficit': 'com déficit',
  'Capacidad': 'Capacidade',
  'Demanda': 'Demanda',
  'promedio por mes': 'média por mês',
  'Aporte anual estimado': 'Aporte anual estimado',
  'Volumen mínimo (mes crítico)': 'Volume mínimo (mês crítico)',
  'Demanda del mes de más calor ({mes})': 'Demanda do mês mais quente ({mes})',
  'Balance mensual SCS + evaporación (ETP) + infiltración − demanda, convergido a ciclo estable.':
    'Balanço mensal SCS + evaporação (ETP) + infiltração − demanda, convergido a ciclo estável.',
  'Clima NASA POWER — orientativo.': 'Clima NASA POWER — orientativo.',

  // Riego por sector.
  'Necesidad pico': 'Necessidade de pico',
  'neto · {mes}': 'líquida · {mes}',
  'Caudal continuo': 'Vazão contínua',
  'nodo de consumo (red)': 'nó de consumo (rede)',
  'Volumen anual': 'Volume anual',
  'bruto de riego': 'bruto de irrigação',
  'Turno de riego': 'Turno de rega',
  'lámina {mm} mm': 'lâmina {mm} mm',
  'Sistema de riego': 'Sistema de irrigação',
  'Superficie del sector': 'Área do setor',
  'Mes de mayor demanda': 'Mês de maior demanda',
  'Lámina neta por turno': 'Lâmina líquida por turno',
  'FAO-56 · ETc = ETo·Kc, precipitación efectiva y lámina según agua útil del suelo.':
    'FAO-56 · ETc = ETo·Kc, precipitação efetiva e lâmina conforme a água disponível do solo.',
  'El caudal continuo dimensiona el consumo en la red de agua — orientativo.':
    'A vazão contínua dimensiona o consumo na rede de água — orientativo.',

  // Zonificación.
  'Zona': 'Zona',
  'Área (ha)': 'Área (ha)',
  'Área (m²)': 'Área (m²)',
  'Resumen por categoría': 'Resumo por categoria',
  '% del total': '% do total',

  // Carbono.
  'Stock en suelo': 'Estoque no solo',
  'CO₂e (0–30 cm)': 'CO₂e (0–30 cm)',
  'Captura potencial': 'Captura potencial',
  'En 10 años': 'Em 10 anos',
  '*Prácticas consideradas:* {practicas}.': '*Práticas consideradas:* {practicas}.',
  'Estimación orientativa. Cada tasa viaja con su fuente y su rango publicado al pie del informe, y ninguna de esas fuentes es argentina. Para créditos de carbono se requiere muestreo y una metodología certificada.':
    'Estimativa orientativa. Cada taxa viaja com a sua fonte e o seu intervalo publicado no rodapé do relatório, e nenhuma dessas fontes é argentina. Para créditos de carbono é necessária amostragem e uma metodologia certificada.',
  'Más {pulso} t CO₂e por cada aplicación de enmienda, que no se repite sola: ya está contada una vez en el total de diez años.':
    'Mais {pulso} t CO₂e por cada aplicação de adubo orgânico, que não se repete sozinha: já está contada uma vez no total de dez anos.',
  'Con tres o más prácticas de manejo a la vez, este total es un techo y no una expectativa: la literatura muestra sinergia entre pares de prácticas, pero nadie publicó el apilado de todas.':
    'Com três ou mais práticas de manejo ao mesmo tempo, este total é um teto e não uma expectativa: a literatura mostra sinergia entre pares de práticas, mas ninguém publicou o empilhamento de todas.',
  'No suma carbono al perfil: {practicas}. Con muestreo profundo la siembra directa redistribuye el carbono —gana arriba y pierde abajo— en vez de agregarlo; vale por la erosión, la infiltración y la estructura, no por el carbono.':
    'Não soma carbono ao perfil: {practicas}. Com amostragem profunda o plantio direto redistribui o carbono —ganha em cima e perde embaixo— em vez de acrescentá-lo; vale pela erosão, pela infiltração e pela estrutura, não pelo carbono.',

  // La aprobación de etapas del comitente, sobre el informe compartido.
  'Aprobadas {hechas} de {total} etapas.':
    'Aprovadas {hechas} de {total} etapas.',
  'Aprobadas {hechas} de {total} obras de esta etapa.':
    'Aprovadas {hechas} de {total} obras desta etapa.',
  'Aprobar esta etapa': 'Aprovar esta etapa',
  'Aprobada por {nombre} el {fecha}': 'Aprovada por {nombre} em {fecha}',
  'Tu nombre, o el de tu empresa': 'Seu nome, ou o da sua empresa',
  'Confirmar la aprobación': 'Confirmar a aprovação',
  'No se pudo registrar la aprobación. Puede que el informe ya no esté compartido.':
    'Não foi possível registrar a aprovação. Pode ser que o relatório já não esteja compartilhado.',
  'Queda registrado el nombre que escribas y la fecha, sin verificar de quién es: cualquiera con este enlace puede aprobar. Sirve como constancia, no como firma.':
    'Fica registrado o nome que você escrever e a data, sem verificar de quem é: qualquer pessoa com este link pode aprovar. Serve como comprovante, não como assinatura.',

  // Presupuesto y retorno.
  'Concepto': 'Conceito',
  'Precio': 'Preço',
  'Subtotal': 'Subtotal',
  'sin precio': 'sem preço',
  'Inversión total': 'Investimento total',
  'Inversión parcial': 'Investimento parcial',
  'falta el precio de 1 renglón': 'falta o preço de 1 linha',
  'faltan los precios de {n} renglones': 'faltam os preços de {n} linhas',
  'obras': 'obras',
  'Margen anual': 'Margem anual',
  'ingreso − costo': 'receita − custo',
  'Recuperación': 'Recuperação',
  'repago de la inversión': 'retorno do investimento',
  'al menos {anios} años': 'pelo menos {anios} anos',
  'Los importes cargados en otra moneda se pasaron con un dólar de {pesos} pesos argentinos.':
    'Os valores informados em outra moeda foram convertidos com o dólar a {pesos} pesos argentinos.',
  'Precios orientativos; validar con proveedores de la zona.':
    'Preços orientativos; validar com fornecedores da região.',

  // Anexo A: cada renglón es «rótulo: fuente», unido por una plantilla sin
  // palabras propias.
  'Anexo — fuentes y metodología': 'Anexo — fontes e metodologia',
  '*{categoria}:* {nota}': '*{categoria}:* {nota}',
  'Imagen satelital': 'Imagem de satélite',
  'modelo de elevación Copernicus GLO-30 (~30 m) — © DLR/Airbus (COPERNICUS · UE · ESA).':
    'modelo de elevação Copernicus GLO-30 (~30 m) — © DLR/Airbus (COPERNICUS · UE · ESA).',
  'La app elige el mejor modelo disponible del lugar: servicios nacionales donde existen, Copernicus GLO-30 en el resto y SRTM de respaldo.':
    'O app escolhe o melhor modelo disponível do lugar: serviços nacionais onde existem, Copernicus GLO-30 no resto e SRTM de reserva.',
  'Extremos': 'Extremos',
  'SoilGrids (ISRIC); agua útil por pedotransferencia Saxton-Rawls (2006).':
    'SoilGrids (ISRIC); água disponível por pedotransferência Saxton-Rawls (2006).',
  'Geología': 'Geologia',
  'Biodiversidad': 'Biodiversidade',
  'GBIF; entorno OpenStreetMap.': 'GBIF; entorno OpenStreetMap.',
  'cada práctica con su fuente:':
    'cada prática com a sua fonte:',
  'Los valores son orientativos y no reemplazan un relevamiento topográfico, edafológico o climático profesional.':
    'Os valores são orientativos e não substituem um levantamento topográfico, pedológico ou climático profissional.',
  'Verificar en campo antes de ejecutar obras.': 'Verificar em campo antes de executar obras.',
  'Informe generado con la herramienta acequia.': 'Relatório gerado com a ferramenta acequia.',
  'Los datos son orientativos y no reemplazan un relevamiento topográfico o climático profesional.':
    'Os dados são orientativos e não substituem um levantamento topográfico ou climático profissional.',

  // Portada.
  'Plano del predio': 'Planta da propriedade',
  '1 mojón': '1 marco',
  '{mojones} mojones': '{mojones} marcos',
  'Elaborado por': 'Elaborado por',
  'Con tecnología de acequia · un desarrollo de Arte y Tierra.':
    'Com tecnologia de acequia · um desenvolvimento de Arte y Tierra.',
  'Análisis orientativo a partir de imágenes satelitales y modelos públicos.':
    'Análise orientativa a partir de imagens de satélite e modelos públicos.',

  // Resumen ejecutivo.
  'Síntesis': 'Síntese',
  'Resumen ejecutivo': 'Resumo executivo',
  'del predio': 'da propriedade',
  'índice {valor}': 'índice {valor}',
  'orientación s/d': 'orientação s/d',
  'grupo hidro. {grupo}': 'grupo hidro. {grupo}',
  'veg. {pct} %': 'veg. {pct} %',
  'Aspectos a considerar': 'Aspectos a considerar',

  // Los avisos de `lib/aspectosInforme.ts`. El motor declara las plantillas y
  // la pantalla las cierra: ver `lib/aviso.ts`. La clase de aridez viaja como
  // rótulo y abre la oración con su mayúscula.
  'Suelo expansivo: la obra de agua acá no va a nivel.':
    'Solo expansivo: a obra de água aqui não vai em nível.',
  'Puede ser suelo expansivo: la obra de agua acá no va a nivel.':
    'Pode ser solo expansivo: a obra de água aqui não vai em nível.',
  'El diseño publicado para este suelo es el camellón ancho con el surco a pendiente, entre {min} y {max} %, que termina en desagües de parcela y cauces empastados; el surco saca el exceso y evita el encharcamiento, y el lomo del camellón es el que conserva humedad.':
    'O desenho publicado para este solo é o camalhão largo com o sulco em declive, entre {min} e {max} %, que termina em drenos de parcela e canais engramados; o sulco tira o excesso e evita o encharcamento, e o lombo do camalhão é o que conserva umidade.',
  'Una zanja a nivel hace lo contrario.': 'Uma vala em nível faz o contrário.',
  'El detalle, en «Análisis de suelo».': 'O detalhe, em «Análise de solo».',
  'Clima {clase}: la reserva de agua sigue siendo lo primero, pero sobre este suelo se guarda en represa o tanque y no en obras a nivel.':
    'Clima {clase}: a reserva de água continua sendo a primeira coisa, mas sobre este solo se guarda em barragem ou reservatório e não em obras em nível.',
  'El patrón de líneas clave sirve igual, con la deriva en pendiente para mover el agua, no para retenerla.':
    'O padrão de linhas-chave serve do mesmo jeito, com o desvio em declive para mover a água, não para retê-la.',
  'Clima {clase}: priorizar captación, almacenamiento y retención de agua (represas, keyline, cobertura).':
    'Clima {clase}: priorizar captação, armazenamento e retenção de água (represas, keyline, cobertura).',
  'Riesgo de heladas ({meses}): elegir especies y fechas de siembra acordes.':
    'Risco de geadas ({meses}): escolher espécies e datas de semeadura compatíveis.',
  'Pendiente general pronunciada ({pct} %): riesgo de erosión; considerar terrazas, keyline o cobertura permanente.':
    'Declividade geral acentuada ({pct} %): risco de erosão; considerar terraços, keyline ou cobertura permanente.',
  'Pendiente general pronunciada ({pct} %): riesgo de erosión; el trazado va con pendiente —el surco publicado corre entre {min} y {max} %— y la cobertura permanente es lo que más rinde.':
    'Declividade geral acentuada ({pct} %): risco de erosão; o traçado vai em declive —o sulco publicado corre entre {min} e {max} %— e a cobertura permanente é o que mais rende.',
  'Pendiente general moderada ({pct} %): manejar el escurrimiento con trazados a nivel.':
    'Declividade geral moderada ({pct} %): manejar o escoamento com traçados em nível.',
  'Pendiente general moderada ({pct} %): manejar el escurrimiento con trazados a pendiente suave, del orden de {min} a {max} %, y no a nivel.':
    'Declividade geral moderada ({pct} %): manejar o escoamento com traçados em declive suave, da ordem de {min} a {max} %, e não em nível.',
  'Baja capacidad de agua útil ({mm} mm): suelos de poca retención; aportar materia orgánica.':
    'Baixa capacidade de água disponível ({mm} mm): solos de pouca retenção; aportar matéria orgânica.',
  'Grupo hidrológico {grupo}: baja infiltración y mayor escurrimiento; dimensionar drenajes y reservorios en consecuencia.':
    'Grupo hidrológico {grupo}: baixa infiltração e maior escoamento; dimensionar drenagens e reservatórios de acordo.',
  'Grupo hidrológico {grupo}: la tabla le pone baja infiltración todo el año, y este suelo infiltra mucho más recién agrietado y mucho menos sellado.':
    'Grupo hidrológico {grupo}: a tabela lhe atribui baixa infiltração todo o ano, e este solo infiltra muito mais recém-rachado e muito menos selado.',
  'El escurrimiento anual que sale de ahí queda del lado optimista; dimensionar el reservorio con ese margen.':
    'O escoamento anual que sai daí fica do lado otimista; dimensionar o reservatório com essa margem.',
  'Racha seca histórica de {dias} días: prever reserva de agua para el período crítico.':
    'Estiagem histórica de {dias} dias: prever reserva de água para o período crítico.',
  'Suelo descubierto en {pct} % del predio: oportunidad de aumentar la cobertura vegetal.':
    'Solo descoberto em {pct} % da propriedade: oportunidade de aumentar a cobertura vegetal.',

  // Las tres formas cortas de nombrar la meteorización, para el recuadro del
  // informe, cuyo rótulo ya dice «Meteorización». Ver `lib/sueloPorQue.ts`.
  'débil': 'fraca',
  'moderada': 'moderada',
  'intensa': 'intensa',

  // El vacío del borrador del informe.
  'No hay datos de informe disponibles.': 'Não há dados de relatório disponíveis.',
  'Abrí este informe desde acequia.': 'Abra este relatório a partir de acequia.',
  // ─── La guía de uso (2d-35) ──────────────────────────────────────────────
  //
  // El manual entero: la cáscara que escribe `app/guia/page.tsx` y, abajo,
  // las doce tablas de contenido de `lib/guia.ts`. Es la primera página
  // **estática** que se traduce, y la única que alguien puede leer antes de
  // tener cuenta.
  //
  // Los nombres de plan —`Semilla`, `Personal`, `Profesional`, `Estudio`— van
  // verbatim adentro de las oraciones que los nombran: son el catálogo de
  // `packages/config/src/acequia.ts` y una sola fuente.
  // El título de la pestaña y la descripción del enlace compartido.
  'Guía de uso': 'Guia de uso',
  'Cómo se lee un predio con acequia: para quién es, en qué orden trabajar, qué hace cada herramienta, de dónde sale cada dato y qué no hace la app.':
    'Como se lê uma propriedade com acequia: para quem é, em que ordem trabalhar, o que cada ferramenta faz, de onde sai cada dado e o que o app não faz.',
  'Manual de uso': 'Manual de uso',
  'Cómo leer un predio.': 'Como ler uma propriedade.',
  'acequia no es una lista de botones sueltos: es una cadena.':
    'acequia não é uma lista de botões soltos: é uma corrente.',
  'Los mojones dibujan el predio, el *clima* y el *relieve* son las dos raíces, y de ellas se desprende casi todo lo demás.':
    'Os marcos desenham a propriedade, o *clima* e o *relevo* são as duas raízes, e delas decorre quase todo o resto.',
  'Si entendés esas dos raíces, entendés la app entera.':
    'Se você entende essas duas raízes, entende o app inteiro.',
  'Antes de empezar, escribí tu pregunta.':
    'Antes de começar, escreva a sua pergunta.',
  'Por dónde captar agua, dónde ubicar la casa, cuántos animales entran, qué sector observar de cerca. Una lectura territorial sin pregunta devuelve muchos números y ninguna decisión.':
    'Por onde captar água, onde situar a casa, quantos animais cabem, que setor observar de perto. Uma leitura territorial sem pergunta devolve muitos números e nenhuma decisão.',
  'Primeros pasos': 'Primeiros passos',
  'Secciones de la guía': 'Seções do guia',
  // Los diez atajos de la barra de secciones, que son títulos cortos de lo
  // que viene más abajo y no repiten el título largo de cada sección.
  'Para quién es': 'Para quem é',
  'Las herramientas': 'As ferramentas',
  'Cómo se lee un número': 'Como se lê um número',
  'Lo que no hace': 'O que não faz',
  'El informe': 'O relatório',
  'Los planes': 'Os planos',
  'De dónde sale el relieve': 'De onde sai o relevo',
  'Si algo no aparece': 'Se algo não aparece',
  'Glosario': 'Glossário',
  // 01 · Para quién es
  'Para quién es esto': 'Para quem é isto',
  'La misma lectura sirve a gente que llega con preguntas muy distintas. Estos son los recorridos más frecuentes, cada uno con lo que conviene mirar primero y con lo que esa persona en particular va a esperar y acequia no hace.':
    'A mesma leitura serve a pessoas que chegam com perguntas muito diferentes. Estes são os percursos mais frequentes, cada um com o que convém olhar primeiro e com o que essa pessoa em particular vai esperar e acequia não faz.',
  'Recorrido': 'Percurso',
  'Ojo': 'Atenção',
  // 02 · El orden de trabajo. «Riel» es «barra lateral», como en el
  // onboarding del mapa.
  'El orden de trabajo': 'A ordem de trabalho',
  'El riel de herramientas de /mapa está ordenado según la Escala de Permanencia de P. A. Yeomans: de lo que no se puede cambiar a lo que cambia todos los años. No hace falta hacer todo, pero sí en este orden — cada peldaño deja habilitado el siguiente.':
    'A barra lateral de ferramentas de /mapa está ordenada segundo a Escala de Permanência de P. A. Yeomans: do que não se pode mudar ao que muda todos os anos. Não é preciso fazer tudo, mas sim nesta ordem — cada degrau deixa o seguinte habilitado.',
  'Por qué acá': 'Por que aqui',
  'La lección práctica.': 'A lição prática.',
  'Si abrís un panel de diseño y aparece vacío o te manda a calcular otra cosa, casi siempre falta una de las dos raíces.':
    'Se você abre um painel de desenho e ele aparece vazio ou manda calcular outra coisa, quase sempre falta uma das duas raízes.',
  'Corré *Clima* y *Topografía* y el resto se enciende solo.':
    'Rode *Clima* e *Topografia* e o resto se acende sozinho.',
  // 03 · Las herramientas
  'Las herramientas, una por una': 'As ferramentas, uma por uma',
  'Qué hace cada una, qué necesita tener calculado antes y qué deja disponible para las demás. Están agrupadas igual que en el riel del mapa.':
    'O que cada uma faz, o que precisa ter calculado antes e o que deixa disponível para as demais. Estão agrupadas igual à barra lateral do mapa.',
  'Necesita': 'Precisa',
  'Produce': 'Produz',
  'nada — es el punto de partida': 'nada — é o ponto de partida',
  // 04 · Cómo se lee un número
  'Cómo se lee un número de acequia': 'Como se lê um número de acequia',
  'Esta app no falla estrellándose: fallaría imprimiendo un número plausible y equivocado, que alguien usaría para excavar. Por eso cada resultado viene con la información necesaria para saber cuánto pesa. Estas seis reglas valen para todos los paneles.':
    'Este app não falha quebrando: falharia imprimindo um número plausível e errado, que alguém usaria para escavar. Por isso cada resultado vem com a informação necessária para saber quanto pesa. Estas seis regras valem para todos os painéis.',
  // 05 · Lo que no hace
  'Lo que acequia no hace': 'O que acequia não faz',
  'Dicho en una lista y no escondido en la letra chica, porque es lo que evita que alguien tome una decisión cara con la herramienta equivocada.':
    'Dito em uma lista e não escondido nas letras miúdas, porque é o que evita que alguém tome uma decisão cara com a ferramenta errada.',
  // 06 · El informe, con las seis secciones que imprime.
  'El informe: donde todo se junta': 'O relatório: onde tudo se junta',
  'El producto final. Cada análisis que corriste aporta su sección; lo que no corriste, simplemente no aparece. Por eso conviene recorrer las dos raíces antes de generarlo.':
    'O produto final. Cada análise que você rodou contribui com a sua seção; o que não rodou, simplesmente não aparece. Por isso convém percorrer as duas raízes antes de gerá-lo.',
  'Portada': 'Capa',
  'Nombre del predio, ubicación, superficie, perímetro, clima Köppen y el plano. Con tu logo y tus datos si tu plan lo incluye.':
    'Nome da propriedade, localização, superfície, perímetro, clima Köppen e a prancha. Com o seu logo e os seus dados, se o seu plano incluir.',
  'Los indicadores clave y los aspectos a considerar, según los umbrales de cada análisis.':
    'Os indicadores-chave e os aspectos a considerar, segundo os limiares de cada análise.',
  'Una sección por análisis': 'Uma seção por análise',
  'Clima, suelo, agua, relieve, contexto… en orden, cada uno con la fuente del dato registrada.':
    'Clima, solo, água, relevo, contexto… em ordem, cada um com a fonte do dado registrada.',
  'Economía y carbono': 'Economia e carbono',
  'El presupuesto con su retorno, y el carbono con su equivalencia.':
    'O orçamento com o seu retorno, e o carbono com a sua equivalência.',
  'Anexo': 'Anexo',
  'Fuentes, métodos, licencias y notas. Acá queda registrado, por ejemplo, si calibraste la lluvia con una estación propia.':
    'Fontes, métodos, licenças e notas. Aqui fica registrado, por exemplo, se você calibrou a chuva com uma estação própria.',
  'Exportaciones': 'Exportações',
  'Además del informe: imagen del plano, DXF para CAD, GeoJSON, KML y GPX.':
    'Além do relatório: imagem da prancha, DXF para CAD, GeoJSON, KML e GPX.',
  'Regla de oro': 'Regra de ouro',
  'El informe refleja exactamente lo que calculaste. Y en el informe nada queda plegado: todas las cautelas se imprimen enteras, porque el papel se lee sin hacer clic.':
    'O relatório reflete exatamente o que você calculou. E no relatório nada fica dobrado: todas as cautelas se imprimem inteiras, porque o papel se lê sem clicar.',
  // 07 · Las capturas
  'Así se ve': 'Assim fica',
  'Capturas sobre un predio de prueba. Hacé clic para verlas en grande.':
    'Capturas sobre uma propriedade de teste. Clique para vê-las em tamanho grande.',
  // 08 · Los planes. El nombre de cada plan no se traduce y entra como dato
  // en `{plan}`; los tres que la bajada nombra en prosa van verbatim.
  'El plan {plan} empieza con {dias} días de acceso completo; si cancelás antes del primer cobro, la cuenta sigue en Semilla. Profesional y Estudio se cobran desde el primer día, y se puede pasar a ellos durante la prueba o después. Esta tabla se arma leyendo el mismo catálogo que aplica los permisos, así que no puede decir un precio que no sea el que se cobra.':
    'O plano {plan} começa com {dias} dias de acesso completo; se você cancelar antes da primeira cobrança, a conta segue em Semilla. Profesional e Estudio são cobrados desde o primeiro dia, e é possível passar a eles durante o teste ou depois. Esta tabela se monta lendo o mesmo catálogo que aplica as permissões, então não pode dizer um preço que não seja o que se cobra.',
  'gratis': 'grátis',
  'US$ {mes}/mes · US$ {anual}/año': 'US$ {mes}/mês · US$ {anual}/ano',
  '1 proyecto activo': '1 projeto ativo',
  '{n} proyectos activos': '{n} projetos ativos',
  '{n} cuentas': '{n} contas',
  'el relieve, hasta {ha} ha': 'o relevo, até {ha} ha',
  'Incluye': 'Inclui',
  'Suma al plan anterior': 'Soma ao plano anterior',
  '{proyectos} proyectos activos en vez de {antes}':
    '{proyectos} projetos ativos em vez de {antes}',
  '{cuentas} cuentas en vez de {antes}': '{cuentas} contas em vez de {antes}',
  'El alta de este plan pasa por una persona: escribinos y lo damos de alta.':
    'A ativação deste plano passa por uma pessoa: escreva para nós e nós ativamos.',
  // 09 · De dónde sale el relieve. El nombre de cada fuente y su línea de
  // atribución no entran: por el §4.2 se reproducen como se publicaron.
  'Todo lo topográfico —curvas, escorrentías, cuencas, aptitud, keyline, master plan— sale de un modelo de elevación. Por defecto se usa el global; donde hay un servicio nacional de mayor resolución con licencia clara, la app lo elige sola. La fuente activa se muestra en el mapa y en el informe.':
    'Tudo o que é topográfico —curvas, escoamentos, bacias, aptidão, keyline, master plan— sai de um modelo de elevação. Por padrão se usa o global; onde há um serviço nacional de maior resolução com licença clara, o app o escolhe sozinho. A fonte ativa aparece no mapa e no relatório.',
  'el paso del archivo que subas': 'o passo do arquivo que você subir',
  '~{fino} a {grueso} m de paso': '~{fino} a {grueso} m de passo',
  '~{paso} m de paso': '~{paso} m de passo',
  'El paso que figura arriba es el conservador: el que se puede prometer en cualquier punto de la cobertura, no el del folleto. Donde aparecen dos números es porque esa fuente publica las dos resoluciones del mismo lugar y la app pide la fina cuando el predio es lo bastante chico como para que la grilla la resuelva; cuál se usó lo dice el panel de topografía.':
    'O passo que figura acima é o conservador: o que se pode prometer em qualquer ponto da cobertura, não o do folheto. Onde aparecem dois números é porque essa fonte publica as duas resoluções do mesmo lugar e o app pede a fina quando a propriedade é pequena o suficiente para que a grade a resolva; qual foi usada é o painel de topografia que diz.',
  'Y el paso *efectivo* de tu predio puede ser mayor, porque también depende de cuántos nodos se muestrean sobre esa superficie.':
    'E o passo *efetivo* da sua propriedade pode ser maior, porque também depende de quantos nós são amostrados sobre essa superfície.',
  'Ese es el número que decide hasta qué intervalo de curvas tiene sentido dibujar.':
    'Esse é o número que decide até que intervalo de curvas faz sentido desenhar.',
  '¿Tu país no está en la lista?': 'Seu país não está na lista?',
  'Bajá el modelo oficial y subilo con *Importar GeoTIFF* desde la barra de dibujo: tu propio modelo tiene prioridad sobre todos los demás.':
    'Baixe o modelo oficial e suba-o com *Importar GeoTIFF* na barra de desenho: o seu próprio modelo tem prioridade sobre todos os demais.',
  // 10 · Si algo no aparece
  'Casi todas las veces que la app parece rota, en realidad está avisando el límite del dato. Estos son los casos frecuentes.':
    'Quase todas as vezes que o app parece quebrado, na verdade ele está avisando o limite do dado. Estes são os casos frequentes.',
  'Qué hacer': 'O que fazer',
  // 11 · El glosario, y el pie de la página.
  'Las palabras que la app usa sin explicar cada vez. Están acá porque la misma pantalla la lee alguien que diseña en permacultura y alguien que dimensiona una cañería, y no comparten vocabulario.':
    'As palavras que o app usa sem explicar a cada vez. Estão aqui porque a mesma tela é lida por quem projeta em permacultura e por quem dimensiona uma tubulação, e os dois não compartilham vocabulário.',
  'Aplicarlo en el mapa': 'Aplicar no mapa',
  'Preguntar por una fuente': 'Perguntar por uma fonte',
  'Dentro del mapa, Ctrl+K abre el buscador de herramientas y atajos.':
    'Dentro do mapa, Ctrl+K abre o buscador de ferramentas e atalhos.',
  // ── `lib/guia.ts` · 01 · los diez perfiles de lector ─────────────────────
  //
  // Cada uno tiene título, con qué pregunta llega, el recorrido que le
  // conviene y lo que va a esperar y acequia no hace. Los nombres de
  // herramienta que los recorridos encadenan son los rótulos del riel, así
  // que se escriben como los dice el catálogo de arriba —«Marcos», «Solo»,
  // «Bacia»— o el mismo nombre diría dos cosas distintas en la misma app.
  'Tenés un campo y no sabés bien qué tenés':
    'Você tem um campo e não sabe bem o que tem',
  'Lo compraste, lo heredaste o lo venís usando hace años, pero nunca lo miraste entero: dónde junta agua, qué suelo hay, por qué el pasto crece distinto de un lado y del otro.':
    'Você comprou, herdou ou vem usando há anos, mas nunca o olhou inteiro: onde junta água, que solo há, por que o pasto cresce diferente de um lado e do outro.',
  'Mojones → Clima → Contexto → Topografía → Suelo. Con eso, en una tarde, tenés una lectura del lugar. Después Análisis y Aptitud te dicen dónde conviene cada cosa.':
    'Marcos → Clima → Contexto → Topografia → Solo. Com isso, em uma tarde, você tem uma leitura do lugar. Depois Análise e Aptidão dizem onde convém cada coisa.',
  'Los mojones los cargás vos y la app los toma como ciertos. Esto no define tus límites ni reemplaza un plano de mensura.':
    'Os marcos são você que carrega e o app os toma como certos. Isto não define os seus limites nem substitui um levantamento topográfico registrado.',
  'Estás por comprar y querés saber antes de firmar':
    'Você está por comprar e quer saber antes de assinar',
  '¿Tiene agua? ¿La pendiente deja construir? ¿Qué hay alrededor que no se ve desde el camino: una línea de alta tensión, un feedlot, un ducto?':
    'Tem água? A declividade deixa construir? O que há em volta que não se vê da estrada: uma linha de alta tensão, um confinamento, um duto?',
  'Clima → Cuenca → Topografía → Aptitud → Entorno. Casi todo se puede mirar antes de pisar el campo, y sirve para descartar rápido.':
    'Clima → Bacia → Topografia → Aptidão → Entorno. Quase tudo se pode olhar antes de pisar no campo, e serve para descartar rápido.',
  'Es una preselección, no una tasación ni un informe de dominio. Y en el entorno, un vacío significa «no está mapeado», no «no hay».':
    'É uma pré-seleção, não uma avaliação de valor nem uma certidão de matrícula. E no entorno, um vazio significa «não está mapeado», não «não há».',
  'Trabajás el campo': 'Você trabalha o campo',
  'Querés más pasto, mejor distribución del agua y menos pérdidas. La pregunta no es qué hay: es cuánto aguanta y cómo se ordena.':
    'Você quer mais pasto, melhor distribuição da água e menos perdas. A pergunta não é o que há: é quanto aguenta e como se organiza.',
  'Clima → Calendario → Producción (ganadería) → Pastoreo → Represas y aguadas → Red de servicios.':
    'Clima → Calendário → Produção (pecuária) → Pastoreio → Barragens e aguadas → Rede de serviços.',
  'La receptividad se estima desde la lluvia y la superficie, no desde tu potrero. Es un punto de partida para ajustar con lo que ves, no un número para comprar hacienda.':
    'A capacidade de suporte se estima a partir da chuva e da superfície, não do seu piquete. É um ponto de partida para ajustar com o que você vê, não um número para comprar gado.',
  'Diseñás sistemas regenerativos': 'Você projeta sistemas regenerativos',
  'Ya tenés el método; lo que falta es el sitio en números: dónde está el keypoint, cuánto cae, cuánto escurre, qué zona aguanta qué.':
    'Você já tem o método; o que falta é o sítio em números: onde está o keypoint, quanto cai, quanto escoa, que zona aguenta o quê.',
  'El riel de /mapa está ordenado según la Escala de Permanencia de Yeomans: bajás peldaño por peldaño y el diseño sale en orden. Master Plan, Zonas, Sectores, Keyline y Swales cierran el trabajo.':
    'A barra lateral de /mapa está ordenada segundo a Escala de Permanência de Yeomans: você desce degrau por degrau e o projeto sai em ordem. Master Plan, Zonas, Setores, Keyline e Swales fecham o trabalho.',
  'El Master Plan propone, no decide: ubica según zonas, aptitud y afinidades entre usos. El criterio de sitio —lo que sólo se sabe caminando— lo ponés vos.':
    'O Master Plan propõe, não decide: situa segundo zonas, aptidão e afinidades entre usos. O critério de sítio —o que só se sabe caminhando— é você que põe.',
  'Sos arquitecta o arquitecto': 'Você é arquiteta ou arquiteto',
  'Implantación: dónde va la casa, con qué orientación, por dónde entra, cómo llega el agua y qué se ve desde ahí.':
    'Implantação: onde vai a casa, com que orientação, por onde se entra, como chega a água e o que se vê de lá.',
  'Topografía → Solar → Sombras → Visibilidad → Aptitud → Caminos → Red de servicios. El informe sale con tu logo y tus datos.':
    'Topografia → Solar → Sombras → Visibilidade → Aptidão → Caminhos → Rede de serviços. O relatório sai com o seu logo e os seus dados.',
  'Las cotas vienen de un modelo de elevación, no de un relevamiento. Para proyecto ejecutivo necesitás medición propia — y si la tenés, la importás como GeoTIFF y la app la usa con prioridad sobre todo lo demás.':
    'As cotas vêm de um modelo de elevação, não de um levantamento. Para projeto executivo você precisa de medição própria — e se tiver, importa como GeoTIFF e o app a usa com prioridade sobre todo o resto.',
  'Sos ingeniera o ingeniero agrónomo':
    'Você é engenheira ou engenheiro agrônomo',
  'Balance hídrico, lámina y turno de riego, receptividad, carbono del suelo. Números para dimensionar, con el método a la vista.':
    'Balanço hídrico, lâmina e turno de irrigação, capacidade de suporte, carbono do solo. Números para dimensionar, com o método à vista.',
  'Clima → Suelo → Riego → Producción → Carbono → Cuenca. Cada panel dice con qué método calculó y en qué rango vale.':
    'Clima → Solo → Irrigação → Produção → Carbono → Bacia. Cada painel diz com que método calculou e em que faixa vale.',
  'El suelo es una estimación satelital de {paso}: sirve para dimensionar, no reemplaza el análisis de laboratorio. Cuando tengas el tuyo, el panel te dice si coincide con lo que el clima predice — y cuando no coincide, a quién culpar.':
    'O solo é uma estimativa de satélite de {paso}: serve para dimensionar, não substitui a análise de laboratório. Quando você tiver a sua, o painel diz se coincide com o que o clima prevê — e quando não coincide, de quem suspeitar.',
  'Desarrollás o loteás': 'Você incorpora ou loteia',
  'Cuánto del predio es aprovechable, por dónde van los caminos y los servicios, qué cuesta la infraestructura y en cuánto se recupera.':
    'Quanto da propriedade é aproveitável, por onde vão os caminhos e os serviços, quanto custa a infraestrutura e em quanto tempo se recupera.',
  'Topografía → Aptitud → Cuenca → Caminos → Red de servicios → Economía. La capa de riesgo de erosión marca temprano lo que después cuesta caro.':
    'Topografia → Aptidão → Bacia → Caminhos → Rede de serviços → Economia. A camada de risco de erosão marca cedo o que depois custa caro.',
  'Aptitud no es factibilidad. No conoce el código de ordenamiento de tu municipio, ni retiros, ni servidumbres, ni el estudio de impacto ambiental que te van a pedir.':
    'Aptidão não é viabilidade. Não conhece o plano diretor do seu município, nem recuos, nem servidões, nem o estudo de impacto ambiental que vão pedir.',
  'Sos topógrafo o agrimensora': 'Você é topógrafo ou agrimensora',
  'Ya tenés el relevamiento. Lo que buscás es qué hacer con él: análisis, planos y entregables sobre tu propia medición.':
    'Você já tem o levantamento. O que busca é o que fazer com ele: análises, pranchas e entregáveis sobre a sua própria medição.',
  'Mojones por coordenadas (decimal, GMS o UTM), rumbos y replanteo, importación de KML/KMZ/CSV, importación de tu DEM en GeoTIFF, y exportación a DXF, GeoJSON, KML y GPX.':
    'Marcos por coordenadas (decimal, GMS ou UTM), azimutes e locação, importação de KML/KMZ/CSV, importação do seu DEM em GeoTIFF, e exportação para DXF, GeoJSON, KML e GPX.',
  'acequia no hace mensura. No determina límites, no tiene validez catastral y toma como ciertas las coordenadas que le cargás. El valor está del otro lado: el análisis que se apoya sobre tu medición.':
    'acequia não faz levantamento topográfico oficial. Não determina limites, não tem validade cadastral e toma como certas as coordenadas que você carrega. O valor está do outro lado: a análise que se apoia na sua medição.',
  'Trabajás con comunidades, cooperativas u organizaciones':
    'Você trabalha com comunidades, cooperativas ou organizações',
  'Necesitás una lectura del territorio que además diga de quién es el conocimiento que aparece y de dónde salió cada dato.':
    'Você precisa de uma leitura do território que além disso diga de quem é o conhecimento que aparece e de onde saiu cada dado.',
  'Contexto reúne la ecorregión, las prácticas fechadas del territorio, los saberes con licencia clara y, donde el censo del país lo publica, la presencia de pueblos originarios con su denominador explícito.':
    'Contexto reúne a ecorregião, as práticas datadas do território, os saberes com licença clara e, onde o censo do país publica, a presença de povos originários com o seu denominador explícito.',
  'Hay ecorregiones donde la sección de saberes aparece vacía, y es una decisión: preferimos decir que no encontramos algo con atribución clara antes que llenar el hueco con algo que no podemos citar.':
    'Há ecorregiões onde a seção de saberes aparece vazia, e é uma decisão: preferimos dizer que não encontramos algo com atribuição clara a preencher o vazio com algo que não podemos citar.',
  'Enseñás o estudiás': 'Você ensina ou estuda',
  'Querés mostrar cómo se lee un sitio, con el dato y el método a la vista en vez de un resultado que aparece solo.':
    'Você quer mostrar como se lê um sítio, com o dado e o método à vista em vez de um resultado que aparece sozinho.',
  'Cualquier recorrido sirve, porque en cada panel se ve el número, su fuente, su escala y su límite. El informe imprime el método y las cautelas completas.':
    'Qualquer percurso serve, porque em cada painel se vê o número, a sua fonte, a sua escala e o seu limite. O relatório imprime o método e as cautelas completas.',
  'Las licencias de los datos son abiertas pero no son todas iguales. Si vas a publicar, respetá la atribución que la app declara en el anexo del informe.':
    'As licenças dos dados são abertas, mas não são todas iguais. Se você for publicar, respeite a atribuição que o app declara no anexo do relatório.',
  // ── `lib/guia.ts` · 02 · los siete peldaños de la Escala ─────────────────
  //
  // Los títulos ya están arriba: son los mismos rótulos que el riel. Acá van
  // el qué se decide en cada uno y el por qué va ahí y no antes.
  'Dónde está y hasta dónde llega. Los mojones cierran el polígono y de ahí salen superficie, perímetro y centroide.':
    'Onde está e até onde vai. Os marcos fecham o polígono e daí saem superfície, perímetro e centroide.',
  'Sin polígono no hay nada que analizar: todas las consultas de datos se hacen sobre este contorno.':
    'Sem polígono não há nada a analisar: todas as consultas de dados são feitas sobre este contorno.',
  'Cuánto llueve, cuánto pide la atmósfera, cuándo hiela, qué ecosistema es éste y qué hay alrededor.':
    'Quanto chove, quanto pede a atmosfera, quando geia, que ecossistema é este e o que há em volta.',
  'El clima es lo único que no se puede cambiar. Define qué vegetación es posible, y la vegetación termina de definir el suelo.':
    'O clima é a única coisa que não se pode mudar. Define que vegetação é possível, e a vegetação acaba de definir o solo.',
  'La forma del terreno —pendientes, curvas, por dónde corre el agua— y lo que hay abajo: el perfil del suelo y la roca madre.':
    'A forma do terreno —declividades, curvas, por onde corre a água— e o que há embaixo: o perfil do solo e a rocha de base.',
  'La forma casi no se cambia, y cuando se cambia cuesta movimiento de suelo. Todo lo que viene después se apoya acá.':
    'A forma quase não se muda, e quando se muda custa movimento de terra. Tudo o que vem depois se apoia aqui.',
  'De dónde viene, adónde va y dónde se guarda: cuenca de aporte, represas, aguadas, keyline, swales, red y riego.':
    'De onde vem, para onde vai e onde se guarda: bacia de contribuição, barragens, aguadas, keyline, swales, rede e irrigação.',
  'El agua es el tercer peldaño porque depende del relieve y del clima, y porque define los caminos: en un diseño bien hecho, el camino y la línea de agua son casi la misma traza.':
    'A água é o terceiro degrau porque depende do relevo e do clima, e porque define os caminhos: em um projeto bem feito, o caminho e a linha de água são quase o mesmo traçado.',
  'Dónde va cada cosa. Zonas de permacultura, sectores de energía que entran al predio, y los elementos construidos ubicados a escala.':
    'Onde vai cada coisa. Zonas de permacultura, setores de energia que entram na propriedade, e os elementos construídos situados em escala.',
  'Recién acá tiene sentido ubicar: una casa mal puesta se puede mover en el plano, pero no se puede mover el valle al que mira.':
    'Só aqui faz sentido situar: uma casa mal posta se pode mover na prancha, mas não se pode mover o vale para o qual ela olha.',
  'Lo que el predio produce y cómo se maneja: pastoreo rotativo, cultivos, silvopastura, cortinas, cortafuegos, carbono.':
    'O que a propriedade produz e como se maneja: pastoreio rotativo, cultivos, sistema silvipastoril, quebra-ventos, aceiros, carbono.',
  'Es lo más fácil de cambiar y lo que más cambia. Va último a propósito: decidir el cultivo antes que el agua es el orden inverso al que funciona.':
    'É o mais fácil de mudar e o que mais muda. Vai por último de propósito: decidir o cultivo antes da água é a ordem inversa da que funciona.',
  'Entrega': 'Entrega',
  'El informe, el presupuesto con retorno, las exportaciones y el proyecto guardado en la nube.':
    'O relatório, o orçamento com retorno, as exportações e o projeto salvo na nuvem.',
  'El informe refleja exactamente lo que calculaste: lo que no corriste, no aparece.':
    'O relatório reflete exatamente o que você calculou: o que não rodou, não aparece.',
  // ── `lib/guia.ts` · 03 · las treinta y cinco herramientas ────────────────
  //
  // Para cada una: qué hace, qué necesita calculado antes y qué deja
  // disponible. Los nombres de clase de cobertura que la prosa nombra en
  // minúscula —mata, campo, cultivo— son los de `CLASES_WC` y no palabras
  // sueltas; el vocabulario de plomería y de pastoreo es el que ya fijaron
  // la 2d-32 y la 2d-25.
  //
  // Lo que `necesita` cada herramienta es el nombre de otra en minúscula, y
  // la minúscula es otra clave: «Marcos» es el rótulo del riel y «marcos» es
  // esto.
  'mojones': 'marcos',
  'caminos': 'caminhos',
  'topografía': 'topografia',
  'Los vértices del terreno. Los cargás por coordenadas (decimal, grados-minutos-segundos o UTM), haciendo clic en el mapa, o importando un KML, KMZ o CSV. También calcula rumbos y distancias para replanteo.':
    'Os vértices do terreno. Você os carrega por coordenadas (decimal, graus-minutos-segundos ou UTM), clicando no mapa, ou importando um KML, KMZ ou CSV. Também calcula azimutes e distâncias para locação.',
  'el predio: superficie, perímetro, centroide':
    'a propriedade: superfície, perímetro, centroide',
  'El clima del lugar a partir de series satelitales, con la lluvia afinada por fuentes de mayor detalle donde existen. Calcula temperaturas, lluvia mensual, evapotranspiración potencial (cuánta agua «pide» la atmósfera), el balance hídrico mes a mes, la clasificación de Köppen —leída del mapa, y con la deriva entre períodos— y el índice de aridez.':
    'O clima do lugar a partir de séries de satélite, com a chuva refinada por fontes de maior detalhe onde existem. Calcula temperaturas, chuva mensal, evapotranspiração potencial (quanta água a atmosfera «pede»), o balanço hídrico mês a mês, a classificação de Köppen —lida do mapa, e com a deriva entre períodos— e o índice de aridez.',
  'lluvia · ETP · balance · Köppen · aridez':
    'chuva · ETP · balanço · Köppen · aridez',
  'La línea de base viva y el vecindario. Trae las especies registradas en la zona con su estado de conservación, las referencias del entorno —localidades, rutas, cursos de agua— y el contexto actual: qué industria, qué ductos y qué líneas eléctricas hay alrededor, a cuántos kilómetros y en qué rumbo, sin nombrar a nadie.':
    'A linha de base viva e a vizinhança. Traz as espécies registradas na região com o seu estado de conservação, as referências do entorno —localidades, rodovias, cursos de água— e o contexto atual: que indústria, que dutos e que linhas elétricas há em volta, a quantos quilômetros e em que azimute, sem nomear ninguém.',
  'biodiversidad registrada · entorno · contexto actual':
    'biodiversidade registrada · entorno · contexto atual',
  'Qué ecosistema es éste. Clasifica el punto en su ecorregión y su bioma, describe la vegetación de base, y suma lo que se sabe del territorio: prácticas fechadas, saberes con licencia clara, y la presencia de pueblos originarios donde el censo del país la publica. También muestra a dónde va este clima y qué se cultiva en los lugares que ya tienen el clima que acá se viene.':
    'Que ecossistema é este. Classifica o ponto na sua ecorregião e no seu bioma, descreve a vegetação de base, e soma o que se sabe do território: práticas datadas, saberes com licença clara, e a presença de povos originários onde o censo do país a publica. Também mostra para onde vai este clima e o que se cultiva nos lugares que já têm o clima que aqui está por vir.',
  'ecorregión · bioma · análogos climáticos':
    'ecorregião · bioma · análogos climáticos',
  'Las ventanas del año: meses fríos y cálidos, época seca y húmeda, riesgo de helada. Ajustado al hemisferio que corresponde.':
    'As janelas do ano: meses frios e quentes, época seca e úmida, risco de geada. Ajustado ao hemisfério que corresponde.',
  'ventanas estacionales': 'janelas estacionais',
  'El arco del sol sobre el terreno y las horas de sol a lo largo del año, con los rumbos reales de salida y puesta en cada estación.':
    'O arco do sol sobre o terreno e as horas de sol ao longo do ano, com os azimutes reais de nascer e pôr em cada estação.',
  'arco solar · horas de sol': 'arco solar · horas de sol',
  'El relieve, muestreado de un modelo de elevación. De acá salen la pendiente media, el desnivel, las curvas de nivel y las líneas de escurrimiento. Podés importar tu propio relevamiento en GeoTIFF y tiene prioridad sobre cualquier otra fuente.':
    'O relevo, amostrado de um modelo de elevação. Daqui saem a declividade média, o desnível, as curvas de nível e as linhas de escoamento. Você pode importar o seu próprio levantamento em GeoTIFF e ele tem prioridade sobre qualquer outra fonte.',
  'pendiente · curvas · escorrentía · relieve 3D':
    'declividade · curvas · escoamento · relevo 3D',
  'Corre el relieve completo y propone los mejores sitios de represa, ordenados por eficiencia —cuánta agua junta por metro cúbico de tierra movida—, y enciende el análisis hídrico de escorrentías. Acá también se ve el riesgo de erosión, cruzando pendiente con flujo acumulado.':
    'Roda o relevo completo e propõe os melhores sítios de barragem, ordenados por eficiência —quanta água junta por metro cúbico de terra movida—, e acende a análise hídrica de escoamentos. Aqui também se vê o risco de erosão, cruzando declividade com fluxo acumulado.',
  'sitios de represa · escorrentías · riesgo de erosión':
    'sítios de barragem · escoamentos · risco de erosão',
  'El perfil del suelo por profundidad: pH, textura, carbono orgánico, densidad aparente y nitrógeno. Además explica por qué el suelo es así —predice qué suelo haría este clima y lo compara con el medido— y dice qué roca hay abajo y qué le hereda.':
    'O perfil do solo por profundidade: pH, textura, carbono orgânico, densidade aparente e nitrogênio. Além disso explica por que o solo é assim —prevê que solo este clima faria e o compara com o medido— e diz que rocha há embaixo e o que ela lhe herda.',
  'mojones (y clima, para la lectura del porqué)':
    'marcos (e clima, para a leitura do porquê)',
  'perfil · agua útil · roca madre':
    'perfil · água disponível · rocha de base',
  'Qué cubre el suelo hoy según el mapa satelital de cobertura: bosque, pastizal, cultivo, agua, construido. Es la línea de base de la que partís.':
    'O que cobre o solo hoje segundo o mapa de cobertura por satélite: mata, campo, cultivo, água, construído. É a linha de base da qual você parte.',
  'cobertura actual': 'cobertura atual',
  'Cruza la pendiente con las líneas de escurrimiento —corregida por la ficha del ecosistema— para decir dónde conviene cada uso: dónde construir, dónde cultivar, dónde forestar, qué dejar como reserva. Las zonas se pueden volcar directo al diseño.':
    'Cruza a declividade com as linhas de escoamento —corrigida pela ficha do ecossistema— para dizer onde convém cada uso: onde construir, onde cultivar, onde florestar, o que deixar como reserva. As zonas podem ir direto para o projeto.',
  'zonas de aptitud → Zonas': 'zonas de aptidão → Zonas',
  'Elegís un punto de cierre y delimita toda la superficie que drena hacia ahí. Después estima, para la tormenta de diseño que definas, cuánta agua escurre y con qué caudal pico, por el método de la Curva Número, que combina suelo y cobertura.':
    'Você escolhe um ponto de fechamento e ele delimita toda a superfície que drena para lá. Depois estima, para a tormenta de projeto que você definir, quanta água escoa e com que vazão de pico, pelo método da Curva-Número, que combina solo e cobertura.',
  'topografía (mejora con suelo y cobertura)':
    'topografia (melhora com solo e cobertura)',
  'área · tiempo de concentración · volumen · caudal pico':
    'área · tempo de concentração · volume · vazão de pico',
  'Ubica el agua sobre el relieve: sitios de represa por eficiencia, dimensionado del embalse de ladera con su balance de excavación y relleno, el muro, la simulación del año mes a mes, y las aguadas y bebederos con su radio de cobertura.':
    'Situa a água sobre o relevo: sítios de barragem por eficiência, dimensionamento do reservatório de encosta com o seu balanço de escavação e aterro, o maciço, a simulação do ano mês a mês, e as aguadas e bebedouros com o seu raio de cobertura.',
  'topografía · clima': 'topografia · clima',
  'represas · aguadas · balance anual': 'barragens · aguadas · balanço anual',
  'El trazado de caminos internos, con su perfil de elevación. Además de organizar la circulación, son el esqueleto por donde después corre la red de servicios.':
    'O traçado de caminhos internos, com o seu perfil de elevação. Além de organizar a circulação, são o esqueleto por onde depois corre a rede de serviços.',
  'se dibuja a mano (o lo propone el Master Plan)':
    'desenha-se à mão (ou o Master Plan o propõe)',
  'trazas → Red de servicios': 'traçados → Rede de serviços',
  'El patrón de líneas clave de Yeomans trazado sobre el relieve: guías para arar y mover el agua de los valles hacia las lomas, distribuyéndola pareja en la ladera.':
    'O padrão de linhas-chave de Yeomans traçado sobre o relevo: guias para arar e mover a água dos vales para as elevações, distribuindo-a de modo uniforme na encosta.',
  'guías keyline + keypoint': 'guias keyline + keypoint',
  'Zanjas de infiltración a nivel sobre las curvas, para frenar e infiltrar el agua de lluvia en la ladera. Calcula el largo, la franja de captación, la separación recomendada según la pendiente y el volumen que retiene.':
    'Valas de infiltração em nível sobre as curvas, para frear e infiltrar a água de chuva na encosta. Calcula o comprimento, a faixa de captação, o espaçamento recomendado segundo a declividade e o volume que retém.',
  'líneas de swale · volumen infiltrado':
    'linhas de swale · volume infiltrado',
  'La red de servicios del predio siguiendo la traza de los caminos: agua, riego, gas, electricidad, cloacas o datos. Para agua y riego dimensiona de verdad —caudal a partir de los artefactos conectados, diámetro mínimo, pérdida de carga y bomba—; para gas y electricidad sólo mide el recorrido, porque son otra física y otras normas.':
    'A rede de serviços da propriedade seguindo o traçado dos caminhos: água, irrigação, gás, eletricidade, esgoto ou dados. Para água e irrigação dimensiona de verdade —vazão a partir dos aparelhos conectados, diâmetro mínimo, perda de carga e bomba—; para gás e eletricidade só mede o percurso, porque são outra física e outras normas.',
  'trazas · diámetros · bombeo': 'traçados · diâmetros · bombeamento',
  'Dimensiona el sistema completo. Cruza cuánta agua pide el cultivo con cuánta retiene el suelo y, según el método que elijas y su eficiencia, calcula lámina neta y bruta, cada cuántos días regar, qué caudal hace falta y cuántas horas de riego por día en el mes pico.':
    'Dimensiona o sistema completo. Cruza quanta água o cultivo pede com quanta o solo retém e, segundo o método que você escolher e a sua eficiência, calcula lâmina líquida e bruta, a cada quantos dias irrigar, que vazão é necessária e quantas horas de irrigação por dia no mês de pico.',
  'clima (mejora mucho con suelo)': 'clima (melhora muito com solo)',
  'lámina · turno · caudal · volumen anual':
    'lâmina · turno · vazão · volume anual',
  'Cuánta agua de lluvia podés cosechar de techos y superficies duras, mes a mes. La base para dimensionar tanques y cisternas.':
    'Quanta água de chuva você pode colher de telhados e superfícies duras, mês a mês. A base para dimensionar caixas e cisternas.',
  'agua cosechable por mes': 'água aproveitável por mês',
  'La pregunta que las demás herramientas de agua contestan por partes: ¿alcanza? Cargás todo lo que guarda agua en el predio —las represas que diseñaste, las cisternas, los tanques— y todo lo que la entrega —nacientes, vertientes, pozos, con su caudal—, y lo cruza contra el consumo de Captación: ingresos y egresos por trimestre, y cuántos días aguanta la reserva en la racha seca medida de este predio. Descuenta la evaporación del espejo y la infiltración del vaso, que en una represa somera de verano pueden superar el consumo de todo el predio.':
    'A pergunta que as demais ferramentas de água respondem por partes: dá conta? Você carrega tudo o que guarda água na propriedade —as barragens que projetou, as cisternas, as caixas— e tudo o que a entrega —nascentes, minas, poços, com a sua vazão—, e ele cruza isso contra o consumo de Captação: entradas e saídas por trimestre, e quantos dias a reserva aguenta na estiagem medida desta propriedade. Desconta a evaporação do espelho e a infiltração do fundo, que em uma barragem rasa de verão podem superar o consumo de toda a propriedade.',
  'clima con extremos · Captación': 'clima com extremos · Captação',
  'balance trimestral · días de autonomía':
    'balanço trimestral · dias de autonomia',
  'Marcás la zona 0 —la casa o el edificio principal— y el acceso, declarás el programa del predio con sus superficies, y el motor ubica cada elemento dentro del terreno según las zonas de permacultura, la aptitud y las afinidades entre usos, y traza los caminos que conectan todo desde el acceso.':
    'Você marca a zona 0 —a casa ou o edifício principal— e o acesso, declara o programa da propriedade com as suas superfícies, e o motor situa cada elemento dentro do terreno segundo as zonas de permacultura, a aptidão e as afinidades entre usos, e traça os caminhos que conectam tudo a partir do acesso.',
  'topografía · zona 0 · acceso': 'topografia · zona 0 · acesso',
  'ubicaciones + caminos sugeridos': 'localizações + caminhos sugeridos',
  'La zonificación de permacultura, de la zona 0 a la 5, según la frecuencia con que vas a ir a cada lugar. Puede recibir directamente las zonas calculadas por Aptitud.':
    'O zoneamento de permacultura, da zona 0 à 5, segundo a frequência com que você vai a cada lugar. Pode receber diretamente as zonas calculadas por Aptidão.',
  'Aptitud (o se dibuja a mano)': 'Aptidão (ou desenha-se à mão)',
  'zonas de manejo': 'zonas de manejo',
  'Las energías que entran al predio de afuera —sol, vientos dominantes, riesgo de fuego, ruido— dibujadas según el clima y el relieve, con los rumbos correctos para el hemisferio.':
    'As energias que entram na propriedade de fora —sol, ventos dominantes, risco de fogo, ruído— desenhadas segundo o clima e o relevo, com os azimutes corretos para o hemisfério.',
  'clima · topografía': 'clima · topografia',
  'sectores de energía': 'setores de energia',
  'Elementos a escala real sobre el mapa: árboles con su copa, vehículos, canteros y masas de vegetación. Los redondos se estampan con un clic; los canteros y las masas se dibujan vértice por vértice. Se ven también en la vista 3D.':
    'Elementos em escala real sobre o mapa: árvores com a sua copa, veículos, canteiros e maciços de vegetação. Os redondos se estampam com um clique; os canteiros e os maciços se desenham vértice por vértice. Aparecem também na vista 3D.',
  'elementos dibujados a escala': 'elementos desenhados em escala',
  'Símbolos de infraestructura colocados como pines editables: tanques, molinos, tranqueras, galpones, postes. Sirven para registrar lo que ya existe antes de proyectar lo que falta.':
    'Símbolos de infraestrutura colocados como pinos editáveis: caixas, moinhos, porteiras, galpões, postes. Servem para registrar o que já existe antes de projetar o que falta.',
  'puntos de referencia': 'pontos de referência',
  'Cómo caen las sombras del relieve —y de lo que tenga altura en el plano— a distintas horas y estaciones. Muestra qué sectores quedan sombreados y cuáles reciben sol pleno.':
    'Como caem as sombras do relevo —e do que tiver altura na prancha— em diferentes horas e estações. Mostra que setores ficam sombreados e quais recebem sol pleno.',
  'mapa de sombras': 'mapa de sombras',
  'Desde un punto que elegís, qué partes del terreno se ven y cuáles quedan tapadas por el relieve. Sirve tanto para buscar vista como para buscar privacidad.':
    'A partir de um ponto que você escolhe, que partes do terreno se veem e quais ficam tapadas pelo relevo. Serve tanto para buscar vista como para buscar privacidade.',
  'cuenca visual': 'bacia visual',
  'Convierte la receptividad en un plan concreto: en cuántos potreros dividir, cuántos días ocupar cada uno, cuánto alambre y cuántos bebederos hacen falta. Es el pastoreo rotativo puesto en números, con su calendario de rotación.':
    'Converte a capacidade de suporte em um plano concreto: em quantos piquetes dividir, quantos dias ocupar cada um, quanto arame e quantos bebedouros são necessários. É o pastoreio rotativo posto em números, com o seu calendário de rotação.',
  'clima · superficie': 'clima · superfície',
  'balance forrajero · rotación · materiales':
    'balanço forrageiro · rotação · materiais',
  'El potencial productivo según el clima, en dos módulos. En cultivo, compara mes a mes la lluvia contra lo que el cultivo necesita y muestra el déficit a reponer con riego. En ganadería, estima cuánto forraje crece y cuántos animales sostiene el campo.':
    'O potencial produtivo segundo o clima, em dois módulos. Em cultivo, compara mês a mês a chuva contra o que o cultivo precisa e mostra o déficit a repor com irrigação. Em pecuária, estima quanta forragem cresce e quantos animais o campo sustenta.',
  'déficit de riego · receptividad':
    'déficit de irrigação · capacidade de suporte',
  'Hileras de árboles a nivel sobre las curvas, con pasto entre ellas: sombra para el ganado, forraje y retención de agua y suelo sin resignar superficie de pastoreo. Elegís la separación entre hileras y entre árboles.':
    'Fileiras de árvores em nível sobre as curvas, com pasto entre elas: sombra para o gado, forragem e retenção de água e solo sem abrir mão de superfície de pastoreio. Você escolhe o espaçamento entre fileiras e entre árvores.',
  'hileras · cantidad de árboles': 'fileiras · quantidade de árvores',
  'Una franja multiestrato de árboles y arbustos que frena el viento de forma porosa. La dibujás o la sugiere el sistema aguas arriba de la casa, para protegerla del viento frío; elegís ancho y altura y te dice los metros protegidos a sotavento y las especies por estrato.':
    'Uma faixa multiestrato de árvores e arbustos que freia o vento de forma porosa. Você a desenha ou o sistema a sugere a montante da casa, para protegê-la do vento frio; você escolhe largura e altura e ele diz os metros protegidos a sotavento e as espécies por estrato.',
  'mojones (clima para el rumbo del viento)':
    'marcos (clima para o azimute do vento)',
  'franja · zona protegida': 'faixa · zona protegida',
  'Detecta las líneas de cresta del predio y propone fajas cortafuego sobre ellas: cortan la ladera arriba, son de fácil acceso y el fuego pierde impulso al llegar al filo. Elegís el ancho de la faja despejada.':
    'Detecta as linhas de crista da propriedade e propõe faixas de aceiro sobre elas: cortam a encosta no alto, são de fácil acesso e o fogo perde impulso ao chegar ao topo. Você escolhe a largura da faixa limpa.',
  'fajas sobre crestas': 'faixas sobre cristas',
  'El carbono que el suelo tiene hoy —a partir del carbono orgánico y la densidad aparente, medidos por capa— y cuánto más podría capturar con prácticas regenerativas. Lo traduce a CO₂ equivalente.':
    'O carbono que o solo tem hoje —a partir do carbono orgânico e da densidade aparente, medidos por camada— e quanto mais poderia capturar com práticas regenerativas. Traduz isso para CO₂ equivalente.',
  'suelo · cobertura · superficie': 'solo · cobertura · superfície',
  'stock y captura de carbono': 'estoque e captura de carbono',
  'El presupuesto y el retorno: junta las cantidades de lo que diseñaste —red, reservorio, riego, alambrado— y les pone números, con márgenes y período de recupero.':
    'O orçamento e o retorno: junta as quantidades do que você projetou —rede, reservatório, irrigação, cercas— e lhes põe números, com margens e período de retorno do investimento.',
  'el diseño (de ahí saca las cantidades)':
    'o projeto (daí tira as quantidades)',
  'presupuesto · retorno': 'orçamento · retorno',
  'Guardar y recuperar el trabajo en la nube. Cada proyecto guarda todo: mojones, análisis calculados, dibujos y calibraciones. Desde acá también se comparte el informe.':
    'Salvar e recuperar o trabalho na nuvem. Cada projeto salva tudo: marcos, análises calculadas, desenhos e calibrações. A partir daqui também se compartilha o relatório.',
  'una cuenta': 'uma conta',
  'guardar · abrir · compartir': 'salvar · abrir · compartilhar',
  // ── `lib/guia.ts` · 04 · las seis reglas para leer un número ─────────────
  'La fuente viaja con el dato': 'A fonte viaja com o dado',
  'Al lado de cada resultado está de dónde salió y con qué método se calculó. No es letra chica: es lo que te permite decidir cuánto confiar. El informe lo imprime entero en el anexo.':
    'Ao lado de cada resultado está de onde ele saiu e com que método foi calculado. Não são letras miúdas: é o que permite a você decidir quanto confiar. O relatório o imprime inteiro no anexo.',
  'Un número puede ser correcto y no ser de tu predio':
    'Um número pode estar correto e não ser da sua propriedade',
  'Todo dato remoto tiene un tamaño de celda. Si el mapa que contesta promedia sobre cien kilómetros, el número está bien como encuadre regional y está mal como descripción de tu campo. Por eso, donde se puede, la app dice de qué tamaño es la celda que contestó: «~6 km de lado» y «~126 km de lado» no se leen igual.':
    'Todo dado remoto tem um tamanho de célula. Se o mapa que responde faz a média sobre cem quilômetros, o número está certo como enquadramento regional e está errado como descrição do seu campo. Por isso, onde é possível, o app diz de que tamanho é a célula que respondeu: «~6 km de lado» e «~126 km de lado» não se leem igual.',
  'Si no hay dato, la sección no aparece':
    'Se não há dado, a seção não aparece',
  'Un hueco no se rellena con el promedio de la región. Cuando algo no está, o no aparece, o aparece dicho: «acá no hay dato», que es distinto de «acá hay cero».':
    'Um vazio não se preenche com a média da região. Quando algo não está, ou não aparece, ou aparece dito: «aqui não há dado», que é diferente de «aqui há zero».',
  'Cuando la ciencia da un rango, se muestra el rango':
    'Quando a ciência dá uma faixa, mostra-se a faixa',
  'Hay procesos que la literatura mide con un intervalo, no con un valor. En esos casos acequia informa los dos extremos. Un solo número sería más cómodo de leer y menos cierto.':
    'Há processos que a literatura mede com um intervalo, não com um valor. Nesses casos acequia informa os dois extremos. Um único número seria mais cômodo de ler e menos verdadeiro.',
  'Lo que discrepa es lo más informativo':
    'O que discrepa é o mais informativo',
  'Cuando lo medido no coincide con lo que el sitio predice, eso no se pinta de rojo ni se esconde. Suele ser la parte más útil de la lectura: quiere decir que hay algo mandando además del clima, y la app nombra a los sospechosos.':
    'Quando o medido não coincide com o que o sítio prevê, isso não se pinta de vermelho nem se esconde. Costuma ser a parte mais útil da leitura: quer dizer que há algo mandando além do clima, e o app nomeia os suspeitos.',
  'Las cautelas se pueden desplegar en pantalla y se imprimen enteras':
    'As cautelas podem ser abertas na tela e se imprimem inteiras',
  'En el mapa, cada advertencia va en una línea con un «por qué» que se abre. En el informe no hay nada plegado: todo lo que la app tiene para advertir se imprime completo, porque el papel se lee sin hacer clic.':
    'No mapa, cada advertência vai em uma linha com um «por quê» que se abre. No relatório não há nada dobrado: tudo o que o app tem para advertir se imprime completo, porque o papel se lê sem clicar.',
  // ── `lib/guia.ts` · 05 · los siete límites ───────────────────────────────
  //
  // «Mensura» no tiene una palabra sola en Brasil: es el levantamento
  // topográfico registrado, y lo que la oración promete es justamente que
  // acequia no lo hace.
  'No hace mensura ni define límites de propiedad. No tiene validez catastral ni registral.':
    'Não faz levantamento topográfico oficial nem define limites de propriedade. Não tem validade cadastral nem registral.',
  'No tasa. No dice cuánto vale un campo ni cuánto valdría después de la intervención.':
    'Não avalia. Não diz quanto vale um campo nem quanto valeria depois da intervenção.',
  'No reemplaza el cálculo hidráulico de una obra. Una represa se predimensiona acá y se calcula con un profesional antes de mover tierra.':
    'Não substitui o cálculo hidráulico de uma obra. Uma barragem se pré-dimensiona aqui e se calcula com um profissional antes de mover terra.',
  'No reemplaza la calicata ni el análisis de laboratorio. La estimación de suelo sirve para dimensionar y para saber qué ir a buscar.':
    'Não substitui a trincheira nem a análise de laboratório. A estimativa de solo serve para dimensionar e para saber o que ir buscar.',
  'No conoce la normativa local: ordenamiento territorial, retiros, servidumbres, habilitaciones ni estudios de impacto ambiental.':
    'Não conhece a normativa local: plano diretor, recuos, servidões, licenças nem estudos de impacto ambiental.',
  'No pronostica. Trabaja con series históricas y con lo que esas series dicen del clima que viene, que no es lo mismo que decir qué va a pasar el año próximo.':
    'Não faz previsão do tempo. Trabalha com séries históricas e com o que essas séries dizem do clima que vem, que não é o mesmo que dizer o que vai acontecer no ano que vem.',
  'No reemplaza caminar el campo. Es la lectura previa que hace que caminarlo rinda.':
    'Não substitui caminhar o campo. É a leitura prévia que faz com que caminhá-lo renda.',
  // ── `lib/guia.ts` · 06 · los seis síntomas ───────────────────────────────
  'Abro un panel de diseño y está vacío, o me manda a calcular otra cosa':
    'Abro um painel de desenho e está vazio, ou me manda calcular outra coisa',
  'Casi siempre falta una de las dos raíces: el clima o el relieve. La mitad de la app se apoya en ellas.':
    'Quase sempre falta uma das duas raízes: o clima ou o relevo. Metade do app se apoia nelas.',
  'Calculá Clima y Topografía y el resto se enciende solo.':
    'Rode Clima e Topografia e o resto se acende sozinho.',
  'No aparece ninguna curva de nivel': 'Não aparece nenhuma curva de nível',
  'El modelo de elevación tiene un paso, y por debajo de esa distancia lo que se dibujaría es interpolación, no relieve. En un predio chico y plano puede no haber una sola curva que dibujar con el intervalo pedido.':
    'O modelo de elevação tem um passo, e abaixo dessa distância o que se desenharia é interpolação, não relevo. Em uma propriedade pequena e plana pode não haver uma única curva para desenhar com o intervalo pedido.',
  'Probá un intervalo mayor. La app avisa hasta dónde llega el dato en vez de dibujar una curva inventada.':
    'Tente um intervalo maior. O app avisa até onde chega o dado em vez de desenhar uma curva inventada.',
  'La topografía se corta y me pide plan':
    'A topografia se corta e me pede plano',
  'La muestra gratis de relieve está acotada por tamaño de predio, no por función.':
    'A amostra grátis de relevo é limitada por tamanho de propriedade, não por função.',
  'Un predio de verdad pide un plan pago; el detalle está en la sección de planes.':
    'Uma propriedade de verdade pede um plano pago; o detalhe está na seção de planos.',
  'El clima no coincide con mi estación meteorológica':
    'O clima não coincide com a minha estação meteorológica',
  'Son cosas distintas. Una estación mide un punto; la grilla satelital promedia una celda de varios kilómetros. Y la temperatura viene referida a la altura media de esa celda: en zona de montaña, la celda puede estar varios cientos de metros más abajo o más arriba que tu predio, y ahí la diferencia se vuelve grande.':
    'São coisas diferentes. Uma estação mede um ponto; a grade de satélite faz a média de uma célula de vários quilômetros. E a temperatura vem referida à altitude média dessa célula: em zona de montanha, a célula pode estar várias centenas de metros abaixo ou acima da sua propriedade, e aí a diferença fica grande.',
  'Si tenés serie propia, calibrá la lluvia con tu estación: queda registrado en el anexo del informe.':
    'Se você tem série própria, calibre a chuva com a sua estação: fica registrado no anexo do relatório.',
  'El suelo no coincide con mi análisis de laboratorio':
    'O solo não coincide com a minha análise de laboratório',
  'La estimación satelital promedia una celda de {paso} de lado y no conoce tu lote en particular.':
    'A estimativa de satélite faz a média de uma célula de {paso} de lado e não conhece o seu lote em particular.',
  'Creele al laboratorio. Usá el panel para lo que sirve: entender por qué el suelo salió así, y qué esperarías si el clima mandara solo.':
    'Acredite no laboratório. Use o painel para o que ele serve: entender por que o solo saiu assim, e o que você esperaria se o clima mandasse sozinho.',
  'El entorno no muestra nada alrededor': 'O entorno não mostra nada em volta',
  'La app lee mapas colaborativos abiertos, y la cobertura varía muchísimo según la región.':
    'O app lê mapas colaborativos abertos, e a cobertura varia muitíssimo segundo a região.',
  'Leé el vacío como «no está mapeado», nunca como «no hay».':
    'Leia o vazio como «não está mapeado», nunca como «não há».',
  // ── `lib/guia.ts` · 07 · el glosario, veintiocho términos ────────────────
  //
  // Acá se ve de un saque el vocabulario que esta fase fue fijando: la
  // receptividad es capacidade de suporte, el material parental es material
  // de origem, la lámina neta es lâmina líquida y el período de recupero es
  // el retorno do investimento. «Köppen», «Swale» y «Cut & fill» se escriben
  // igual en los dos idiomas, y están declarados en el guardia para que eso
  // sea una decisión y no un olvido.
  'ETP — evapotranspiración potencial': 'ETP — evapotranspiração potencial',
  'Cuánta agua se evaporaría del suelo y de las plantas si nunca faltara. Es la demanda de la atmósfera, en milímetros.':
    'Quanta água se evaporaria do solo e das plantas se nunca faltasse. É a demanda da atmosfera, em milímetros.',
  'ETc y Kc': 'ETc e Kc',
  'La ETP ajustada a un cultivo concreto. El Kc es el coeficiente de ese cultivo en cada etapa: un maíz en pleno crecimiento pide más que un olivo.':
    'A ETP ajustada a um cultivo concreto. O Kc é o coeficiente desse cultivo em cada etapa: um milho em pleno crescimento pede mais que uma oliveira.',
  'Lluvia menos ETP, mes a mes. Positivo significa que sobra agua y se lava el suelo; negativo, que falta y las sales suben.':
    'Chuva menos ETP, mês a mês. Positivo significa que sobra água e o solo é lavado; negativo, que falta e os sais sobem.',
  'Índice de aridez': 'Índice de aridez',
  'Lluvia anual dividida por la ETP anual. Es el número que separa un clima húmedo de uno semiárido o árido.':
    'Chuva anual dividida pela ETP anual. É o número que separa um clima úmido de um semiárido ou árido.',
  'Köppen': 'Köppen',
  'La clasificación climática más usada del mundo. Tres letras que resumen temperatura, estacionalidad de la lluvia y verano.':
    'A classificação climática mais usada do mundo. Três letras que resumem temperatura, estacionalidade da chuva e verão.',
  'DEM — modelo digital de elevación': 'DEM — modelo digital de elevação',
  'Una grilla de alturas. Todo lo topográfico sale de ahí: curvas, escorrentías, cuencas, sombras.':
    'Uma grade de altitudes. Tudo o que é topográfico sai daí: curvas, escoamentos, bacias, sombras.',
  'Paso o resolución': 'Passo ou resolução',
  // El glosario dice «Escorrentía» y los paneles dicen «Escurrimiento»: son
  // dos palabras del castellano para lo mismo y en portugués las dos son
  // «escoamento». Las dos entradas existen porque las dos claves existen.
  'Escorrentía': 'Escoamento',
  'La distancia entre dos puntos vecinos del modelo. Un DEM de 30 m no puede ver un terraplén de 3 m.':
    'A distância entre dois pontos vizinhos do modelo. Um DEM de 30 m não pode ver um aterro de 3 m.',
  'El agua que no infiltra y corre por la superficie. Las líneas de escorrentía marcan por dónde va.':
    'A água que não infiltra e corre pela superfície. As linhas de escoamento marcam por onde ela vai.',
  'Toda la superficie que drena hacia un punto. Es lo que define cuánta agua le llega a una represa.':
    'Toda a superfície que drena para um ponto. É o que define quanta água chega a uma barragem.',
  'Cuánto tarda el agua del punto más lejano de la cuenca en llegar al cierre. Define el pico de la crecida.':
    'Quanto tempo a água do ponto mais distante da bacia leva para chegar ao fechamento. Define o pico da cheia.',
  'Curva Número (CN)': 'Curva-Número (CN)',
  'Método que combina tipo de suelo y cobertura para estimar cuánto de una lluvia escurre y cuánto infiltra.':
    'Método que combina tipo de solo e cobertura para estimar quanto de uma chuva escoa e quanto infiltra.',
  'La lluvia contra la que dimensionás la obra, elegida por período de retorno: «la que se repite una vez cada diez años».':
    'A chuva contra a qual você dimensiona a obra, escolhida por período de retorno: «a que se repete uma vez a cada dez anos».',
  'El máximo instantáneo de esa crecida. Es lo que define el vertedero, no el volumen total.':
    'O máximo instantâneo dessa cheia. É o que define o vertedouro, não o volume total.',
  'Keyline y keypoint': 'Keyline e keypoint',
  'El keypoint es el punto donde el valle cambia de cóncavo a convexo. Las líneas clave arrancan ahí y llevan agua del valle hacia las lomas.':
    'O keypoint é o ponto onde o vale muda de côncavo para convexo. As linhas-chave arrancam de lá e levam água do vale para as elevações.',
  'Swale': 'Swale',
  'Zanja a nivel con camellón, hecha para frenar el agua e infiltrarla en la ladera en vez de dejarla correr.':
    'Vala em nível com camalhão, feita para frear a água e infiltrá-la na encosta em vez de deixá-la correr.',
  'Zonas 0 a 5': 'Zonas 0 a 5',
  'Ordenamiento por frecuencia de visita: la 0 es la casa, la 5 es el monte al que casi no vas. Ahorra caminatas y define qué se pone dónde.':
    'Ordenamento por frequência de visita: a 0 é a casa, a 5 é a mata onde você quase não vai. Economiza caminhadas e define o que se põe onde.',
  'Sector': 'Setor',
  'Una energía que entra al predio desde afuera y no se controla: sol, viento, fuego, ruido, inundación. Se diseña para recibirla o para desviarla.':
    'Uma energia que entra na propriedade de fora e não se controla: sol, vento, fogo, ruído, inundação. Projeta-se para recebê-la ou para desviá-la.',
  'Escala de Permanencia': 'Escala de Permanência',
  'El orden de Yeomans, de lo más difícil de cambiar a lo más fácil: clima, forma del terreno, agua, caminos, árboles, estructuras, subdivisión, suelo. Es el orden del riel de /mapa.':
    'A ordem de Yeomans, do mais difícil de mudar ao mais fácil: clima, forma do terreno, água, caminhos, árvores, estruturas, subdivisão, solo. É a ordem da barra lateral de /mapa.',
  'Receptividad': 'Capacidade de suporte',
  'Cuántos animales sostiene un campo sin degradarse. Depende de cuánto forraje crece, que depende sobre todo de la lluvia.':
    'Quantos animais um campo sustenta sem se degradar. Depende de quanta forragem cresce, que depende sobretudo da chuva.',
  'Materia seca': 'Matéria seca',
  'El forraje descontando el agua. Es la unidad en que se mide lo que realmente come un animal.':
    'A forragem descontando a água. É a unidade em que se mede o que o animal realmente come.',
  'Carbono orgánico vs. materia orgánica':
    'Carbono orgânico vs. matéria orgânica',
  'No son lo mismo y confundirlos multiplica por dos. La materia orgánica es aproximadamente el doble del carbono orgánico.':
    'Não são a mesma coisa e confundi-los multiplica por dois. A matéria orgânica é aproximadamente o dobro do carbono orgânico.',
  'Densidad aparente': 'Densidade aparente',
  'Cuánto pesa un volumen de suelo con sus poros incluidos. Sin ella no se puede pasar de concentración a stock.':
    'Quanto pesa um volume de solo com os seus poros incluídos. Sem ela não se pode passar de concentração para estoque.',
  'El agua que el suelo retiene y la planta puede sacar. Depende de la textura, y define cada cuántos días hay que regar.':
    'A água que o solo retém e a planta pode tirar. Depende da textura, e define a cada quantos dias é preciso irrigar.',
  'Lámina neta y bruta': 'Lâmina líquida e bruta',
  'Los milímetros que tiene que llegar a la raíz (neta) y los que hay que aplicar contando las pérdidas del sistema (bruta).':
    'Os milímetros que têm de chegar à raiz (líquida) e os que é preciso aplicar contando as perdas do sistema (bruta).',
  'Material parental': 'Material de origem',
  'El material sobre el que se formó el suelo. No siempre es la roca de abajo: en buena parte de la tierra agrícola es un depósito de viento, de río o de ladera.':
    'O material sobre o qual o solo se formou. Não é sempre a rocha de baixo: em boa parte da terra agrícola é um depósito de vento, de rio ou de encosta.',
  'Ecorregión': 'Ecorregião',
  'Una unidad de vegetación y fauna con historia propia. Es más fina que el bioma y es la que define qué especies tienen sentido acá.':
    'Uma unidade de vegetação e fauna com história própria. É mais fina que o bioma e é a que define que espécies fazem sentido aqui.',
  'Cut & fill': 'Cut & fill',
  'El balance entre lo que se excava y lo que se rellena. Una obra equilibrada no necesita traer ni sacar tierra.':
    'O balanço entre o que se escava e o que se aterra. Uma obra equilibrada não precisa trazer nem levar terra.',
  'Período de recupero': 'Período de retorno do investimento',
  'En cuánto tiempo la inversión se paga con lo que genera o con lo que deja de costar.':
    'Em quanto tempo o investimento se paga com o que gera ou com o que deixa de custar.',
  // ── `lib/guia.ts` · 08 · los treinta y cuatro permisos de los planes ─────
  //
  // Es la segunda tabla de permisos de la app, y es a propósito: la de
  // `lib/entitlements.ts` le habla a quien se topó con un candado y ésta a
  // quien está comparando planes. Las dos se traducen, y ninguna nombra un
  // plan: el nombre lo pone el catálogo.
  'Rumbos y replanteo de mojones': 'Azimutes e locação de marcos',
  'Relieve, curvas de nivel y vista 3D': 'Relevo, curvas de nível e vista 3D',
  'El mismo relieve, en un predio de cualquier tamaño':
    'O mesmo relevo, em uma propriedade de qualquer tamanho',
  'Clima del sitio y calendario': 'Clima do sítio e calendário',
  'Ecorregión, saberes del territorio y análogos climáticos':
    'Ecorregião, saberes do território e análogos climáticos',
  'Biodiversidad registrada y contexto del entorno':
    'Biodiversidade registrada e contexto do entorno',
  'Perfil de suelo, roca madre y por qué el suelo es así':
    'Perfil de solo, rocha de base e por que o solo é assim',
  'Cobertura actual del terreno': 'Cobertura atual do terreno',
  'Análisis hídrico de escorrentías': 'Análise hídrica de escoamentos',
  'Arco solar y horas de sol': 'Arco solar e horas de sol',
  'Sombras del relieve por hora y estación':
    'Sombras do relevo por hora e estação',
  'Cuenca visual desde un punto': 'Bacia visual a partir de um ponto',
  'Potencial de cultivo y de ganadería': 'Potencial de cultivo e de pecuária',
  'Aptitud de uso del terreno': 'Aptidão de uso do terreno',
  'Carbono del suelo y captura potencial':
    'Carbono do solo e captura potencial',
  'Zonas de permacultura': 'Zonas de permacultura',
  'Sectores de energía (sol, viento, fuego)':
    'Setores de energia (sol, vento, fogo)',
  'Represas, aguadas y bebederos': 'Barragens, aguadas e bebedouros',
  'Trazado de caminos': 'Traçado de caminhos',
  'Red de servicios y dimensionado hidráulico':
    'Rede de serviços e dimensionamento hidráulico',
  'Cuenca de aporte y tormenta de diseño':
    'Bacia de contribuição e tormenta de projeto',
  'Pastoreo rotativo y calendario': 'Pastoreio rotativo e calendário',
  'Dimensionado del riego': 'Dimensionamento da irrigação',
  'Patrón keyline': 'Padrão keyline',
  'Master Plan y sugerencias automáticas':
    'Master Plan e sugestões automáticas',
  'Bajar el informe en PDF': 'Baixar o relatório em PDF',
  'Informe sin marca de agua': 'Relatório sem marca de água',
  'Informe con tu logo y tus datos':
    'Relatório com o seu logo e os seus dados',
  'Exportar el plano en PNG, con rótulo y leyenda':
    'Exportar a prancha em PNG, com carimbo e legenda',
  'Exportar a GeoJSON, KML y GPX': 'Exportar para GeoJSON, KML e GPX',
  'Exportar a DXF para CAD': 'Exportar para DXF para CAD',
  'Cuentas para tu equipo, cada una con sus proyectos':
    'Contas para a sua equipe, cada uma com os seus projetos',
  // ── `lib/guia.ts` · 09 · dónde aplica cada fuente de relieve ─────────────
  //
  // Sólo el territorio. El nombre de cada fuente y su línea de atribución
  // viven en `lib/grillaElevacion.ts` y no entran al catálogo: son nombres de
  // producto y la atribución que la licencia exige.
  'Todo el planeta, por defecto': 'Todo o planeta, por padrão',
  'Estados Unidos, incluidos Alaska y Hawái':
    'Estados Unidos, incluindo Alasca e Havaí',
  'Francia metropolitana': 'França metropolitana',
  'España peninsular y Baleares': 'Espanha peninsular e Baleares',
  'Canadá, donde hubo vuelo LiDAR': 'Canadá, onde houve voo LiDAR',
  'Todo el territorio de Países Bajos': 'Todo o território dos Países Baixos',
  'Todo el territorio de Suiza': 'Todo o território da Suíça',
  'Donde vos lo importes — tiene prioridad sobre todos los demás':
    'Onde você o importar — tem prioridade sobre todos os demais',
  // Los seis países con modelo oficial para importar. El nombre del producto
  // —`IGN — MDE-Ar, 5 m`— está declarado como dato en el guardia; el país y
  // la instrucción de descarga, no.
  'Argentina': 'Argentina',
  'Brasil': 'Brasil',
  'México': 'México',
  'Chile': 'Chile',
  'Italia': 'Itália',
  'Portugal': 'Portugal',
  'ign.gob.ar, descarga por hojas': 'ign.gob.ar, download por folhas',
  // ── `lib/guia.ts` · 10 · el texto alternativo de las ocho capturas ───────
  //
  // Se traduce porque es lo que lee un lector de pantalla, y porque es lo
  // único que queda cuando la imagen no carga.
  'Panel de clima con lluvia y balance hídrico':
    'Painel de clima com chuva e balanço hídrico',
  'Topografía con curvas de nivel': 'Topografia com curvas de nível',
  'Vista 3D del relieve con el diseño encima':
    'Vista 3D do relevo com o projeto em cima',
  'Sectores de energía: sol, viento y fuego':
    'Setores de energia: sol, vento e fogo',
  'Represa de ladera y aguadas': 'Barragem de encosta e aguadas',
  'Caminos con su perfil de elevación':
    'Caminhos com o seu perfil de elevação',
  'Red de agua con el dimensionado de la tubería':
    'Rede de água com o dimensionamento da tubulação',
  'Una página del informe generado': 'Uma página do relatório gerado',

  // ── Las tres páginas legales (2d-36) ─────────────────────────────────────
  //
  // `/terminos`, `/privacidad` y `/arrepentimiento`. El nombre de las normas
  // —`Ley 24.240`, `Ley 11.723`, `Ley 25.326`, `Resolución 424/2020`— y el de
  // los organismos —`INPI`, `COPREC`, `Agencia de Acceso a la Información
  // Pública`, `Servicio de Conciliación Previa en las Relaciones de Consumo`—
  // se dejan como se llaman: una norma con el nombre traducido deja de poder
  // buscarse, que es para lo que sirve nombrarla. La oración que las cita sí
  // se traduce. El criterio completo está en `app/terminos/page.tsx`.
  //
  // Y rige el castellano, que es lo que dice la última línea de las tres
  // páginas: la traducción es para leer, no es un segundo contrato.

  // ── `/terminos` ──────────────────────────────────────────────────────────
  'N.º {a} y N.º {b}': 'n.º {a} e n.º {b}',
  'Última actualización: {fecha}': 'Última atualização: {fecha}',
  // La fecha es una oración corta, no un dato: el mes es una palabra. Cuando
  // cambie, el test de huérfanas va a pedir la nueva.
  '18 de noviembre de 2026': '18 de novembro de 2026',
  '26 de diciembre de 2026': '26 de dezembro de 2026',
  '1. Quién presta el Servicio, y aceptación': '1. Quem presta o Serviço, e aceitação',
  '*acequia* (el «Servicio») es prestado por:': '*acequia* (o «Serviço») é prestado por:',
  '«{nombre}» es el nombre comercial con el que se conoce al estudio; quien contrata con vos y responde por el Servicio es la sociedad identificada arriba.':
    '«{nombre}» é o nome comercial pelo qual o escritório é conhecido; quem contrata com você e responde pelo Serviço é a sociedade identificada acima.',
  '«{nombre}» es el nombre comercial con el que se conoce al estudio; quien contrata con vos y responde por el Servicio es la persona identificada arriba.':
    '«{nombre}» é o nome comercial pelo qual o escritório é conhecido; quem contrata com você e responde pelo Serviço é a pessoa identificada acima.',
  'Cuando estos Términos dicen «nosotros», se refieren a ella.':
    'Quando estes Termos dizem «nós», referem-se a ela.',
  'Al crear una cuenta o usar el Servicio aceptás estos Términos de Servicio. Si no estás de acuerdo, no uses el Servicio.':
    'Ao criar uma conta ou usar o Serviço você aceita estes Termos de Serviço. Se você não concorda, não use o Serviço.',
  '2. El Servicio': '2. O Serviço',
  'El Servicio es una herramienta web de análisis catastral y de terreno que permite trazar mojones, medir superficie y perímetro, calcular rumbos y generar análisis de diseño. Se ofrece en distintos planes, gratuitos y pagos, según se detalla en la página de planes. Podemos modificar, suspender o discontinuar funciones en cualquier momento.':
    'O Serviço é uma ferramenta web de análise cadastral e de terreno que permite traçar marcos, medir superfície e perímetro, calcular azimutes e gerar análises de projeto. É oferecido em planos diferentes, gratuitos e pagos, conforme o detalhado na página de planos. Podemos modificar, suspender ou descontinuar funções a qualquer momento.',
  '3. Propiedad intelectual': '3. Propriedade intelectual',
  'El Servicio, su código, diseño, interfaz, algoritmos, cálculos y bases de conocimiento propias son obra de *{titular}*, su único titular, y están protegidos por la Ley 11.723 de Propiedad Intelectual.':
    'O Serviço, o seu código, design, interface, algoritmos, cálculos e bases de conhecimento próprias são obra de *{titular}*, seu único titular, e estão protegidos pela Ley 11.723 de Propiedad Intelectual.',
  '*«acequia»* es una marca registrada ante el Instituto Nacional de la Propiedad Industrial (INPI) bajo los registros {registros}, clase {clase}, de la que es titular la misma persona.':
    '*«acequia»* é uma marca registrada junto ao Instituto Nacional de la Propiedad Industrial (INPI) sob os registros {registros}, classe {clase}, de que é titular a mesma pessoa.',
  'El Servicio se explota comercialmente bajo licencia exclusiva de su titular.':
    'O Serviço é explorado comercialmente sob licença exclusiva do seu titular.',
  'No se te transfiere ningún derecho de propiedad: sólo recibís una licencia limitada de uso según estos Términos. Los datos y contenidos que cargás vos no están comprendidos acá: son tuyos, y de eso se ocupa el punto 6.':
    'Nenhum direito de propriedade é transferido para você: você recebe apenas uma licença limitada de uso conforme estes Termos. Os dados e conteúdos que você carrega não estão incluídos aqui: são seus, e disso trata o ponto 6.',
  '4. Licencia de uso': '4. Licença de uso',
  'Te otorgamos una licencia personal, limitada, no exclusiva, intransferible y revocable para usar el Servicio con fines propios, conforme al plan que tengas activo. Esta licencia no incluye ningún derecho a copiar, distribuir, sublicenciar ni explotar comercialmente el Servicio.':
    'Concedemos a você uma licença pessoal, limitada, não exclusiva, intransferível e revogável para usar o Serviço com fins próprios, conforme o plano que você tiver ativo. Esta licença não inclui nenhum direito de copiar, distribuir, sublicenciar nem explorar comercialmente o Serviço.',
  '5. Usos prohibidos': '5. Usos proibidos',
  'No está permitido, ni por vos ni por terceros que actúen en tu nombre:':
    'Não é permitido, nem por você nem por terceiros que ajam em seu nome:',
  'Realizar ingeniería inversa, descompilar, desensamblar o intentar obtener el código fuente, la lógica o los algoritmos del Servicio.':
    'Fazer engenharia reversa, descompilar, desmontar ou tentar obter o código-fonte, a lógica ou os algoritmos do Serviço.',
  'Copiar, reproducir, replicar, modificar o crear obras derivadas del Servicio, su interfaz, su diseño o cualquiera de sus componentes.':
    'Copiar, reproduzir, replicar, modificar ou criar obras derivadas do Serviço, da sua interface, do seu design ou de qualquer um dos seus componentes.',
  'Extraer datos de forma automatizada (scraping, crawling, bots, scripts) o acceder al Servicio por medios distintos a la interfaz provista.':
    'Extrair dados de forma automatizada (scraping, crawling, bots, scripts) ou acessar o Serviço por meios diferentes da interface fornecida.',
  'Revender, alquilar, sublicenciar, redistribuir o explotar comercialmente el Servicio o su contenido sin autorización escrita.':
    'Revender, alugar, sublicenciar, redistribuir ou explorar comercialmente o Serviço ou o seu conteúdo sem autorização por escrito.',
  'Eludir, desactivar o interferir con medidas de seguridad, límites de plan, marcas de agua o controles de acceso.':
    'Burlar, desativar ou interferir em medidas de segurança, limites de plano, marcas d\'água ou controles de acesso.',
  'Usar el Servicio para desarrollar un producto o servicio competidor.':
    'Usar o Serviço para desenvolver um produto ou serviço concorrente.',
  'Sobrecargar la infraestructura o intentar acceder a cuentas o datos de otros usuarios.':
    'Sobrecarregar a infraestrutura ou tentar acessar contas ou dados de outros usuários.',
  '6. Cuentas y responsabilidad': '6. Contas e responsabilidade',
  'Sos responsable de la información que cargás, de mantener la confidencialidad de tus credenciales y de toda la actividad de tu cuenta. Los datos y análisis que generás son tuyos; nos autorizás a procesarlos para prestarte el Servicio.':
    'Você é responsável pelas informações que carrega, por manter a confidencialidade das suas credenciais e por toda a atividade da sua conta. Os dados e análises que você gera são seus; você nos autoriza a processá-los para prestar o Serviço.',
  '7. Planes y pagos': '7. Planos e pagamentos',
  'Los planes pagos se facturan de forma recurrente (mensual o anual) según el plan elegido, a través de los medios de pago habilitados (Mercado Pago para Argentina, PayPal para el resto del mundo). Podés cancelar la renovación en cualquier momento; el acceso continúa hasta el fin del período ya abonado. Los precios pueden actualizarse con aviso previo.':
    'Os planos pagos são cobrados de forma recorrente (mensal ou anual) conforme o plano escolhido, pelos meios de pagamento habilitados (Mercado Pago para a Argentina, PayPal para o resto do mundo). Você pode cancelar a renovação a qualquer momento; o acesso continua até o fim do período já pago. Os preços podem ser atualizados com aviso prévio.',
  // En Brasil el derecho del art. 49 del CDC se llama «direito de
  // arrependimento», que es además el nombre del botón que pide la
  // Resolución 424/2020 acá. Las dos oraciones usan la misma palabra.
  'Derecho de revocación.': 'Direito de arrependimento.',
  'Si contratás como consumidor, tenés derecho a revocar la contratación dentro de los *diez (10) días corridos* contados desde la contratación, sin expresar motivo y sin costo alguno (arts. 34 y siguientes de la Ley 24.240).':
    'Se você contrata como consumidor, tem direito a revogar a contratação dentro de *dez (10) dias corridos* contados desde a contratação, sem precisar justificar e sem nenhum custo (arts. 34 e seguintes da Ley 24.240).',
  'Para ejercerlo alcanza con escribir a *{correo}* desde el correo de tu cuenta, o usar el *botón de arrepentimiento*: devolvemos el importe por el mismo medio de pago.':
    'Para exercer esse direito basta escrever para *{correo}* desde o e-mail da sua conta, ou usar o *botão de arrependimento*: devolvemos o valor pelo mesmo meio de pagamento.',
  'La baja de la suscripción se puede pedir por la misma vía, sin trámite adicional ni necesidad de justificar.':
    'O cancelamento da assinatura pode ser pedido pela mesma via, sem trâmite adicional nem necessidade de justificar.',
  '8. Sin garantías y limitación de responsabilidad':
    '8. Sem garantias e limitação de responsabilidade',
  'El Servicio se provee «tal cual», sin garantías de exactitud. Los análisis, mediciones y cálculos son orientativos y no reemplazan un relevamiento profesional, una mensura oficial ni asesoramiento técnico o legal. En la máxima medida que permita la ley aplicable, no responderemos por decisiones tomadas en base a la información del Servicio ni por daños indirectos derivados de su uso.':
    'O Serviço é fornecido «como está», sem garantias de exatidão. As análises, medições e cálculos são orientativos e não substituem um levantamento profissional, um levantamento topográfico oficial nem assessoria técnica ou jurídica. Na máxima medida que a lei aplicável permita, não responderemos por decisões tomadas com base nas informações do Serviço nem por danos indiretos decorrentes do seu uso.',
  'Nada de este punto limita los derechos que te reconoce la Ley 24.240 de Defensa del Consumidor si contratás como consumidor: las cláusulas que desnaturalicen las obligaciones o limiten la responsabilidad por daños son inválidas, y acá se tienen por no escritas en lo que a vos respecta.':
    'Nada deste ponto limita os direitos que a Ley 24.240 de Defensa del Consumidor reconhece a você se contratar como consumidor: as cláusulas que desnaturalizem as obrigações ou limitem a responsabilidade por danos são inválidas, e aqui se têm por não escritas no que diz respeito a você.',
  '9. Cambios': '9. Mudanças',
  'Podemos actualizar estos Términos. Si el cambio es significativo, lo avisaremos por la plataforma o por correo. El uso continuado del Servicio implica la aceptación de la versión vigente.':
    'Podemos atualizar estes Termos. Se a mudança for significativa, vamos avisar pela plataforma ou por e-mail. O uso continuado do Serviço implica a aceitação da versão vigente.',
  '10. Ley aplicable y jurisdicción': '10. Lei aplicável e foro',
  'Estos Términos se rigen por las leyes de la República Argentina. Si contratás como consumidor, es competente el tribunal que corresponda a tu domicilio, y podés recurrir además al Servicio de Conciliación Previa en las Relaciones de Consumo (COPREC) y a la autoridad de defensa del consumidor de tu jurisdicción. En los demás casos, las partes se someten a los tribunales ordinarios de la Provincia de Córdoba.':
    'Estes Termos são regidos pelas leis da República Argentina. Se você contrata como consumidor, é competente o tribunal correspondente ao seu domicílio, e você pode recorrer também ao Servicio de Conciliación Previa en las Relaciones de Consumo (COPREC) e à autoridade de defesa do consumidor da sua jurisdição. Nos demais casos, as partes se submetem aos tribunais ordinários da Província de Córdoba.',
  '11. Contacto': '11. Contato',
  'Por cualquier consulta sobre estos Términos, escribinos a *{correo}*.':
    'Para qualquer dúvida sobre estes Termos, escreva para *{correo}*.',
  'Las traducciones de esta página son de referencia: la versión en castellano es la que rige.':
    'As traduções desta página são de referência: a versão em espanhol é a que vale.',

  // ── `/privacidad` ────────────────────────────────────────────────────────
  '1. Quién es responsable, y alcance': '1. Quem é o responsável, e alcance',
  'El *responsable del tratamiento* de tus datos, en los términos de la Ley 25.326 de Protección de los Datos Personales, es:':
    'O *responsável pelo tratamento* dos seus dados, nos termos da Ley 25.326 de Protección de los Datos Personales, é:',
  'Esta política explica qué datos trata *acequia* (el «Servicio»), la herramienta de diseño ecosistémico del territorio.':
    'Esta política explica que dados são tratados por *acequia* (o «Serviço»), a ferramenta de desenho ecossistêmico do território.',
  'Complementa la *política general de Arte y Tierra*, que cubre el sitio, la tienda y los canales de atención.':
    'Complementa a *política geral de Arte y Tierra*, que cobre o site, a loja e os canais de atendimento.',
  'Ante cualquier diferencia sobre el Servicio, manda esta.':
    'Em caso de qualquer diferença sobre o Serviço, vale esta.',
  '2. Qué datos guardamos': '2. Que dados guardamos',
  '*Cuenta:* tu correo electrónico y tu nombre. Si entrás con Google, recibimos esos mismos datos de tu perfil; nunca tu contraseña.':
    '*Conta:* o seu e-mail e o seu nome. Se você entra com o Google, recebemos esses mesmos dados do seu perfil; nunca a sua senha.',
  '*Tus proyectos:* las coordenadas de los mojones que marcás y todo lo que dibujás encima (zonas, sectores, caminos, pines, capas), junto con los resultados de los análisis que corrés sobre ese predio. Son tuyos: los guardamos para que puedas volver a abrirlos.':
    '*Os seus projetos:* as coordenadas dos marcos que você marca e tudo o que desenha em cima (zonas, setores, caminhos, pinos, camadas), junto com os resultados das análises que roda sobre essa propriedade. São seus: guardamos para que você possa voltar a abri-los.',
  '*Bitácora de campo:* la fecha, el lugar, la nota, las mediciones y las fotos que cargás de cada visita.':
    '*Caderno de campo:* a data, o lugar, a anotação, as medições e as fotos que você carrega de cada visita.',
  '*Avisos de lluvia por correo:* si los prendés, el punto del predio y desde cuántos milímetros avisarte, que se borran cuando los apagás; y qué avisos ya te mandamos.':
    '*Avisos de chuva por e-mail:* se você os ativa, o ponto da propriedade e a partir de quantos milímetros avisar, que são apagados quando você os desativa; e quais avisos já enviamos.',
  '*Plan y pagos:* qué plan tenés, desde cuándo y por qué medio. Los datos de tu tarjeta los procesan Mercado Pago o PayPal —*nosotros no los vemos ni los almacenamos*.':
    '*Plano e pagamentos:* qual plano você tem, desde quando e por qual meio. Os dados do seu cartão são processados por Mercado Pago ou PayPal —*nós não os vemos nem os armazenamos*.',
  '*Uso del Servicio:* registros técnicos y eventos mínimos —por ejemplo, que intentaste abrir una función que tu plan no incluye— para entender qué mejorar.':
    '*Uso do Serviço:* registros técnicos e eventos mínimos —por exemplo, que você tentou abrir uma função que o seu plano não inclui— para entender o que melhorar.',
  '3. La ubicación de tu terreno': '3. A localização do seu terreno',
  'Las coordenadas de un predio son un dato sensible: pueden identificar dónde vivís o trabajás. Por eso:':
    'As coordenadas de uma propriedade são um dado sensível: podem identificar onde você mora ou trabalha. Por isso:',
  'Tus proyectos son *privados por defecto*. Nadie más que vos los ve.':
    'Os seus projetos são *privados por padrão*. Ninguém além de você os vê.',
  'Sólo se vuelven accesibles si vos generás un *enlace de informe compartido*. Ese enlace lleva un identificador aleatorio y no adivinable, y podés dejar de publicarlo cuando quieras.':
    'Só ficam acessíveis se você gerar um *link de relatório compartilhado*. Esse link leva um identificador aleatório e não adivinhável, e você pode parar de publicá-lo quando quiser.',
  '*No vendemos ni cedemos* las coordenadas de tu predio a terceros, ni las usamos para publicidad.':
    '*Não vendemos nem cedemos* as coordenadas da sua propriedade a terceiros, nem as usamos para publicidade.',
  'Si usás «{boton}», el navegador te pide permiso y la posición se usa sólo para centrar el mapa en ese momento.':
    'Se você usa «{boton}», o navegador pede permissão e a posição é usada só para centralizar o mapa naquele momento.',
  // El nombre del botón pasa por el traductor con su propia clave, la misma
  // que va a usar `MojonForm.tsx` cuando se traduzca: hasta ese día el botón
  // dice «Mi ubicación» y la política dice «Minha localização», y el día que
  // se traduzca quedan iguales sin que nadie toque esta oración. Nombrarlo
  // con el castellano pegado adentro de la frase sería lo contrario: queda
  // bien hoy y mal para siempre.
  'Mi ubicación': 'Minha localização',
  '4. Servicios externos de datos': '4. Serviços externos de dados',
  'Para analizar tu predio, el Servicio consulta fuentes públicas de datos abiertos (clima, relieve, suelo, cobertura, biodiversidad, mapas base). Esas consultas se hacen *desde nuestros servidores*, no desde tu navegador, y viajan sólo las coordenadas del área a analizar: nunca tu nombre, tu correo ni el nombre de tu proyecto. Los resultados se guardan en una caché propia para no repetir pedidos.':
    'Para analisar a sua propriedade, o Serviço consulta fontes públicas de dados abertos (clima, relevo, solo, cobertura, biodiversidade, mapas base). Essas consultas são feitas *dos nossos servidores*, não do seu navegador, e viajam só as coordenadas da área a analisar: nunca o seu nome, o seu e-mail nem o nome do seu projeto. Os resultados são guardados em um cache próprio para não repetir pedidos.',
  '5. Con quién los compartimos': '5. Com quem os compartilhamos',
  'Con nadie, salvo los proveedores necesarios para que el Servicio funcione: Supabase (base de datos y autenticación), Vercel (alojamiento), Resend (envío de correos), Anthropic (el asistente) y las plataformas de pago mencionadas. Cada uno trata los datos por nuestra cuenta y bajo sus propias obligaciones de seguridad. También podríamos compartirlos si nos lo exige una autoridad competente.':
    'Com ninguém, salvo os fornecedores necessários para que o Serviço funcione: Supabase (banco de dados e autenticação), Vercel (hospedagem), Resend (envio de e-mails), Anthropic (o assistente) e as plataformas de pagamento mencionadas. Cada um trata os dados por nossa conta e sob as suas próprias obrigações de segurança. Também poderíamos compartilhá-los se uma autoridade competente nos exigir.',
  'Cuando le preguntás algo al asistente, a Anthropic le llegan tu pregunta, el nombre del proyecto, los resultados de los análisis y lo que anotaste en la bitácora. No le mandamos tu nombre, tu correo, las coordenadas del predio ni las fotos.':
    'Quando você pergunta algo ao assistente, a Anthropic recebe a sua pergunta, o nome do projeto, os resultados das análises e o que você anotou no caderno de campo. Não enviamos o seu nome, o seu e-mail, as coordenadas da propriedade nem as fotos.',
  '6. Cuánto los conservamos': '6. Por quanto tempo os conservamos',
  'Mientras tengas la cuenta activa. Si la cerrás, borramos tus proyectos y tus datos personales, salvo los registros contables de pagos que la ley nos obliga a conservar.':
    'Enquanto você tiver a conta ativa. Se você a encerrar, apagamos os seus projetos e os seus dados pessoais, salvo os registros contábeis de pagamentos que a lei nos obriga a conservar.',
  '7. Tus derechos': '7. Os seus direitos',
  'Podés pedirnos acceder, rectificar, actualizar o eliminar tus datos, y llevarte tus proyectos (el Servicio ya exporta a GeoJSON, KML, GPX y DXF según tu plan).':
    'Você pode nos pedir para acessar, retificar, atualizar ou excluir os seus dados, e levar os seus projetos (o Serviço já exporta para GeoJSON, KML, GPX e DXF conforme o seu plano).',
  'Escribinos a *{correo}* y respondemos dentro de los plazos legales: *diez (10) días corridos* para el acceso y *cinco (5) días hábiles* para la rectificación o supresión.':
    'Escreva para *{correo}* e respondemos dentro dos prazos legais: *dez (10) dias corridos* para o acesso e *cinco (5) dias úteis* para a retificação ou supressão.',
  'Si considerás que no cumplimos, podés reclamar ante la *Agencia de Acceso a la Información Pública*, que es el órgano de control de la Ley 25.326.':
    'Se você considerar que não cumprimos, pode reclamar junto à *Agencia de Acceso a la Información Pública*, que é o órgão de controle da Ley 25.326.',
  '8. Menores de edad': '8. Menores de idade',
  'El Servicio no está dirigido a menores de 16 años y no recopilamos sus datos a sabiendas. Si detectás que ocurrió, avisanos y los eliminamos.':
    'O Serviço não é dirigido a menores de 16 anos e não coletamos os seus dados conscientemente. Se você perceber que isso aconteceu, avise e os excluímos.',
  'Si cambiamos esta política, actualizamos la fecha de arriba y, cuando el cambio sea relevante, te avisamos por correo o dentro de la aplicación.':
    'Se mudarmos esta política, atualizamos a data de cima e, quando a mudança for relevante, avisamos por e-mail ou dentro do aplicativo.',
  '10. Contacto': '10. Contato',
  'Por cualquier consulta sobre tus datos, escribinos a *{correo}*.':
    'Para qualquer dúvida sobre os seus dados, escreva para *{correo}*.',

  // ── `/arrepentimiento` ───────────────────────────────────────────────────
  'Revocá la contratación de acequia dentro de los diez días corridos, sin expresar motivo y sin costo.':
    'Revogue a contratação de acequia dentro de dez dias corridos, sem precisar justificar e sem custo.',
  // El asunto y el cuerpo del correo que el botón redacta. Es texto que el
  // usuario manda, no texto que lee, y se traduce igual: quien escribe en
  // portugués espera que el borrador salga en portugués.
  'Botón de arrepentimiento — revocación de la contratación':
    'Botão de arrependimento — revogação da contratação',
  'Quiero revocar la contratación de acequia dentro del plazo de diez (10) días corridos previsto en el art. 34 de la Ley 24.240.':
    'Quero revogar a contratação de acequia dentro do prazo de dez (10) dias corridos previsto no art. 34 da Ley 24.240.',
  'Correo de mi cuenta:': 'E-mail da minha conta:',
  'Plan contratado:': 'Plano contratado:',
  'Fecha de contratación:': 'Data da contratação:',
  'Pido la baja de la suscripción y la devolución del importe abonado por el mismo medio de pago.':
    'Peço o cancelamento da assinatura e a devolução do valor pago pelo mesmo meio de pagamento.',
  'Art. 34 de la Ley 24.240 · Resolución 424/2020':
    'Art. 34 da Ley 24.240 · Resolución 424/2020',
  'Si contrataste un plan pago de *acequia* como consumidor, podés *revocar la contratación dentro de los diez (10) días corridos* contados desde que la hiciste, *sin expresar motivo y sin costo alguno*.':
    'Se você contratou um plano pago de *acequia* como consumidor, pode *revogar a contratação dentro de dez (10) dias corridos* contados desde que a fez, *sem precisar justificar e sem nenhum custo*.',
  'Te devolvemos el importe por el mismo medio de pago con el que pagaste.':
    'Devolvemos o valor pelo mesmo meio de pagamento com que você pagou.',
  'Pasados esos diez días también podés dar de baja la suscripción cuando quieras: no hay permanencia. En ese caso no hay devolución del período ya abonado, el acceso sigue hasta que termine y después tu cuenta vuelve al plan Semilla, con tus proyectos intactos.':
    'Passados esses dez dias você também pode cancelar a assinatura quando quiser: não há fidelidade. Nesse caso não há devolução do período já pago, o acesso segue até terminar e depois a sua conta volta ao plano Semilla, com os seus projetos intactos.',
  'Cómo lo hacés': 'Como fazer',
  'Quiero arrepentirme': 'Quero me arrepender',
  'El botón te abre un correo ya redactado a *{correo}*.':
    'O botão abre um e-mail já redigido para *{correo}*.',
  'Mandalo desde la casilla de tu cuenta y listo: no hace falta llamar, ni justificar, ni completar ningún otro trámite. Si preferís, escribinos vos mismo a esa dirección diciendo que te arrepentís; alcanza con eso.':
    'Mande do e-mail da sua conta e pronto: não é preciso ligar, nem justificar, nem preencher nenhum outro trâmite. Se preferir, escreva você mesmo para esse endereço dizendo que se arrependeu; basta isso.',
  'Para *cancelar la renovación* sin pedir devolución, lo más rápido es hacerlo vos en *tu cuenta*, en un clic.':
    'Para *cancelar a renovação* sem pedir devolução, o mais rápido é fazer você mesmo na *sua conta*, em um clique.',
  'Qué pasa después': 'O que acontece depois',
  'Te confirmamos la recepción del pedido por correo.':
    'Confirmamos o recebimento do pedido por e-mail.',
  'Damos de baja la suscripción y pedimos la devolución a Mercado Pago o a PayPal, según cómo hayas pagado. El plazo de acreditación lo pone esa plataforma, no nosotros.':
    'Cancelamos a assinatura e pedimos a devolução ao Mercado Pago ou ao PayPal, conforme como você pagou. O prazo de crédito é definido por essa plataforma, não por nós.',
  'Tu cuenta vuelve al plan Semilla y tus proyectos siguen ahí. Si además querés que borremos tus datos, decínoslo en el mismo correo.':
    'A sua conta volta ao plano Semilla e os seus projetos seguem ali. Se além disso você quiser que apaguemos os seus dados, diga no mesmo e-mail.',
  'Quién recibe el pedido': 'Quem recebe o pedido',

  // ── `components/IdentificacionProveedor.tsx` ─────────────────────────────
  //
  // «CUIT» es el nombre del identificador fiscal argentino: no se traduce,
  // igual que las normas.
  'Razón social:': 'Razão social:',
  'Titular:': 'Titular:',
  'Nombre comercial:': 'Nome comercial:',
  'CUIT:': 'CUIT:',
  'Domicilio:': 'Endereço:',
  'Correo electrónico:': 'E-mail:',

  // ─── 2d-38a · la planilla de replanteo ─────────────────────────
  //
  // El papel que va al lado del plano, para las cuatro obras que acequia
  // replantea. El vocabulario de la locación de obra en Brasil no es el del
  // castellano y conviene dejarlo anotado: replantear es **locar**, la rasante
  // es el **greide**, el relleno es **aterro**, el mojón de referencia es el
  // **marco**, el coronamiento de un muro es el **coroamento**, el estribo es
  // la **ombreira**, el asentamiento es el **recalque**, la zanja de anclaje es
  // la **trincheira de vedação** y el poste de un alambrado es el **mourão**.
  // «Progresiva» se traduce **progressiva** y no «estaca», que en portugués
  // —igual que en castellano— ya es la estaca que se clava.
  //
  // Las citas de TR-62, AH-590, CPS 378 y el EFH van en inglés, tal cual: una
  // cita traducida deja de poder buscarse.

  // El renderizador de la planilla
  '{largo} m de eje · estacas cada {paso} m · {cuantas} estaciones':
    '{largo} m de eixo · estacas a cada {paso} m · {cuantas} estações',
  'Qué manda: el dato o la norma': 'Quem manda: o dado ou a norma',
  'Pide la norma': 'A norma pede',
  'Trae el dato': 'O dado traz',
  'Razón': 'Razão',
  'Lo que se entrega con la planilla': 'O que se entrega junto com a planilha',
  'Mojones de referencia ({cuantos})': 'Marcos de referência ({cuantos})',
  'Se clavan a ras de suelo antes de empezar y toda la planilla se lee contra ellos. Por eso no hace falta ninguna cota absoluta: una altura sobre un mojón es una resta, y en una resta el error común del modelo de elevación se cancela entero.':
    'São cravados rentes ao solo antes de começar e toda a planilha é lida contra eles. Por isso não faz falta nenhuma cota absoluta: uma altura sobre um marco é uma subtração, e numa subtração o erro comum do modelo de elevação se cancela inteiro.',
  'Se muestran las primeras {cuantas} estaciones —hasta la progresiva {hasta}— y quedan {faltan} más. El CSV las trae todas; en el terreno se replantea por tramos, reponiendo el mojón de referencia.':
    'Aparecem as primeiras {cuantas} estações —até a progressiva {hasta}— e faltam outras {faltan}. O CSV traz todas; no terreno a locação é feita por trechos, repondo o marco de referência.',
  // Tres abreviaturas de cabecera que en portugués se escriben igual.
  'Progr.': 'Progr.',
  'Cota gab.': 'Cota gab.',
  'Mira': 'Mira',
  'Qué hay': 'O que há',
  'Δ mojón': 'Δ marco',
  'Corte/rell.': 'Corte/aterro',
  'Las dos últimas columnas van vacías a propósito: se llenan en el campo con el nivel. La cota de gabinete es la del modelo de elevación y está para ubicarse, no para replantear.':
    'As duas últimas colunas vão vazias de propósito: são preenchidas no campo com o nível. A cota de gabinete é a do modelo de elevação e serve para se situar, não para locar.',
  'La columna Δ es la cota de diseño menos la del mojón, y es la que se usa para sacar la varilla de rasante.':
    'A coluna Δ é a cota de projeto menos a do marco, e é com ela que se tira a régua de greide.',
  'Cómo se llena, según la norma': 'Como se preenche, segundo a norma',

  // Las notas de campo
  'Izquierda y derecha se leen caminando en el sentido en que CRECE la progresiva, no mirando aguas abajo: es la convención explícita de TR-62 para secciones, estacas de talud y notas, y es distinta de la que se usa para las márgenes de un arroyo.':
    'Esquerda e direita se leem caminhando no sentido em que a progressiva CRESCE, não olhando para jusante: é a convenção explícita da TR-62 para seções, estacas de talude e anotações, e é diferente da que se usa para as margens de um córrego.',
  'Para sacar el corte o el relleno no hace falta convertir ninguna lectura a cota. Se cala el nivel donde convenga, se lee la mira sobre el mojón de referencia, y la varilla de rasante de cada estación es esa lectura menos la columna «altura sobre el mojón». Después, varilla menos lectura en la estación: si da positivo es corte, si da negativo es relleno (TR-62).':
    'Para tirar o corte ou o aterro não é preciso converter nenhuma leitura em cota. Instala-se o nível onde convier, lê-se a mira sobre o marco de referência, e a régua de greide de cada estação é essa leitura menos a coluna «altura sobre o marco». Depois, régua menos leitura na estação: se der positivo é corte, se der negativo é aterro (TR-62).',
  'Toda estaca de construcción se marca con la cota terminada: «All construction stakes should be set and marked to show finish elevation» (TR-62).':
    'Toda estaca de construção é marcada com a cota acabada: «All construction stakes should be set and marked to show finish elevation» (TR-62).',
  'El replanteo va antes de que entre la máquina, no en paralelo: «Each job must be adequately and clearly staked before construction is started» (AH-590).':
    'A locação vem antes de a máquina entrar, não em paralelo: «Each job must be adequately and clearly staked before construction is started» (AH-590).',
  'Las anotaciones apretadas producen errores. TR-62 lo dice así: «Crowded notes are difficult to read and can cause errors». Si la planilla no alcanza, se sigue en otra hoja con el número de página.':
    'Anotações apertadas produzem erros. A TR-62 diz assim: «Crowded notes are difficult to read and can cause errors». Se a planilha não bastar, segue-se em outra folha com o número da página.',
  'La humedad del relleno se controla con la mano y no hace falta laboratorio: la especificación de terraplén dice que, bien amasado, «the soil will form a ball which does not readily separate and will not extrude out of the hand when squeezed tightly». Si está muy seco se moja por aspersión; si está muy mojado se espera a que seque. Las dos salidas no son simétricas, y eso decide el calendario de la obra (ver `etapas.ts`).':
    'A umidade do aterro se controla com a mão e não precisa de laboratório: a especificação de aterro diz que, bem amassado, «the soil will form a ball which does not readily separate and will not extrude out of the hand when squeezed tightly». Se estiver muito seco, molha-se por aspersão; se estiver muito molhado, espera-se secar. As duas saídas não são simétricas, e é isso que decide o calendário da obra (ver `etapas.ts`).',

  // El armado genérico
  'Se pidieron estacas cada {pedido} m y la planilla las puso cada {puesto} m: AH-590 fija el intervalo en 100 pies o menos, y es un máximo, no una sugerencia.':
    'Foram pedidas estacas a cada {pedido} m e a planilha as colocou a cada {puesto} m: a AH-590 fixa o intervalo em 100 pés ou menos, e é um máximo, não uma sugestão.',
  'Sin ese número no se puede comparar el dato con la precisión que pide la norma, así que las cotas de terreno van como referencia de gabinete y se llenan en el campo.':
    'Sem esse número não dá para comparar o dado com a precisão que a norma pede, então as cotas de terreno vão como referência de gabinete e são preenchidas no campo.',
  'La norma de campo pide anotar esta cota al {pedida} cm y el modelo de elevación la trae con {disponible} cm de incertidumbre punto a punto: {razon} veces más gruesa. Las progresivas, los mojones y la rasante de diseño son geometría y valen; la columna de cota de terreno se llena con el nivel.':
    'A norma de campo pede anotar esta cota em {pedida} cm e o modelo de elevação a traz com {disponible} cm de incerteza ponto a ponto: {razon} vezes mais grosseira. As progressivas, os marcos e o greide de projeto são geometria e valem; a coluna de cota de terreno é preenchida com o nível.',
  'El modelo de elevación trae la cota con {disponible} cm de incertidumbre punto a punto, por debajo de los {pedida} cm que pide la norma: acá manda la norma y la cota se imprime con su precisión.':
    'O modelo de elevação traz a cota com {disponible} cm de incerteza ponto a ponto, abaixo dos {pedida} cm que a norma pede: aqui quem manda é a norma e a cota sai impressa com a precisão dela.',
  'Esta planilla NO es un relevamiento: es la lista de dónde ir a medir. La cota de terreno que trae el modelo de elevación es {razon} veces más gruesa que la precisión con la que la norma pide anotarla.':
    'Esta planilha NÃO é um levantamento: é a lista de onde ir medir. A cota de terreno que o modelo de elevação traz é {razon} vezes mais grosseira que a precisão com que a norma pede anotá-la.',
  '{mojon} en {progresiva}': '{mojon} na {progresiva}',
  'Fin del eje': 'Fim do eixo',
  'Quiebre del terreno: {desvio} cm respecto de la recta entre estaciones':
    'Quebra do terreno: {desvio} cm em relação à reta entre estações',
  'Sin rasante de diseño la planilla sale con las progresivas y los mojones y sin corte ni relleno: es la planilla del relevamiento, no la del replanteo.':
    'Sem greide de projeto a planilha sai com as progressivas e os marcos e sem corte nem aterro: é a planilha do levantamento, não a da locação.',
  'El eje llegó sin cotas de terreno, así que la columna va vacía para llenar en el campo.':
    'O eixo chegou sem cotas de terreno, então a coluna vai vazia para preencher no campo.',

  // El cierre perimetral
  'Cierre perimetral': 'Cerca perimetral',
  'Mojón {n} — conjunto de esquina arriostrado':
    'Marco {n} — conjunto de canto escorado',
  'Los postes van cada {sep} m como MÁXIMO, no exactamente: la especificación de alambrados dice «spacing may need to be narrower depending on terrain and pressure from livestock». En un quiebre de pendiente el poste va en el quiebre.':
    'Os mourões vão a cada {sep} m no MÁXIMO, não exatamente: a especificação de cercas diz «spacing may need to be narrower depending on terrain and pressure from livestock». Numa quebra de declive o mourão vai na quebra.',
  'La separación de postes de este cierre ({sep} m) supera el tope de replanteo de 30,48 m, así que cada claro se partió en {estaciones} estaciones de {intervalo} m: el poste va cada {estaciones} renglones y las intermedias son para controlar la línea. Un poste sostiene el alambre y una estaca controla la traza: son dos topes publicados que miden cosas distintas.':
    'O espaçamento de mourões desta cerca ({sep} m) passa do limite de locação de 30,48 m, então cada vão foi dividido em {estaciones} estações de {intervalo} m: o mourão vai a cada {estaciones} linhas e as intermediárias servem para controlar o alinhamento. Um mourão sustenta o arame e uma estaca controla o traçado: são dois limites publicados que medem coisas diferentes.',
  'Cada mojón del polígono es un conjunto de esquina arriostrado y no un poste de línea: la especificación define las esquinas como «braces located where there are changes in fence direction due to slope and alignment changes», y aclara que si un arriostramiento falla se pierde la tensión de todo el hilo.':
    'Cada marco do polígono é um conjunto de canto escorado e não um mourão de linha: a especificação define os cantos como «braces located where there are changes in fence direction due to slope and alignment changes», e esclarece que se uma escora falha perde-se a tensão do fio inteiro.',

  // El corrimiento de una traza de nivel
  'Sin pendiente del terreno no se puede decir cuánto se corre una traza de nivel, y no porque falte el dato: sobre un plano horizontal una curva de nivel no tiene posición definida. Es el caso en el que el plano no sirve para ubicar nada a una cota y lo que ubica es el nivel.':
    'Sem declive do terreno não dá para dizer quanto um traçado de nível se desloca, e não por falta de dado: sobre um plano horizontal uma curva de nível não tem posição definida. É o caso em que a planta não serve para situar nada numa cota e quem situa é o nível.',
  'Con {u} cm de incertidumbre vertical punto a punto y una pendiente del {pendiente} %, una curva de nivel leída de este modelo puede estar hasta {corrimiento} m corrida ladera arriba o ladera abajo respecto de donde la imprime el plano. No es un error del dibujo: es la pendiente convirtiendo el error vertical del modelo en error horizontal. El plano dice por dónde pasa la curva; el nivel dice dónde.':
    'Com {u} cm de incerteza vertical ponto a ponto e um declive de {pendiente} %, uma curva de nível lida deste modelo pode estar até {corrimiento} m deslocada encosta acima ou encosta abaixo em relação a onde a planta a imprime. Não é um erro do desenho: é o declive convertendo o erro vertical do modelo em erro horizontal. A planta diz por onde a curva passa; o nível diz onde.',

  // El muro de la represa
  'Muro de represa — eje del coronamiento':
    'Barragem — eixo do coroamento',
  'Eje del vertedero principal — estribo {estribo} · arranque del eje del muro':
    'Eixo do vertedouro principal — ombreira {estribo} · início do eixo da barragem',
  'Eje del vertedero principal — estribo {estribo} · fin del eje del muro':
    'Eixo do vertedouro principal — ombreira {estribo} · fim do eixo da barragem',
  'columna Δ menos la lectura de mira en esa estación, las dos respecto del mismo mojón':
    'coluna Δ menos a leitura de mira nessa estação, as duas em relação ao mesmo marco',
  'columna Δ menos la lectura de mira en esa estación, las dos respecto del mismo mojón; el Δ ya trae el sobrealto por asentamiento de {sobrealto} m':
    'coluna Δ menos a leitura de mira nessa estação, as duas em relação ao mesmo marco; o Δ já traz a sobre-elevação por recalque de {sobrealto} m',
  'sin cota de coronamiento no se puede imprimir':
    'sem cota de coroamento não dá para imprimir',
  '{diseno} m de proyecto · se construye a {construida} m':
    '{diseno} m de projeto · constrói-se a {construida} m',
  '{interno}:1 aguas arriba · {externo}:1 aguas abajo':
    '{interno}:1 a montante · {externo}:1 a jusante',
  'cota {cota} m — falta la cota del mojón M1 para darla relativa':
    'cota {cota} m — falta a cota do marco M1 para dá-la relativa',
  '{prof} m de profundidad por {fondo} m de fondo':
    '{prof} m de profundidade por {fondo} m de fundo',
  'se retiran pasto, piedras y suelo vegetal de toda la huella del terraplén, y el suelo vegetal se acopia en el sitio para devolverlo después sobre el talud externo (AH-590)':
    'retiram-se capim, pedras e solo vegetal de toda a área de apoio do aterro, e o solo vegetal fica estocado no local para devolvê-lo depois sobre o talude externo (AH-590)',
  'La corona se replantea a la cota CONSTRUIDA, que es más alta que la de proyecto: el terraplén asienta. TR-62 lo pone en la primera línea de lo que se entrega —«design height plus allowance for settlement»— y AH-590 aplica el mismo sobrealto al cómputo del volumen.':
    'O coroamento é locado na cota CONSTRUÍDA, que é mais alta que a de projeto: o aterro recalca. A TR-62 põe isso na primeira linha do que se entrega —«design height plus allowance for settlement»— e a AH-590 aplica a mesma sobre-elevação ao cômputo do volume.',
  'Esta planilla trae el eje del coronamiento y nada más. Las estacas de talud —el pie del terraplén de cada lado— salen de la sección y no de la progresiva: TR-62 las enumera aparte («slope (toe of slope or edge of cut) and offset reference stakes»), y su posición depende del talud y de la altura de esa estación.':
    'Esta planilha traz o eixo do coroamento e mais nada. As estacas de talude —o pé do aterro de cada lado— saem da seção e não da progressiva: a TR-62 as enumera à parte («slope (toe of slope or edge of cut) and offset reference stakes»), e sua posição depende do talude e da altura daquela estação.',
  'La progresiva del eje del vertedero va marcada en el terreno antes de mover tierra: CPS 378 pide «show stations of intersections of principal and auxiliary spillway centerlines» y «establish stationing ground control» en el mismo renglón.':
    'A progressiva do eixo do vertedouro fica marcada no terreno antes de mover terra: a CPS 378 pede «show stations of intersections of principal and auxiliary spillway centerlines» e «establish stationing ground control» na mesma linha.',
  'Sin cota de coronamiento no hay altura de relleno por estación, que es el primer renglón de lo que la norma pide entregar. Elegí el lado del muro y el nivel de agua para que el cálculo la devuelva.':
    'Sem cota de coroamento não há altura de aterro por estação, que é a primeira linha do que a norma pede entregar. Escolha o lado da barragem e o nível de água para que o cálculo a devolva.',
  'El muro se dimensionó con {dimensionado} m de coronamiento y el eje dibujado mide {dibujado} m. Esta planilla replantea el eje dibujado, que es el que existe en el terreno: si el largo de proyecto es el otro, el volumen y el replanteo están hablando de dos muros distintos.':
    'A barragem foi dimensionada com {dimensionado} m de coroamento e o eixo desenhado mede {dibujado} m. Esta planilha loca o eixo desenhado, que é o que existe no terreno: se o comprimento de projeto for o outro, o volume e a locação estão falando de duas barragens diferentes.',
  'Sin perfil del terreno bajo el eje la planilla sale con las progresivas y los mojones, y la altura de relleno queda sin número: la altura de cada estación es la corona menos el terreno, y el terreno falta.':
    'Sem perfil do terreno sob o eixo a planilha sai com as progressivas e os marcos, e a altura de aterro fica sem número: a altura de cada estação é o coroamento menos o terreno, e o terreno falta.',

  // El swale
  'Swale en la cota {cota} m': 'Swale na cota {cota} m',
  '−{prof} m, igual en toda la traza (zanja a nivel)':
    '−{prof} m, igual em todo o traçado (vala em nível)',
  '0 %. El redondeo de la anotación ya puede meter {estructura} % entre estacas; con la precisión de movimiento de suelo serían {tierra} %.':
    '0 %. O arredondamento da anotação já pode meter {estructura} % entre estacas; com a precisão de movimento de terra seriam {tierra} %.',
  'La zanja va A NIVEL en toda su traza, y eso es lo que se controla: la altura sobre el mojón es la misma en todas las estaciones. Si una estación da distinto, lo que está corrido es la traza, no la profundidad.':
    'A vala vai EM NÍVEL em todo o seu traçado, e é isso que se controla: a altura sobre o marco é a mesma em todas as estações. Se uma estação der diferente, o que está deslocado é o traçado, não a profundidade.',
  'El nivel de manguera alcanza y es lo que conviene: toda la planilla se lee contra el mojón de referencia, así que no hace falta ninguna cota absoluta ni ningún instrumento calado.':
    'O nível de mangueira basta e é o que convém: toda a planilha é lida contra o marco de referência, então não faz falta nenhuma cota absoluta nem nenhum instrumento estacionado.',
  'Si la traza cruza un camino, una alcantarilla, un alambrado o una zanja existente, esa progresiva se mide y se anota aunque no caiga en una estación: «Stations should always be measured and recorded at all important points along the profile line» (EFH cap. 1).':
    'Se o traçado cruza uma estrada, um bueiro, uma cerca ou uma vala existente, essa progressiva é medida e anotada mesmo que não caia numa estação: «Stations should always be measured and recorded at all important points along the profile line» (EFH cap. 1).',
  'Sin profundidad de proyecto la planilla sale con las progresivas y los mojones y sin cota de fondo: dimensioná la sección para que la zanja tenga rasante.':
    'Sem profundidade de projeto a planilha sai com as progressivas e os marcos e sem cota de fundo: dimensione a seção para que a vala tenha greide.',
  'Las cotas de esta planilla son la cota de la curva de nivel sobre la que se trazó el swale ({cota} m), no una medición: por construcción el eje entero está a una sola cota. Los quiebres del terreno no pueden aparecer acá, los va a encontrar el que camine la traza con el nivel.':
    'As cotas desta planilha são a cota da curva de nível sobre a qual o swale foi traçado ({cota} m), não uma medição: por construção o eixo inteiro está numa cota só. As quebras do terreno não podem aparecer aqui, vai encontrá-las quem caminhar o traçado com o nível.',
  'Para esta zanja: la traza dice por dónde va, y el nivel dice dónde.':
    'Para esta vala: o traçado diz por onde ela vai, e o nível diz onde.',
  'Para esta zanja: la ubica el nivel, no el plano.':
    'Para esta vala: quem a situa é o nível, não a planta.',

  // La directriz del patrón keyline
  'Directriz del patrón keyline': 'Diretriz do padrão keyline',
  '{esp} m, paralelas a esta directriz': '{esp} m, paralelas a esta diretriz',
  '{deriva} % a lo largo de la línea': '{deriva} % ao longo da linha',
  '{giro}° · {cerrados} vértice(s) de la directriz lo pasan y hay que redondearlos en el terreno':
    '{giro}° · {cerrados} vértice(s) da diretriz passam disso e precisam ser arredondados no terreno',
  '{giro}° · ningún vértice de la directriz lo pasa':
    '{giro}° · nenhum vértice da diretriz passa disso',
  'Esta planilla no lleva cota de diseño y no le falta nada: un surco del patrón sigue el terreno con la deriva que el método busca, así que no hay rasante que replantear. Lo que se replantea es la traza, y de la directriz salen todas las demás líneas por paralelismo.':
    'Esta planilha não leva cota de projeto e não lhe falta nada: um sulco do padrão segue o terreno com a deriva que o método busca, então não há greide a locar. O que se loca é o traçado, e da diretriz saem todas as demais linhas por paralelismo.',
  '{cerrados} vértice(s) de la directriz piden un giro mayor a {giro}°, que es más de lo que la mayoría de los tractores puede trazar. En el terreno hay que redondearlos, y redondear un vértice cambia la pendiente de las líneas que salen de él: conviene revisar el patrón antes de marcar la directriz, no después.':
    '{cerrados} vértice(s) da diretriz pedem uma curva maior que {giro}°, que é mais do que a maioria dos tratores consegue traçar. No terreno é preciso arredondá-los, e arredondar um vértice muda o declive das linhas que saem dele: convém revisar o padrão antes de marcar a diretriz, não depois.',
  'La directriz es la única línea que se replantea. Las demás salen de ella por paralelismo con el ancho del implemento, y por eso un error en la directriz se copia en todo el lote: vale la pena medirla dos veces.':
    'A diretriz é a única linha que se loca. As demais saem dela por paralelismo com a largura do implemento, e por isso um erro na diretriz se copia no talhão inteiro: vale a pena medi-la duas vezes.',
  'Las progresivas de esta planilla se marcan con algo que sobreviva a la labor —estaca, mojón a ras de suelo o par de referencias fuera del lote—, porque la directriz se vuelve a usar cada temporada.':
    'As progressivas desta planilha se marcam com algo que sobreviva ao preparo do solo —estaca, marco rente ao solo ou par de referências fora do talhão—, porque a diretriz volta a ser usada a cada safra.',

  // Los rótulos de la lista de entrega
  'Altura de relleno en cada estación': 'Altura de aterro em cada estação',
  'Corona de proyecto contra corona construida':
    'Coroamento de projeto contra coroamento construído',
  'Ancho de coronamiento': 'Largura do coroamento',
  'Taludes (H:1V)': 'Taludes (H:1V)',
  'Cresta del vertedero respecto del mojón M1':
    'Crista do vertedouro em relação ao marco M1',
  'Zanja de anclaje, bajo todo el eje':
    'Trincheira de vedação, sob todo o eixo',
  'Preparación del sitio': 'Preparação do local',
  'Fondo de la zanja respecto del mojón':
    'Fundo da vala em relação ao marco',
  'Ancho de fondo': 'Largura de fundo',
  'Talud de las paredes (H:1V)': 'Talude das paredes (H:1V)',
  'Ancho de boca': 'Largura de boca',
  'Pendiente admitida a lo largo de la zanja':
    'Declive admitido ao longo da vala',
  'Separación entre líneas': 'Espaçamento entre linhas',
  'Franja de maniobra libre en el borde':
    'Faixa de manobra livre na borda',
  'Orientación general de la directriz': 'Orientação geral da diretriz',
  'Deriva media del surco': 'Deriva média do sulco',
  'Giro máximo en un vértice': 'Curva máxima num vértice',

  // El propósito del relevamiento, que TR-62 exige en el encabezado
  'Relevamiento de diseño': 'Levantamento de projeto',
  'Replanteo de construcción': 'Locação de construção',
  'Verificación de obra construida': 'Verificação de obra construída',

  // Las cabeceras del CSV que se baja
  'Práctica': 'Prática',
  'Propósito': 'Propósito',
  'Fecha': 'Data',
  'Responsable': 'Responsável',
  'Largo del eje (m)': 'Comprimento do eixo (m)',
  'Intervalo entre estacas (m)': 'Intervalo entre estacas (m)',
  'Precisión que pide la norma (m)': 'Precisão que a norma pede (m)',
  'Incertidumbre del modelo de elevación (m)':
    'Incerteza do modelo de elevação (m)',
  'Progresiva': 'Progressiva',
  'Progresiva (m)': 'Progressiva (m)',
  'Altura sobre el mojón (m)': 'Altura sobre o marco (m)',
  'Cota de gabinete (m)': 'Cota de gabinete (m)',
  'Lectura de mira (m)': 'Leitura de mira (m)',
  'Corte (+) / relleno (-) (m)': 'Corte (+) / aterro (-) (m)',
  'Cómo se llena': 'Como se preenche',
  'Avisos': 'Avisos',

  // ─── 2d-38b · la lista de materiales ─────────────────────────
  //
  // La segunda hoja de papel. El vocabulario del alambrado y del movimiento de
  // tierra en Brasil: el poste es el **mourão**, la varilla es el **balancim**,
  // el claro es el **vão**, el alambre de púa es el **arame farpado**, el
  // terraplén es el **aterro**, el destape es la **decapagem**, el préstamo es
  // el **empréstimo**, la zanja de anclaje es la **trincheira de vedação**, la
  // escollera es el **enrocamento** y el camellón es el **camalhão**. Una
  // jornada de yunta es una **diária de junta de bois**.
  //
  // Las normas y las citas van como se publicaron: ASTM A 116, AH-590 y los
  // párrafos en inglés de la especificación se nombran como se llaman.

  // El margen publicado
  'Lo que tiene que HABER disponible en el préstamo, no lo que queda en la obra: contracción por compactación más el material que al abrirlo resulta inservible más el desperdicio.':
    'O que TEM QUE HAVER disponível no empréstimo, não o que fica na obra: contração por compactação mais o material que ao ser aberto se revela imprestável mais a perda.',
  'Contracción del banco al compactarse.': 'Contração do material de corte ao ser compactado.',

  // La separación de postes
  'La tabla no da la columna pedida para este cierre (dice N/A), así que se usa la otra: {pies} pies.':
    'A tabela não traz a coluna pedida para esta cerca (diz N/A), então usa-se a outra: {pies} pés.',
  '{pies} pies es el máximo con dos o más varillas por claro; sin varillas la tabla baja a {otros} pies.':
    '{pies} pés é o máximo com dois ou mais balancins por vão; sem balancins a tabela cai para {otros} pés.',
  '{pies} pies es el máximo con dos o más varillas por claro; sin varillas la tabla baja a N/A.':
    '{pies} pés é o máximo com dois ou mais balancins por vão; sem balancins a tabela cai para N/A.',
  '{pies} pies es el máximo sin varillas; con dos o más varillas por claro la tabla sube a {otros} pies.':
    '{pies} pés é o máximo sem balancins; com dois ou mais balancins por vão a tabela sobe para {otros} pés.',
  '{pies} pies es el máximo sin varillas; con dos o más varillas por claro la tabla sube a N/A.':
    '{pies} pés é o máximo sem balancins; com dois ou mais balancins por vão a tabela sobe para N/A.',

  // El cierre
  'Postes de línea (cada {sep} m como máximo)': 'Mourões de linha (a cada {sep} m no máximo)',
  '{largo} m de cierre / {sep} m de separación máxima publicada = {claros} claros (y el cierre vuelve sobre sí mismo, así que son tantos postes como claros), menos las {esquinas} esquinas, que llevan conjunto arriostrado.':
    '{largo} m de cerca / {sep} m de espaçamento máximo publicado = {claros} vãos (e a cerca volta sobre si mesma, então são tantos mourões quantos vãos), menos os {esquinas} cantos, que levam conjunto escorado.',
  '{largo} m de cierre / {sep} m de separación máxima publicada = {claros} claros, más el poste de la punta, menos las {esquinas} esquinas, que llevan conjunto arriostrado.':
    '{largo} m de cerca / {sep} m de espaçamento máximo publicado = {claros} vãos, mais o mourão da ponta, menos os {esquinas} cantos, que levam conjunto escorado.',
  'Varillas (dos por claro)': 'Balancins (dois por vão)',
  'Largo igual a la altura del cierre más 50 mm ({largo} m), colgadas libres del suelo para que el cierre ceda cuando el animal lo toca.':
    'Comprimento igual à altura da cerca mais 50 mm ({largo} m), pendurados livres do solo para que a cerca ceda quando o animal encosta nela.',
  '{claros} claros × {porClaro} varillas: la columna larga de la tabla exige «2 o más varillas» por claro.':
    '{claros} vãos × {porClaro} balancins: a coluna longa da tabela exige «2 o más varillas» por vão.',
  'Conjuntos de esquina arriostrados': 'Conjuntos de canto escorados',
  'Postes del conjunto enterrados un mínimo de {enterrado} m (3 pies) salvo que se claven. En arriostre H, travesaño horizontal de 100 mm (4 pulgadas) de diámetro y 1,83 m (6 pies) de largo dentro de cada vertical.':
    'Mourões do conjunto enterrados no mínimo {enterrado} m (3 pés), salvo se forem cravados. Em escora em H, travessa horizontal de 100 mm (4 polegadas) de diâmetro e 1,83 m (6 pés) de comprimento dentro de cada vertical.',
  'Un conjunto por cambio de dirección del cierre: la fuente define las esquinas como los arriostres «located where there are changes in fence direction due to slope and alignment changes».':
    'Um conjunto por mudança de direção da cerca: a fonte define os cantos como as escoras «located where there are changes in fence direction due to slope and alignment changes».',
  'Es el renglón que más pesa en un alambrado y el que el presupuesto no tenía. La fuente avisa por qué importa: si un arriostre falla se pierde la tensión del hilo y falla el cierre entero.':
    'É a linha que mais pesa numa cerca e a que o orçamento não tinha. A fonte avisa por que importa: se uma escora falha, perde-se a tensão do fio e falha a cerca inteira.',
  'Alambre ({hilos} hilos)': 'Arame ({hilos} fios)',
  'Alambre': 'Arame',
  '{largo} m de cierre × {hilos} hilos. Un cierre de {hilos} hilos lleva {hilos} veces su largo en alambre, que es la cuenta que un renglón de «metros de alambrado» esconde.':
    '{largo} m de cerca × {hilos} fios. Uma cerca de {hilos} fios leva {hilos} vezes o seu comprimento em arame, que é a conta que uma linha de «metros de cerca» esconde.',
  'Falta la cantidad de hilos.': 'Falta a quantidade de fios.',
  'La cantidad mínima de hilos está publicada por tipo de cierre en la misma tabla y acequia no la supone. Poné el número de hilos y el renglón sale: son metros de cierre por cantidad de hilos.':
    'A quantidade mínima de fios está publicada por tipo de cerca na mesma tabela e acequia não a supõe. Informe o número de fios e a linha sai: são metros de cerca vezes a quantidade de fios.',

  // El movimiento de suelo
  'Terraplén compactado (núcleo, espaldones y relleno de la zanja)':
    'Aterro compactado (núcleo, espaldões e preenchimento da trincheira)',
  'Colocado en capas delgadas con control de humedad. La humedad se controla con la mano: bien amasado, «the soil will form a ball which does not readily separate and will not extrude out of the hand when squeezed tightly». Muy seco se moja por aspersión; muy mojado se espera.':
    'Lançado em camadas finas com controle de umidade. A umidade se controla com a mão: bem amassado, «the soil will form a ball which does not readily separate and will not extrude out of the hand when squeezed tightly». Muito seco, molha-se por aspersão; muito molhado, espera-se.',
  'Sección media del terraplén por el largo del eje, de `cutfill.ts` (`balanceTierra`). NO es el volumen embalsado.':
    'Seção média do aterro vezes o comprimento do eixo, de `cutfill.ts` (`balanceTierra`). NÃO é o volume represado.',
  'Excavación de préstamo medida en banco': 'Escavação de empréstimo medida no corte',
  '{compactado} m³ compactados × {factor} de factor de contracción del proyecto.':
    '{compactado} m³ compactados × {factor} de fator de contração do projeto.',
  'Material que tiene que HABER disponible en el préstamo':
    'Material que TEM QUE HAVER disponível no empréstimo',
  '{compactado} m³ compactados × {factor} del mínimo publicado. El ejemplo resuelto de la fuente va de 8.099 a 12.148 yd³ ({desde} a {hasta} m³).':
    '{compactado} m³ compactados × {factor} do mínimo publicado. O exemplo resolvido da fonte vai de 8.099 a 12.148 yd³ ({desde} a {hasta} m³).',
  'El proyecto prevé {previsto} m³ disponibles y el mínimo publicado son {minimo} m³: faltan {faltante} m³ de material a la vista. No es un error del factor de contracción —ese mide la contracción y está bien—: son dos cosas distintas, y la que decide si la obra se queda sin tierra es esta.':
    'O projeto prevê {previsto} m³ disponíveis e o mínimo publicado são {minimo} m³: faltam {faltante} m³ de material à vista. Não é um erro do fator de contração —esse mede a contração e está certo—: são duas coisas diferentes, e a que decide se a obra fica sem terra é esta.',
  'Destape de suelo vegetal, acopiado para devolver':
    'Decapagem do solo vegetal, estocado para devolver',
  'Se acopia y se devuelve: AH-590 dice «Remove sod, boulders, and topsoil from the entire area over which the embankment is to be placed […] The topsoil should be stockpiled temporarily for later use on the site». No es material de descarte y no va al terraplén.':
    'Estoca-se e devolve-se: a AH-590 diz «Remove sod, boulders, and topsoil from the entire area over which the embankment is to be placed […] The topsoil should be stockpiled temporarily for later use on the site». Não é material de descarte e não vai para o aterro.',
  'Huella del muro por el espesor de destape, de `cutfill.ts`.':
    'Área de apoio da barragem vezes a espessura de decapagem, de `cutfill.ts`.',
  'Terraplén de la represa': 'Aterro da barragem',
  'Sin calcular.': 'Sem calcular.',
  'Falta el dimensionamiento del muro, así que el volumen de tierra no se puede dar. La capacidad embalsada ({capacidad} m³) NO sirve para esto: es el agua, y la tierra de un muro no guarda ninguna relación fija con ella. Volvé a la pestaña Represa, elegí el lado del muro y la cota, y el renglón sale con los tres volúmenes.':
    'Falta o dimensionamento da barragem, então o volume de terra não pode ser dado. A capacidade represada ({capacidad} m³) NÃO serve para isso: é a água, e a terra de uma barragem não guarda nenhuma relação fixa com ela. Volte à aba Barragem, escolha o lado da barragem e a cota, e a linha sai com os três volumes.',

  // La red de agua
  'Cañería {material} {diametro}': 'Tubulação {material} {diametro}',
  'Clase de presión PN {pn} como mínimo. Sale de la presión estática máxima de la traza con el margen de la norma, que admite trabajar al 72 % de la presión nominal.':
    'Classe de pressão PN {pn} no mínimo. Sai da pressão estática máxima do traçado com a margem da norma, que admite trabalhar a 72 % da pressão nominal.',
  'Largo de la traza y clase calculada en la pestaña Red de servicios (`hidraulica.ts`).':
    'Comprimento do traçado e classe calculada na aba Rede de serviços (`hidraulica.ts`).',
  'Bomba': 'Bomba',
  '{kw} kW eléctricos para el caudal y la carga de la traza.':
    '{kw} kW elétricos para a vazão e a altura manométrica do traçado.',
  'Potencia calculada en la pestaña Red de servicios.':
    'Potência calculada na aba Rede de serviços.',

  // El implemento que traza el paso
  'Carro de ruedas del ICRISAT, ancho de trabajo {ancho} cm. Es el implemento con el que se midió el rendimiento de la yunta.':
    'Carro de rodas do ICRISAT, largura de trabalho {ancho} cm. É o implemento com o qual se mediu o rendimento da junta de bois.',
  'Broadbed maker de la ILCA: dos mareshas con las puntas separadas {ancho} cm, montadas sobre el arado tradicional.':
    'Broadbed maker da ILCA: duas mareshas com as pontas separadas {ancho} cm, montadas sobre o arado tradicional.',
  'Trazado a mano, como el camellón de Inewari: surcos cada 0,8 a 1 m. No lleva implemento de tracción, lleva jornales.':
    'Traçado à mão, como o camalhão de Inewari: sulcos a cada 0,8 a 1 m. Não leva implemento de tração, leva diárias.',

  // El camellón
  'Surco al {grado} % entre camellones de {paso} m': 'Sulco a {grado} % entre camalhões de {paso} m',
  'Surco trazado al {grado} % de pendiente, dentro de la banda publicada de {min} a {max} %. El grado se replantea con nivel: ningún modelo de elevación tiene la exactitud vertical que pide un surco de ese grado. El camellón dura {vidaMin} a {vidaMax} años antes de rehacerse.':
    'Sulco traçado a {grado} % de declive, dentro da faixa publicada de {min} a {max} %. O declive se loca com nível: nenhum modelo de elevação tem a exatidão vertical que um sulco desse declive pede. O camalhão dura {vidaMin} a {vidaMax} anos antes de ser refeito.',
  'Un surco cada {paso} m son {porHa} m de surco por hectárea, por {superficie} ha (metrosDeSurcoPorHa).':
    'Um sulco a cada {paso} m são {porHa} m de sulco por hectare, vezes {superficie} ha (metrosDeSurcoPorHa).',
  'Cantidades del camellón.': 'Quantidades do camalhão.',
  'Surco entre camellones': 'Sulco entre camalhões',
  'Con {pendiente} % de pendiente de terreno la banda de grado del surco sale vacía, así que no hay surco que trazar: el camellón publicado no se puede hacer acá. El motivo completo está en los avisos del camellón.':
    'Com {pendiente} % de declive de terreno a faixa de declive do sulco sai vazia, então não há sulco a traçar: o camalhão publicado não pode ser feito aqui. O motivo completo está nos avisos do camalhão.',
  'Falta la superficie del área que se va a trabajar, así que los metros de surco no se pueden dar. Es una identidad geométrica —un surco cada paso sobre la superficie—, no una estimación: con el área, el renglón sale exacto.':
    'Falta a área que vai ser trabalhada, então os metros de sulco não podem ser dados. É uma identidade geométrica —um sulco a cada passo sobre a área—, não uma estimativa: com a área, a linha sai exata.',
  'Armado del camellón con yunta (jornadas de {horas} h)':
    'Levantamento do camalhão com junta de bois (diárias de {horas} h)',
  'El rango publicado es de {haMin} a {haMax} ha por jornada de {horas} h de una yunta, o sea {jornadasMin} a {jornadasMax} jornadas para esta superficie. El renglón toma el techo. El rango es ancho en la fuente misma —depende de las pasadas, del estado del suelo y de los bueyes—, y darlo como un solo número sería inventarle precisión.':
    'A faixa publicada é de {haMin} a {haMax} ha por diária de {horas} h de uma junta de bois, ou seja {jornadasMin} a {jornadasMax} diárias para esta área. A linha toma o teto. A faixa é larga na própria fonte —depende das passadas, do estado do solo e dos bois—, e dá-la como um número só seria inventar precisão.',
  'Ningún implemento publicado traza un paso de {paso} m: los publicados son {bbf} m (carro de ruedas), {bbm} m (broadbed maker) y {manualMin} a {manualMax} m a mano. El rendimiento de la yunta se midió con el primero, así que para otro paso esta cantidad es una referencia.':
    'Nenhum implemento publicado traça um passo de {paso} m: os publicados são {bbf} m (carro de rodas), {bbm} m (broadbed maker) e {manualMin} a {manualMax} m à mão. O rendimento da junta de bois foi medido com o primeiro, então para outro passo esta quantidade é uma referência.',
  'Excavación del {salida}': 'Escavação do {salida}',
  'Sección {forma} de {ancho} m de ancho superior y {profundidad} m de profundidad, con talud de orilla {talud}:1. Es la sección MÍNIMA: más angosta, el esfuerzo sobre el suelo pasa del admisible.':
    'Seção {forma} de {ancho} m de largura superior e {profundidad} m de profundidade, com talude de margem {talud}:1. É a seção MÍNIMA: mais estreita, a tensão sobre o solo passa da admissível.',
  'Sección por el largo del trazo ({largo} m al {pendiente} %), dimensionada para el pico de {caudal} m³/s de la tormenta de 10 años y 24 h sobre {area} ha de aporte (CN {cn}).':
    'Seção vezes o comprimento do traçado ({largo} m a {pendiente} %), dimensionada para o pico de {caudal} m³/s da chuva de 10 anos e 24 h sobre {area} ha de contribuição (CN {cn}).',
  'A esta pendiente el suelo no aguanta el esfuerzo ni con el cauce más ancho que el método admite ({efectivo} Pa contra {admisible} Pa admisibles). La sección está, pero un cauce empastado no es la obra: hace falta revestimiento o estructuras de caída.':
    'Neste declive o solo não aguenta a tensão nem com o canal mais largo que o método admite ({efectivo} Pa contra {admisible} Pa admissíveis). A seção está aí, mas um canal gramado não é a obra: é preciso revestimento ou estruturas de queda.',
  'El esfuerzo pasa de lo que aguanta el pasto, no de lo que aguanta el suelo: el tapiz se levanta antes de que el suelo se desprenda. Hace falta un tapiz mejor que el supuesto o un revestimiento.':
    'A tensão passa do que a grama aguenta, não do que o solo aguenta: a cobertura vegetal se levanta antes de o solo se desprender. É preciso uma cobertura melhor que a suposta ou um revestimento.',
  'Empastado del desagüe y del cauce de salida':
    'Engramamento do dreno e do canal de saída',
  'Empastado del {salida}': 'Engramamento do {salida}',
  '{cobertura}. El ancho se calculó con el tapiz MÁS POBRE que se espera (clase {clasePobre}: {retardanciaPobre}) y la profundidad con el más denso (clase {claseDensa}: {retardanciaDensa}). El mantenimiento del tapiz es parte del cálculo y no del cuidado: con pasto más corto que esa clase el agua corre más rápido y el esfuerzo que llega al suelo sube con el cuadrado de la rugosidad que se pierde.':
    '{cobertura}. A largura foi calculada com a cobertura MAIS POBRE que se espera (classe {clasePobre}: {retardanciaPobre}) e a profundidade com a mais densa (classe {claseDensa}: {retardanciaDensa}). A manutenção da cobertura é parte do cálculo e não do zelo: com grama mais baixa que essa classe a água corre mais rápido e a tensão que chega ao solo sobe com o quadrado da rugosidade que se perde.',
  'Ancho superior por el largo de cada trazo. Es la superficie que tiene que estar empastada ANTES de que el cauce reciba la primera tormenta: un cauce recién excavado y sin tapiz no tiene la rugosidad con la que se calculó.':
    'Largura superior vezes o comprimento de cada traçado. É a área que tem que estar engramada ANTES de o canal receber a primeira chuva: um canal recém-escavado e sem cobertura não tem a rugosidade com que foi calculado.',

  // Las advertencias de la lista entera
  'La combinación de especie y tipo de cierre no está en la tabla publicada, así que la lista no trae postes: una separación de referencia sería inventar el renglón más numeroso del alambrado.':
    'A combinação de espécie e tipo de cerca não está na tabela publicada, então a lista não traz mourões: um espaçamento de referência seria inventar a linha mais numerosa da cerca.',
  'El camellón entra en la lista con el surco y la yunta, pero sin las dos salidas: el desagüe de parcela y el cauce de salida están trazados y no dimensionados. Un sistema de camellones sin salida no es una obra de drenaje, así que esos dos renglones no son opcionales. Lo que falta para calcularlos está en los avisos del camellón.':
    'O camalhão entra na lista com o sulco e a junta de bois, mas sem as duas saídas: o dreno de parcela e o canal de saída estão traçados e não dimensionados. Um sistema de camalhões sem saída não é uma obra de drenagem, então essas duas linhas não são opcionais. O que falta para calculá-las está nos avisos do camalhão.',
  'El volumen de tierra de la represa no está: hace falta el dimensionamiento del muro. La capacidad embalsada no lo reemplaza.':
    'O volume de terra da barragem não está: falta o dimensionamento da barragem. A capacidade represada não o substitui.',
  '1 renglón va sin calidad declarada. El cap. 5 del EFH pide «the listing of the required quality of the manufactured materials»: ese renglón tiene cantidad pero no todavía especificación.':
    '1 linha vai sem qualidade declarada. O cap. 5 do EFH pede «the listing of the required quality of the manufactured materials»: essa linha tem quantidade mas ainda não tem especificação.',
  '{cuantos} renglones van sin calidad declarada. El cap. 5 del EFH pide «the listing of the required quality of the manufactured materials»: esos renglones tienen cantidad pero no todavía especificación.':
    '{cuantos} linhas vão sem qualidade declarada. O cap. 5 do EFH pede «the listing of the required quality of the manufactured materials»: essas linhas têm quantidade mas ainda não têm especificação.',

  // Los rubros, los estados y las bases de medición
  'Cierres': 'Cercas',
  'Movimiento de suelo': 'Movimento de terra',
  'Camellón': 'Camalhão',
  'desagüe de parcela': 'dreno de parcela',
  'cauce empastado de salida': 'canal gramado de saída',
  'cauce de salida': 'canal de saída',
  // «Parabólica» se escribe igual en los dos idiomas y entra igual al catálogo:
  // una entrada que falta no se nota, y una que sobra no molesta.
  'parabólica': 'parabólica',
  'Necesario': 'Necessário',
  'Repuesto': 'Já está',
  'Pedido': 'Encomendado',
  'Hace falta y todavía no está.': 'Faz falta e ainda não está.',
  'Ya está en el predio.': 'Já está na propriedade.',
  'Encargado, en camino.': 'Encomendado, a caminho.',
  'compactado en obra': 'compactado na obra',
  'banco excavado': 'escavado no corte',
  'disponible en el préstamo': 'disponível no empréstimo',
  'superficie tratada': 'superfície tratada',
  'largo trazado en obra': 'comprimento locado na obra',
  'por unidad': 'por unidade',
  'jornadas': 'diárias',

  // La calidad publicada de cada poste y del alambre
  'Perfil T o U de acero, largo mínimo 1,83 m (6 pies), enterrado 0,61 m (24 pulgadas). En suelo pedregoso la fuente admite 1,68 m enterrado 0,46 m.':
    'Perfil T ou U de aço, comprimento mínimo 1,83 m (6 pés), enterrado 0,61 m (24 polegadas). Em solo pedregoso a fonte admite 1,68 m enterrado 0,46 m.',
  'Madera tratada a presión, diámetro mínimo de cabeza 64 mm (2½ pulgadas), largo mínimo 1,83 m, enterrada o clavada 0,61 m.':
    'Madeira tratada sob pressão, diâmetro mínimo de topo 64 mm (2½ polegadas), comprimento mínimo 1,83 m, enterrada ou cravada 0,61 m.',
  'Madera naturalmente durable sin tratar, diámetro mínimo de cabeza 76 mm (3 pulgadas), largo mínimo 1,83 m, enterrada o clavada 0,61 m.':
    'Madeira naturalmente durável sem tratamento, diâmetro mínimo de topo 76 mm (3 polegadas), comprimento mínimo 1,83 m, enterrada ou cravada 0,61 m.',
  'Caño de acero, diámetro exterior mínimo 60 mm (2⅜ pulgadas), enterrado 0,61 m.':
    'Cano de aço, diâmetro externo mínimo 60 mm (2⅜ polegadas), enterrado 0,61 m.',
  'Alambre galvanizado nuevo, según ASTM A 116 (tejido) o ASTM A 121 (púa). El galvanizado tiene que ser Clase I o Clase III: la fuente aclara que los grados «regular», «commercial» y «utility» no alcanzan para la vida útil esperada.':
    'Arame galvanizado novo, conforme ASTM A 116 (tela) ou ASTM A 121 (farpado). A galvanização tem que ser Classe I ou Classe III: a fonte esclarece que os graus «regular», «commercial» e «utility» não bastam para a vida útil esperada.',

  // Las ocho preguntas del cap. 5 del EFH
  '¿Se puede ubicar el predio desde el plano?': 'Dá para localizar a propriedade a partir da planta?',
  'El informe trae las coordenadas de cada mojón y el plano con la imagen satelital de fondo.':
    'O relatório traz as coordenadas de cada marco e a planta com a imagem de satélite ao fundo.',
  '¿Está claramente marcado el sitio de la obra?': 'O local da obra está claramente marcado?',
  'El plano marca lo que se dibujó en el mapa. Lo que se diseñó en una pestaña y no se dibujó, no aparece.':
    'A planta marca o que foi desenhado no mapa. O que foi projetado numa aba e não foi desenhado não aparece.',
  '¿Se pueden reponer las líneas del relevamiento y replantear la obra como fue diseñada?':
    'Dá para repor as linhas do levantamento e locar a obra como foi projetada?',
  'Es para lo que existe la planilla de replanteo: progresivas, mojones de referencia cada 150 m y la altura de cada estación sobre su mojón. Las cotas de terreno las tiene que poner un nivel, porque el modelo de elevación es más grueso que la precisión que pide la norma.':
    'É para isso que existe a planilha de locação: progressivas, marcos de referência a cada 150 m e a altura de cada estação sobre o seu marco. As cotas de terreno quem tem que pôr é um nível, porque o modelo de elevação é mais grosseiro que a precisão que a norma pede.',
  '¿Están todas las dimensiones y detalles de construcción?':
    'Estão todas as dimensões e detalhes de construção?',
  'Las secciones y los mínimos del muro, del vertedero y de las zanjas están calculados. Los detalles de armadura, juntas y piezas prefabricadas, no.':
    'As seções e os mínimos da barragem, do vertedouro e das valas estão calculados. Os detalhes de armadura, juntas e peças pré-moldadas, não.',
  '¿Están completas las especificaciones de material y construcción para todas las partes de la obra?':
    'As especificações de material e construção estão completas para todas as partes da obra?',
  'La lista declara la calidad publicada donde acequia la conoce, y marca los renglones que van sin calidad declarada. Esos son los que hay que completar antes de comprar.':
    'A lista declara a qualidade publicada onde acequia a conhece, e marca as linhas que vão sem qualidade declarada. Essas são as que é preciso completar antes de comprar.',
  '¿Están las cantidades de material?': 'As quantidades de material estão aí?',
  'Es esta lista, con la base de medición de cada renglón.':
    'É esta lista, com a base de medição de cada linha.',
  '¿Está completa la carátula, con la fecha y quién diseñó, dibujó y aprobó la obra?':
    'A legenda está completa, com a data e quem projetou, desenhou e aprovou a obra?',
  'No hay forma de que lo firme un programa. Y la fuente agrega que la revisión la tiene que hacer alguien distinto del que hizo el diseño.':
    'Não há como um programa assinar isso. E a fonte acrescenta que a revisão tem que ser feita por alguém diferente de quem fez o projeto.',
  '¿Está hecho el presupuesto?': 'O orçamento está feito?',
  'La pestaña Presupuesto arma el costo sobre estas mismas cantidades; los precios son del lugar y los pone el usuario.':
    'A aba Orçamento monta o custo sobre estas mesmas quantidades; os preços são do lugar e quem os põe é o usuário.',

  // ─── 2d-38c · el master plan por etapas ───────────────────────
  //
  // La tercera hoja de papel: en qué orden y en qué meses. Acá el vocabulario
  // es el del manejo: el potrero es el **piquete**, el bebedero el
  // **bebedouro**, la banquina el **acostamento**, la alcantarilla el
  // **bueiro**, la cortina rompevientos el **quebra-vento** y el laboreo el
  // **preparo do solo**. La ventana de movimiento de suelo es una ventana de
  // **movimento de terra**, y un mes bloqueado es un mes **bloqueado**.
  //
  // La conjunción con la que se encadenan los factores de la escala también es
  // una palabra: la une el borde y por eso está acá abajo como cualquier otro
  // texto de pantalla. Lo que no es una palabra —el punto y coma, la flecha—
  // vuelve tal cual del traductor y no entra al catálogo.
  ' y ': ' e ',

  // Los tres estados del mes, para mover tierra
  'El suelo pasó capacidad de campo y largó {excedente} mm: el relleno llega más mojado que la humedad óptima, y a eso la especificación le contesta esperar, no corregir.':
    'O solo passou da capacidade de campo e largou {excedente} mm: o aterro chega mais molhado que a umidade ótima, e a isso a especificação responde esperar, não corrigir.',
  'El mes cierra con {almacenaje} mm almacenados, abajo de los {piso} mm de agua fácilmente aprovechable: lo que queda no sale solo. Se puede trabajar, pero hay que mojar por aspersión, y eso es un renglón de la lista de materiales.':
    'O mês fecha com {almacenaje} mm armazenados, abaixo dos {piso} mm de água facilmente aproveitável: o que resta não sai sozinho. Dá para trabalhar, mas é preciso molhar por aspersão, e isso é uma linha da lista de materiais.',
  'El suelo cierra con {almacenaje} mm almacenados, sin excedente y arriba de los {piso} mm del piso: entre los dos extremos.':
    'O solo fecha com {almacenaje} mm armazenados, sem excedente e acima dos {piso} mm do piso: entre os dois extremos.',

  // Los dos estados del mes, para sembrar
  'Llueven {precip} mm contra {umbral} mm de umbral (media de la ETP): el período de crecimiento está abierto.':
    'Chovem {precip} mm contra {umbral} mm de limiar (metade da ETP): o período de crescimento está aberto.',
  'Llueven {precip} mm y el umbral son {umbral} mm: se puede sembrar con riego de implantación, que es lo que la fuente pide cuando la obra termina con el suelo seco.':
    'Chovem {precip} mm e o limiar é {umbral} mm: dá para semear com irrigação de implantação, que é o que a fonte pede quando a obra termina com o solo seco.',

  // La lectura de las ventanas
  'Los doce meses cierran con excedente: no hay ventana de movimiento de suelo en el año promedio. El relleno se compacta con material traído o acondicionado, y eso cambia el presupuesto, no el calendario.':
    'Os doze meses fecham com excedente: não há janela de movimento de terra no ano médio. O aterro se compacta com material trazido ou condicionado, e isso muda o orçamento, não o calendário.',
  'Sin meses entre los dos extremos. Los posibles son {meses} y todos piden mojar el relleno.':
    'Nenhum mês entre os dois extremos. Os possíveis são {meses} e todos pedem molhar o aterro.',
  'La ventana son {meses}.': 'A janela é {meses}.',
  'Se suma {meses}, con agua.': 'Soma-se {meses}, com água.',
  'Se suman {meses}, con agua.': 'Somam-se {meses}, com água.',
  'Bloqueados: {meses}.': 'Bloqueados: {meses}.',
  'Ningún mes del año promedio alcanza el umbral de arranque del período de crecimiento: toda siembra va con riego de implantación.':
    'Nenhum mês do ano médio alcança o limiar de início do período de crescimento: toda semeadura vai com irrigação de implantação.',
  'Se siembra en {meses}.': 'Semeia-se em {meses}.',
  'El resto del año, con riego de implantación.': 'No resto do ano, com irrigação de implantação.',

  // Las precedencias publicadas
  'El replanteo va antes de que entre la máquina: «Each job must be adequately and clearly staked before construction is started».':
    'A locação vem antes de a máquina entrar: «Each job must be adequately and clearly staked before construction is started».',
  'La cama de siembra se prepara «as soon after construction as practicable»: la siembra sigue al movimiento de suelo, no espera la temporada que viene.':
    'A cama de semeadura se prepara «as soon after construction as practicable»: a semeadura segue o movimento de terra, não espera a próxima safra.',

  // La ventana compuesta
  'Las dos ventanas no se tocan: en este clima no hay mes en que se pueda compactar la tierra y además prenda la cobertura enseguida. No es un error del cronograma, es el clima, y la norma ya trae la salida: mulch, cultivo niñera, piedra o desviar el escurrimiento hasta que la cobertura esté establecida. Eso entra en la lista de materiales.':
    'As duas janelas não se tocam: neste clima não há mês em que dê para compactar a terra e além disso a cobertura pegue em seguida. Não é um erro do cronograma, é o clima, e a norma já traz a saída: mulch, cultura de proteção, pedra ou desviar o escoamento até que a cobertura esteja estabelecida. Isso entra na lista de materiais.',
  'La obra se puede cerrar en cualquiera de sus meses de movimiento de suelo ({meses}): la cobertura prende enseguida.':
    'A obra pode ser fechada em qualquer um dos seus meses de movimento de terra ({meses}): a cobertura pega em seguida.',
  'De los meses en que se puede mover tierra, la obra se puede CERRAR en {meses}: son los que dejan la cobertura prendiendo sin riego. En los otros hay que proteger el cauce hasta la próxima lluvia.':
    'Dos meses em que dá para mover terra, a obra pode ser FECHADA em {meses}: são os que deixam a cobertura pegando sem irrigação. Nos outros é preciso proteger o leito até a próxima chuva.',

  // El porqué de cada etapa y sus advertencias
  'Arranca con {grupos}: no dependen de nada y son lo más permanente de la lista.':
    'Começa com {grupos}: não dependem de nada e são o mais permanente da lista.',
  'Entran cuando lo de la etapa {anterior} está hecho. Orden interno por la escala de permanencia: {grupos}.':
    'Entram quando o da etapa {anterior} estiver feito. Ordem interna pela escala de permanência: {grupos}.',
  'Esta obra incluye su propia cobertura o protección y no está terminada sin ella: {obras}. Por eso la ventana que manda acá no es la de mover tierra: es la compuesta.':
    'Esta obra inclui a sua própria cobertura ou proteção e não está terminada sem ela: {obras}. Por isso a janela que manda aqui não é a de mover terra: é a composta.',
  'Estas obras incluyen su propia cobertura o protección y no están terminadas sin ella: {obras}. Por eso la ventana que manda acá no es la de mover tierra: es la compuesta.':
    'Estas obras incluem a sua própria cobertura ou proteção e não estão terminadas sem ela: {obras}. Por isso a janela que manda aqui não é a de mover terra: é a composta.',
  'Mientras esta etapa dura, la superficie queda desnuda y escurre distinto de como va a escurrir la obra terminada. La fuente pide medidas temporarias de control de erosión y sedimentación durante la construcción; acequia no les pone número porque el escurrimiento de una superficie en obra se calcula con otra tabla.':
    'Enquanto esta etapa durar, a superfície fica nua e escoa diferente de como a obra terminada vai escoar. A fonte pede medidas temporárias de controle de erosão e sedimentação durante a construção; acequia não lhes põe número porque o escoamento de uma superfície em obra se calcula com outra tabela.',
  'Hay 1 mes bloqueado en el año promedio. Un mes bloqueado no se compensa trabajando más: se espera, y si la etapa no entra en la ventana, se parte.':
    'Há 1 mês bloqueado no ano médio. Um mês bloqueado não se compensa trabalhando mais: espera-se, e se a etapa não couber na janela, divide-se.',
  'Hay {cuantos} meses bloqueados en el año promedio. Un mes bloqueado no se compensa trabajando más: se espera, y si la etapa no entra en la ventana, se parte.':
    'Há {cuantos} meses bloqueados no ano médio. Um mês bloqueado não se compensa trabalhando mais: espera-se, e se a etapa não couber na janela, divide-se.',
  'Sin balance hídrico del predio no hay ventana: falta correr el panel de clima y el de suelo.':
    'Sem balanço hídrico da propriedade não há janela: falta rodar o painel de clima e o de solo.',
  '{cuantas} obras quedaron fuera del orden porque sus dependencias forman un ciclo: {obras}. Hay que cortar una dependencia a mano; elegirla al azar daría un cronograma imprimible e inejecutable.':
    '{cuantas} obras ficaram fora da ordem porque as suas dependências formam um ciclo: {obras}. É preciso cortar uma dependência à mão; escolhê-la ao acaso daria um cronograma imprimível e inexecutável.',
  'Sin balance hídrico el plan trae el orden y no los meses: el orden sale de las precedencias publicadas, los meses salen del clima del predio.':
    'Sem balanço hídrico o plano traz a ordem e não os meses: a ordem sai das precedências publicadas, os meses saem do clima da propriedade.',

  // La escala de permanencia y las clases de trabajo
  'Geografía': 'Geografia',
  'Accesos': 'Acessos',
  'Sistemas': 'Sistemas',
  'Estructuras': 'Estruturas',
  'Subdivisiones': 'Subdivisões',
  'geografía': 'geografia',
  'Siembra y cobertura': 'Semeadura e cobertura',
  'Montaje en seco': 'Montagem a seco',

  // Las obras que un proyecto de acequia tiene
  'Replanteo de las obras de tierra': 'Locação das obras de terra',
  'Represa: destape, zanja de anclaje, terraplén, vertedero y su protección (cierre, cubierta del talud, escollera)':
    'Barragem: decapagem, trincheira de vedação, aterro, vertedouro e sua proteção (cerca, cobertura do talude, enrocamento)',
  'Swales: excavación, camellón y empaste del cauce':
    'Swales: escavação, camalhão e engramamento do leito',
  'Patrón keyline: trazado y laboreo': 'Padrão keyline: traçado e preparo do solo',
  'Caminos y alcantarillas': 'Estradas e bueiros',
  'Cobertura vegetal de taludes, cauces y banquinas':
    'Cobertura vegetal de taludes, leitos e acostamentos',
  'Cortinas y montes de abrigo': 'Quebra-ventos e bosques de abrigo',
  'Estructuras: vivienda, galpón y servicios': 'Estruturas: moradia, galpão e serviços',
  'Subdivisión en potreros y bebederos': 'Subdivisão em piquetes e bebedouros',

  // ─── 2d-38d · la cáscara de las tres entregas de papel ────────────
  //
  // Los títulos, los rótulos de cada campo y los párrafos que explican qué es
  // cada hoja. Las tres salen del mismo archivo y de los tres motores de
  // arriba: acá no se arma ninguna oración con números adentro.

  'Planilla de replanteo': 'Planilha de locação',
  'Esta hoja va al lado del plano, no dentro del informe. Replantear es el acto de pasar el plano al suelo: lo que la planilla hace es decir dónde va cada estaca, qué mojón de referencia la gobierna y cuánto hay que subir o bajar desde ese mojón. El replanteo que trae el informe es el del *cierre perimetral*, que es el único que se puede armar con los mojones del predio y además es el primero que se hace en el campo. Los del muro de la represa, de cada swale y de la directriz keyline salen de las pestañas que tienen esa geometría, con la misma tabla.':
    'Esta folha vai ao lado da planta, não dentro do relatório. Locar é o ato de passar a planta para o solo: o que a planilha faz é dizer onde vai cada estaca, que marco de referência a governa e quanto é preciso subir ou descer a partir desse marco. A locação que o relatório traz é a da *cerca perimetral*, que é a única que dá para montar com os marcos da propriedade e além disso é a primeira que se faz no campo. As da barragem, de cada swale e da diretriz keyline saem das abas que têm essa geometria, com a mesma tabela.',
  'Lo que se asumió': 'O que se assumiu',
  '*Cierre de púa para bovinos sin varillas*, que da postes cada {sep} m. Es un supuesto: {motivo} Un cierre de caprinos o uno eléctrico cambian la cantidad de postes y por lo tanto las progresivas de esta planilla.':
    '*Cerca de arame farpado para bovinos sem balancins*, que dá mourões a cada {sep} m. É uma suposição: {motivo} Uma cerca de caprinos ou uma elétrica mudam a quantidade de mourões e portanto as progressivas desta planilha.',
  'Las estacas van cada *{intervalo} m* y los mojones de referencia cada *150 m o menos*: los dos son máximos publicados.':
    'As estacas vão a cada *{intervalo} m* e os marcos de referência a cada *150 m ou menos*: os dois são máximos publicados.',
  'Relieve: *{exactitud}*.': 'Relevo: *{exactitud}*.',
  '± {u} m punto a punto': '± {u} m ponto a ponto',
  'sin exactitud publicada': 'sem exatidão publicada',
  'Un cierre de {largo} m lleva {estaciones} estaciones, que son más páginas de las que se llevan a un alambrado. El informe imprime las primeras {tope} y el resto se replantea por tramos, reponiendo el mojón de referencia: la planilla de un tramo se lee igual que la del primero.':
    'Uma cerca de {largo} m leva {estaciones} estações, que são mais páginas do que se leva para uma cerca. O relatório imprime as primeiras {tope} e o resto se loca por trechos, repondo o marco de referência: a planilha de um trecho se lê igual à do primeiro.',

  'Lista de materiales': 'Lista de materiais',
  'No es el presupuesto. El presupuesto pone precios; esto pone *cantidad, dónde se mide esa cantidad y qué calidad tiene que cumplir el material*, que son las tres cosas con las que se compra. Un renglón que dice «cañería 480 m» es una longitud; lo que lo vuelve una lista de materiales es la clase de presión que ese caño tiene que aguantar.':
    'Não é o orçamento. O orçamento põe preços; isto põe *quantidade, onde essa quantidade se mede e que qualidade o material tem que cumprir*, que são as três coisas com que se compra. Uma linha que diz «tubulação 480 m» é um comprimento; o que a torna uma lista de materiais é a classe de pressão que esse cano tem que aguentar.',
  'Se mide: *{base}*': 'Mede-se: *{base}*',
  'Margen: *× {factor}*': 'Margem: *× {factor}*',
  'Estado:': 'Situação:',
  'De dónde sale: {de}': 'De onde sai: {de}',
  '*Calidad requerida:* {calidad}': '*Qualidade exigida:* {calidad}',
  '*Sin calidad declarada.* La norma pide especificar la calidad del material manufacturado; este renglón tiene cantidad y todavía no tiene especificación.':
    '*Sem qualidade declarada.* A norma pede especificar a qualidade do material manufaturado; esta linha tem quantidade e ainda não tem especificação.',
  'Las ocho preguntas con las que se revisa un juego de planos':
    'As oito perguntas com que se revisa um jogo de plantas',
  'No son de acequia: son la lista con la que la norma dice que hay que revisar un plano antes de entregarlo. Va acá, con los puntos que un programa no puede contestar marcados como lo que son.':
    'Não são de acequia: são a lista com que a norma diz que é preciso revisar uma planta antes de entregá-la. Vai aqui, com os pontos que um programa não pode responder marcados como o que são.',
  'a medias': 'em parte',
  'una persona': 'uma pessoa',

  'Master plan por etapas': 'Master plan por etapas',
  'El informe dice *dónde*. Esto dice *cuándo*, que es la pregunta del lunes. El orden no es una opinión: sale de la escala de permanencia —de lo más permanente a lo más cambiable— y de las precedencias que las normas publican, cada una con su fuente. Los meses salen del balance de agua del suelo del predio.':
    'O relatório diz *onde*. Isto diz *quando*, que é a pergunta da segunda-feira. A ordem não é uma opinião: sai da escala de permanência —do mais permanente ao mais mutável— e das precedências que as normas publicam, cada uma com a sua fonte. Os meses saem do balanço de água do solo da propriedade.',
  'Los dos modos de equivocarse con el mes no cuestan lo mismo':
    'Os dois modos de errar o mês não custam o mesmo',
  'Si el suelo está *demasiado seco*, la norma dice mojarlo por aspersión: es una partida de la lista de materiales y un camión. Si está *demasiado mojado*, la norma dice esperar: es un mes perdido, y si el que sigue también está mojado, son dos. Por eso el calendario no es una banda de meses buenos con los costados peor: es un conjunto de meses bloqueados, que no se discuten, y un resto en el que algunos piden agua.':
    'Se o solo estiver *seco demais*, a norma manda molhá-lo por aspersão: é uma linha da lista de materiais e um caminhão. Se estiver *molhado demais*, a norma manda esperar: é um mês perdido, e se o seguinte também estiver molhado, são dois. Por isso o calendário não é uma faixa de meses bons com as pontas piores: é um conjunto de meses bloqueados, que não se discutem, e um resto em que alguns pedem água.',
  'Etapa {n}': 'Etapa {n}',
  'se puede': 'dá para',
  'hay que mojar': 'tem que molhar',
  'bloqueado: se espera': 'bloqueado: espera-se',
  'En qué meses se puede CERRAR la obra': 'Em que meses dá para FECHAR a obra',
  '{obras} no está terminada sin su cobertura o su protección, así que hace falta un mes en que se pueda mover la tierra *y* que la cobertura prenda enseguida. No son los mismos meses.':
    '{obras} não está terminada sem a sua cobertura ou a sua proteção, então faz falta um mês em que dê para mover a terra *e* que a cobertura pegue em seguida. Não são os mesmos meses.',
  '{obras} no están terminadas sin su cobertura o su protección, así que hace falta un mes en que se pueda mover la tierra *y* que la cobertura prenda enseguida. No son los mismos meses.':
    '{obras} não estão terminadas sem a sua cobertura ou a sua proteção, então faz falta um mês em que dê para mover a terra *e* que a cobertura pegue em seguida. Não são os mesmos meses.',
  'Ninguno': 'Nenhum',
  'Por qué este orden y no otro': 'Por que esta ordem e não outra',

  // ── 2d-37 · el anexo del modelo declarado ─────────────────────────────────
  //
  // El vocabulario del GUM en portugués no se improvisa: el VIM del INMETRO
  // fija «incerteza-padrão» para la incertidumbre típica y «fator de
  // abrangência» para el factor de cobertura, y así van. Lo demás sigue el
  // catálogo: marco por mojón, propriedade por predio, vertedouro, espelho
  // de água, célula.
  //
  // Lo que NO se traduce y por eso no está acá: el nombre de los modelos de
  // elevación —«Copernicus GLO-30», «swissALTI3D»— que son nombres de
  // producto, y las tres citas del motor —el GUM, el manual de Copernicus, el
  // paper de SRTM—, por la misma razón que las leyes de las páginas legales.
  // La única etiqueta de relieve que es prosa, «DEM propio», sí está.

  // La cáscara del anexo
  'Anexo — el modelo declarado': 'Anexo — o modelo declarado',
  'El anexo anterior dice de dónde salió cada dato. Este dice cuánto puede valer cada número. Los dos de abajo están arriba de todo el resto del informe: la superficie, de la que cuelgan la receptividad, el agua y el presupuesto, y el desnivel, del que cuelgan la pendiente, las curvas de nivel, los swales y la represa. Todo lo que se multiplica por ellos hereda su intervalo.':
    'O anexo anterior diz de onde saiu cada dado. Este diz quanto pode valer cada número. Os dois abaixo estão acima de todo o resto do laudo: a superfície, da qual dependem a capacidade de suporte, a água e o orçamento, e o desnível, do qual dependem a declividade, as curvas de nível, os swales e a barragem. Tudo o que se multiplica por eles herda o seu intervalo.',
  'Modelo de elevación:': 'Modelo de elevação:',
  '{modelo}, celdas de {paso} m.': '{modelo}, células de {paso} m.',
  'Exactitud vertical publicada: {absoluta} m absoluta y {relativa} m punto a punto, las dos al 90 % ({base}). Convertidas a incertidumbre típica: {uAbsoluta} m y {uRelativa} m.':
    'Exatidão vertical publicada: {absoluta} m absoluta e {relativa} m ponto a ponto, as duas a 90 % ({base}). Convertidas em incerteza-padrão: {uAbsoluta} m e {uRelativa} m.',
  'Corrimiento de cada mojón:': 'Deslocamento de cada marco:',
  '{metros} m. *Es un supuesto y no un dato publicado*: no existe una exactitud publicada para un clic sobre una imagen satelital. Va escrito para que se pueda corregir — con la mensura del lote son centímetros.':
    '{metros} m. *É uma suposição e não um dado publicado*: não existe exatidão publicada para um clique sobre uma imagem de satélite. Fica escrito para que se possa corrigir — com o levantamento topográfico oficial do lote são centímetros.',
  'Factor de cobertura:': 'Fator de abrangência:',
  'k = {k}, que da un intervalo de ≈95 % de confianza.':
    'k = {k}, que dá um intervalo de ≈95 % de confiança.',
  'Lo que hay que ir a medir, y en qué orden': 'O que é preciso ir medir, e em que ordem',
  'El orden no es una preferencia: sale de la cuenta. Para cada medición se vuelve a propagar todo el modelo con la incertidumbre que quedaría después de medirla, y lo que se informa es cuánto baja el intervalo. Medir algo que pone el 2 % de la varianza es un viaje al campo que no cambia el resultado, y por eso no está en esta lista.':
    'A ordem não é uma preferência: sai da conta. Para cada medição, todo o modelo é propagado de novo com a incerteza que restaria depois de medi-la, e o que se informa é quanto o intervalo diminui. Medir algo que responde por 2 % da variância é uma viagem ao campo que não muda o resultado, e por isso não está nesta lista.',
  'Qué medir': 'O que medir',
  'Con qué': 'Com o quê',
  'Baja el intervalo': 'Reduz o intervalo',
  'para {magnitud}': 'para {magnitud}',
  'Con eso medido, el cálculo siguiente no es el mismo cálculo con más decimales: es otro cálculo. Es lo que convierte esta entrega en un ciclo.':
    'Com isso medido, o cálculo seguinte não é o mesmo cálculo com mais decimais: é outro cálculo. É o que transforma esta entrega em um ciclo.',
  'Por qué los números vienen con un ±': 'Por que os números vêm com um ±',
  'Porque hay un estándar internacional que dice cómo se declara un resultado medido, y es el mismo que usa un laboratorio de calibración. De ahí sale todo: una cota publicada como «±a» se convierte en incertidumbre típica dividiendo por √3; un intervalo publicado al 90 % se divide por 1,64; las incertidumbres de las entradas se combinan por la ley de propagación, que compone las derivadas del modelo y no los números sueltos; el resultado se expande por k para dar un intervalo de confianza; y la incertidumbre se imprime con dos cifras significativas y el valor se redondea al mismo lugar.':
    'Porque existe uma norma internacional que diz como se declara um resultado medido, e é a mesma que um laboratório de calibração usa. Dela sai tudo: um limite publicado como «±a» se converte em incerteza-padrão dividindo por √3; um intervalo publicado a 90 % se divide por 1,64; as incertezas das entradas se combinam pela lei de propagação, que compõe as derivadas do modelo e não os números soltos; o resultado é expandido por k para dar um intervalo de confiança; e a incerteza é impressa com dois algarismos significativos e o valor é arredondado na mesma casa.',
  'Ese último punto es el que más cambia lo que se ve en pantalla. Escribir «1.247,38 m³» cuando la incertidumbre es de 600 m³ no es más preciso: es menos honesto, porque las cifras de la derecha son ruido con aspecto de dato. Y cuando el intervalo termina siendo más ancho que el propio valor, el número sirve para saber el orden de magnitud y para decidir qué medir, no para dimensionar una obra.':
    'Esse último ponto é o que mais muda o que aparece na tela. Escrever «1.247,38 m³» quando a incerteza é de 600 m³ não é mais preciso: é menos honesto, porque os algarismos da direita são ruído com cara de dado. E quando o intervalo termina mais largo que o próprio valor, o número serve para saber a ordem de grandeza e para decidir o que medir, não para dimensionar uma obra.',
  'El modelo:': 'O modelo:',
  'Aporta': 'Contribui',
  'De dónde sale': 'De onde sai',
  '· tipo {tipo}': '· tipo {tipo}',

  // Las magnitudes, y su forma adentro de una oración
  'Superficie del predio': 'Superfície da propriedade',
  'superficie del predio': 'superfície da propriedade',
  'Desnivel entre los dos puntos': 'Desnível entre os dois pontos',
  'desnivel entre los dos puntos': 'desnível entre os dois pontos',
  'Volumen del vaso': 'Volume do vaso',
  'volumen del vaso': 'volume do vaso',

  // Los rótulos de cada entrada
  'Cota del punto alto': 'Cota do ponto alto',
  'Cota del punto bajo': 'Cota do ponto baixo',
  'Sesgo del modelo contra el nivel del mar': 'Viés do modelo em relação ao nível do mar',
  'Cota del agua (vertedero)': 'Cota da água (vertedouro)',
  'Cota media del fondo': 'Cota média do fundo',
  'Corrimiento de cada mojón': 'Deslocamento de cada marco',

  // Qué ir a medir, con qué y cuánto cuesta
  'el desnivel entre los dos puntos, en el terreno': 'o desnível entre os dois pontos, no terreno',
  'nivel de manguera, nivel óptico con mira o nivel láser con receptor':
    'nível de mangueira, nível óptico com mira ou nível laser com receptor',
  'una mañana con un ayudante para un predio chico': 'uma manhã com um ajudante para uma propriedade pequena',
  'la cota del vertedero y tres o cuatro cotas del fondo del vaso, referidas entre sí':
    'a cota do vertedouro e três ou quatro cotas do fundo do vaso, referidas entre si',
  'nivel óptico con mira desde el eje del muro, o nivel de manguera si el vaso es chico':
    'nível óptico com mira a partir do eixo do macico, ou nível de mangueira se o vaso for pequeno',
  'medio día con un ayudante': 'meio dia com um ajudante',
  'la posición de cada mojón': 'a posição de cada marco',
  'GPS diferencial o RTK, o la plancha catastral si el lote está mensurado':
    'GPS diferencial ou RTK, ou a planta cadastral se o lote tiver levantamento topográfico oficial',
  'una jornada, o un trámite si ya existe la mensura':
    'uma jornada, ou um trâmite se o levantamento topográfico oficial já existir',

  // Las plantillas del motor
  'El intervalo al {nivel} % es más ancho que el propio valor, así que este número no alcanza para dimensionar nada: sirve para saber el orden de magnitud y para decidir qué medir.':
    'O intervalo a {nivel} % é mais largo que o próprio valor, então este número não basta para dimensionar nada: serve para saber a ordem de grandeza e para decidir o que medir.',
  'Tratar las entradas como independientes daría una incertidumbre {razon} veces más chica, y sería la cuenta equivocada: varias de ellas heredan el mismo error del mismo origen y ese error no se cancela al sumarse.':
    'Tratar as entradas como independentes daria uma incerteza {razon} vezes menor, e seria a conta errada: várias delas herdam o mesmo erro da mesma origem e esse erro não se cancela ao somar.',
  'Los dos puntos están a {distancia} m y el modelo tiene celdas de {paso} m: entre ellos no hay dos mediciones, hay una interpolada dos veces. El desnivel que sale de ahí no es un dato del terreno.':
    'Os dois pontos estão a {distancia} m e o modelo tem células de {paso} m: entre eles não há duas medições, há uma interpolada duas vezes. O desnível que sai daí não é um dado do terreno.',
  'El sesgo del modelo contra el nivel del mar —{sesgo} m de incertidumbre típica— se cancela entero en una resta, así que no entra. Si entrara, este desnivel saldría con {conSesgo} m en vez de {sinSesgo} m.':
    'O viés do modelo em relação ao nível do mar —{sesgo} m de incerteza-padrão— se cancela por inteiro em uma subtração, então não entra. Se entrasse, este desnível sairia com {conSesgo} m em vez de {sinSesgo} m.',
  'La cota del agua es UNA celda y aparece en los {celdas} términos de la suma, así que su error no se promedia: se multiplica por {celdas}. Por eso la incertidumbre del volumen es, en la práctica, la superficie del espejo ({espejo} m²) por la incertidumbre punto a punto del modelo ({u} m), y no baja afinando la grilla.':
    'A cota da água é UMA célula e aparece nos {celdas} termos da soma, então seu erro não se promedia: multiplica-se por {celdas}. Por isso a incerteza do volume é, na prática, a superfície do espelho ({espejo} m²) pela incerteza ponto a ponto do modelo ({u} m), e não diminui refinando a grade.',
  'Darle a cada celda su propia cota de agua independiente —la cuenta que sale sin pensarla— daría una incertidumbre {razon} veces más chica, y sería la cuenta equivocada.':
    'Dar a cada célula sua própria cota de água independente —a conta que sai sem pensar— daria uma incerteza {razon} vezes menor, e seria a conta errada.',
  'Con celdas de {paso} m, un vaso de {espejo} m² entra en {celdas} celdas del modelo original: todo lo que se ve adentro es interpolación.':
    'Com células de {paso} m, um vaso de {espejo} m² cabe em {celdas} células do modelo original: tudo o que se vê dentro é interpolação.',
  'Cada mojón pesa según la distancia entre sus DOS vecinos, que es lo que dice la derivada: un mojón en un tramo recto casi no mueve la superficie y uno en una punta la mueve mucho.':
    'Cada marco pesa conforme a distância entre seus DOIS vizinhos, que é o que diz a derivada: um marco em um trecho reto quase não move a superfície e um numa ponta move muito.',
  'No hay una exactitud publicada para «un clic sobre una imagen satelital»: el corrimiento de cada mojón lo declara quien dibuja, y de ahí sale todo lo demás.':
    'Não há exatidão publicada para «um clique sobre uma imagem de satélite»: o deslocamento de cada marco é declarado por quem desenha, e dele sai todo o resto.',
  'No se leyó la exactitud vertical publicada de {modelo}. acequia tiene su propio criterio de intervalo de curva confiable ({intervalo} m para este modelo), pero eso dice cada cuánto tiene sentido dibujar una curva, no cuánto puede estar errada una cota: usarlo acá sería inventar una exactitud.':
    'Não se leu a exatidão vertical publicada de {modelo}. acequia tem seu próprio critério de intervalo de curva confiável ({intervalo} m para este modelo), mas isso diz a cada quanto faz sentido desenhar uma curva, não quanto uma cota pode estar errada: usá-lo aqui seria inventar uma exatidão.',
  '{modelo} publica una exactitud vertical relativa de {relativa} m al 90 %, pero sin decir sobre qué distancia vale. El error entre dos celdas vecinas no es el mismo que entre dos celdas a 100 km, así que ese número no se puede propagar a un desnivel ni a un volumen.':
    '{modelo} publica uma exatidão vertical relativa de {relativa} m a 90 %, mas sem dizer sobre que distância vale. O erro entre duas células vizinhas não é o mesmo que entre duas células a 100 km, então esse número não pode ser propagado a um desnível nem a um volume.',
  '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confianza).':
    '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confiança).',
  '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confianza — un {relativa} %).':
    '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confiança — {relativa} %).',
  '(z_alta + b) − (z_baja + b), las dos cotas del mismo modelo de elevación y su sesgo común b':
    '(z_alta + b) − (z_baja + b), as duas cotas do mesmo modelo de elevação e seu viés comum b',
  'V = A_celda · Σ (z_agua − z_i), con {celdas} celdas de {area} m²':
    'V = A_célula · Σ (z_água − z_i), com {celdas} células de {area} m²',
  'fórmula del cordón de zapato sobre {mojones} mojones; la ec. (10) del GUM aplicada a sus derivadas da u(A) = σ·√(Σ|Pᵢ₊₁ − Pᵢ₋₁|²/4), y acá ese factor vale {factor} m':
    'fórmula do cadarço de sapato sobre {mojones} marcos; a eq. (10) do GUM aplicada às suas derivadas dá u(A) = σ·√(Σ|Pᵢ₊₁ − Pᵢ₋₁|²/4), e aqui esse fator vale {factor} m',
  'error lineal punto a punto al 90 % de {modelo}, dividido por 1,64 (GUM 4.3.4)':
    'erro linear ponto a ponto a 90 % de {modelo}, dividido por 1,64 (GUM 4.3.4)',
  'ídem, del mismo modelo y la misma zona': 'idem, do mesmo modelo e da mesma zona',
  'error punto a punto al 90 % de {modelo} ÷ 1,64. Entra una vez por celda inundada, así que pesa {celdas} veces.':
    'erro ponto a ponto a 90 % de {modelo} ÷ 1,64. Entra uma vez por célula inundada, então pesa {celdas} vezes.',
  'ídem, pero promediada sobre {celdas} celdas independientes, así que baja en √{celdas} = {raiz}':
    'idem, mas promediada sobre {celdas} células independentes, então diminui em √{celdas} = {raiz}',
  'parte sistemática de la exactitud absoluta publicada. Entra en las dos cotas con el mismo signo, así que la resta lo cancela: su aporte es exactamente cero.':
    'parte sistemática da exatidão absoluta publicada. Entra nas duas cotas com o mesmo sinal, então a subtração a cancela: sua contribuição é exatamente zero.',
  'el vaso es una diferencia de cotas del mismo modelo, así que el sesgo se cancela: aporta cero.':
    'o vaso é uma diferença de cotas do mesmo modelo, então o viés se cancela: contribui zero.',
  'lo declara quien dibujó el predio: no hay exactitud publicada para un clic sobre una imagen satelital':
    'declara-o quem desenhou a propriedade: não há exatidão publicada para um clique sobre uma imagem de satélite',

  // La base de la exactitud relativa, y la única etiqueta de relieve que es prosa
  'punto a punto dentro de un área de 1° × 1°': 'ponto a ponto dentro de uma área de 1° × 1°',
  'DEM propio': 'MDE próprio',
  // Los otros nueve son nombres de producto y se escriben igual. Están porque
  // el contrato del guardia pide portugués para todo rótulo que pase por el
  // borde, y porque la única manera de que «DEM propio» no se escape es que
  // la tabla entera esté declarada.
  'Copernicus GLO-30': 'Copernicus GLO-30',
  'SRTM 30 m': 'SRTM 30 m',
  'Terrarium (SRTM/GMTED)': 'Terrarium (SRTM/GMTED)',
  'USGS 3DEP': 'USGS 3DEP',
  'IGN RGE ALTI': 'IGN RGE ALTI',
  'IGN España MDT': 'IGN España MDT',
  'HRDEM Canadá': 'HRDEM Canadá',
  'AHN Países Bajos': 'AHN Países Bajos',
  'swissALTI3D': 'swissALTI3D',

  // ─── La bitácora de campo sobre el mapa ───────────────────────────────────
  'No se pudo leer lo que anotaste en este predio.':
    'Não foi possível ler o que você anotou nesta propriedade.',
  'Leyendo…': 'Lendo…',
  'Probar de nuevo': 'Tentar de novo',
  'Es para mirar: no sale en el plano que se exporta.':
    'É só para ver: não sai na planta exportada.',
  'Anotar o borrar': 'Anotar ou apagar',
  'Medido en el campo: {valor} {unidad}': 'Medido em campo: {valor} {unidad}',
  'Foto de campo': 'Foto de campo',
  'No se pudieron traer todas las fotos.': 'Não foi possível trazer todas as fotos.',

  // Las categorías, con el ejemplo que muestra el formulario.
  'Obra de agua': 'Obra de água',
  'Cómo respondió una zanja, un camellón, un canal o el vertedero de una represa.':
    'Como respondeu uma vala, um camalhão, um canal ou o vertedouro de uma barragem.',
  'Nivel de la represa, una vertiente que apareció, un bajo anegado, un pozo.':
    'Nível da barragem, uma mina de água que apareceu, uma baixada alagada, um poço.',
  'Erosión': 'Erosão',
  'Una cárcava nueva, un socavón, una barranca que se corrió.':
    'Uma voçoroca nova, um solapamento, um barranco que cedeu.',
  'Una calicata, una capa dura, un piso de arado, dónde se encharca y no infiltra.':
    'Uma trincheira, uma camada dura, um pé de arado, onde encharca e não infiltra.',
  'Una plantación, el rebrote después del pastoreo, cobertura muerta, una especie que apareció.':
    'Um plantio, a rebrota depois do pastejo, cobertura morta, uma espécie que apareceu.',
  'Ganado': 'Gado',
  'Dónde pastorearon, un abrevadero, un alambrado, el estado de un potrero.':
    'Onde pastejaram, um bebedouro, uma cerca, o estado de um piquete.',
  'Lo que pasó': 'O que aconteceu',
  'La tormenta del sábado, una helada, granizo, una seca que se estira.':
    'A tempestade de sábado, uma geada, granizo, uma seca que se prolonga.',
  'Otro': 'Outro',
  'Lo que no entra en ninguna de las anteriores.':
    'O que não entra em nenhuma das anteriores.',

  // Los meses abreviados de `lib/fechaCorta.ts`. En minúscula y aparte de los
  // de los gráficos («Ene»), porque la clave es el rótulo tal cual se imprime.
  'ene': 'jan',
  'feb': 'fev',
  'mar': 'mar',
  'abr': 'abr',
  'may': 'mai',
  'jun': 'jun',
  'jul': 'jul',
  'ago': 'ago',
  'sep': 'set',
  'oct': 'out',
  'nov': 'nov',
  'dic': 'dez',

  // ─── La bitácora de campo ──────────────────────────────────────────────────
  'La memoria del predio': 'A memória da propriedade',
  'Lo que viste parado en el lugar: cómo trabajó una zanja en la tormenta, hasta dónde llegó el agua en la represa, la cárcava que antes no estaba. Todo lo demás que acequia sabe de este predio lo calculó a partir de datos de satélite; esto lo sabe porque fuiste.':
    'O que você viu estando no lugar: como uma vala trabalhou na tempestade, até onde a água chegou na barragem, a voçoroca que antes não estava. Todo o resto que acequia sabe desta propriedade foi calculado a partir de dados de satélite; isto se sabe porque você foi.',
  '*No es la bitácora de diseño.* Esa es la Escala de permanencia del mapa, donde se anota lo que se decidió. Acá va lo que pasó, y no se deshace: una decisión se revisa, una tormenta no.':
    '*Não é o diário de projeto.* Esse é a Escala de permanência do mapa, onde se anota o que foi decidido. Aqui vai o que aconteceu, e isso não se desfaz: uma decisão se revisa, uma tempestade não.',
  'Este navegador no sabe dónde está. Escribí las coordenadas.':
    'Este navegador não sabe onde está. Escreva as coordenadas.',
  'No se pudo tomar la ubicación. Escribí las coordenadas o usá el centro del predio.':
    'Não foi possível obter a localização. Escreva as coordenadas ou use o centro da propriedade.',
  'Anotado.': 'Anotado.',
  'No se pudo guardar la entrada.': 'Não foi possível salvar a anotação.',
  '¿Borrar esta entrada y su foto? No se puede deshacer.':
    'Apagar esta anotação e a foto dela? Não dá para desfazer.',
  'No se pudo borrar la entrada.': 'Não foi possível apagar a anotação.',
  'La bitácora se anota sobre un proyecto guardado, porque lo que se registra es lo que pasó en *ese* predio. Dibujá el terreno en el mapa y guardalo; después volvé acá.':
    'As anotações se fazem sobre um projeto salvo, porque o que se registra é o que aconteceu *naquela* propriedade. Desenhe o terreno no mapa e salve; depois volte aqui.',
  '*La bitácora todavía no está instalada en la base.* La pantalla está publicada, pero la tabla que guarda las entradas no se creó. Nada de lo que cargues acá se guardaría, así que el formulario no se muestra.':
    '*O caderno ainda não está instalado na base de dados.* A tela está publicada, mas a tabela que guarda as anotações não foi criada. Nada do que você carregasse aqui seria salvo, então o formulário não aparece.',
  'Ir a anotar lo que viste': 'Ir anotar o que você viu',
  'Anotar lo que viste': 'Anotar o que você viu',
  '¿Cuándo pasó?': 'Quando aconteceu?',
  '¿De qué se trata?': 'Do que se trata?',
  '¿Qué viste?': 'O que você viu?',
  'La zanja de la loma trabajó toda la tormenta y desbordó por el extremo norte, donde el camellón quedó bajo.':
    'A vala do alto trabalhou durante toda a tempestade e transbordou pela ponta norte, onde o camalhão ficou baixo.',
  '¿Dónde?': 'Onde?',
  'Buscando…': 'Procurando…',
  'Estoy acá (GPS)': 'Estou aqui (GPS)',
  'El centro del predio': 'O centro da propriedade',
  '¿Mediste algo? (opcional)': 'Mediu alguma coisa? (opcional)',
  'Unidad…': 'Unidade…',
  'Lo que midas queda guardado como medición tuya, con la fecha, y no se mezcla nunca con lo que calcularon los análisis: son dos cosas distintas y la app las muestra separadas.':
    'O que você medir fica salvo como medição sua, com a data, e nunca se mistura com o que as análises calcularam: são duas coisas diferentes e o app as mostra separadas.',
  'Cómo medir el suelo cubierto': 'Como medir o solo coberto',
  'Fotos (hasta {maximo})': 'Fotos (até {maximo})',
  'sacar': 'tirar',
  'Anotar': 'Anotar',
  'Lo anotado': 'O que foi anotado',
  'No se pudo leer lo anotado.': 'Não foi possível ler as anotações.',
  'Todavía no hay ninguna entrada en este predio. La primera suele ser la foto de una obra después de la primera lluvia fuerte: es la única forma de saber si funcionó.':
    'Ainda não há nenhuma anotação nesta propriedade. A primeira costuma ser a foto de uma obra depois da primeira chuva forte: é a única maneira de saber se funcionou.',
  'borrar': 'apagar',
  'La entrada tiene que pertenecer a un proyecto guardado.':
    'A anotação tem que pertencer a um projeto salvo.',
  'Poné la fecha en que pasó.': 'Coloque a data em que aconteceu.',
  'Esa fecha no existe.': 'Essa data não existe.',
  'No se puede anotar algo que todavía no pasó.':
    'Não dá para anotar algo que ainda não aconteceu.',
  'Falta el punto donde pasó: tocá «Estoy acá», usá el centro del predio o escribí las coordenadas.':
    'Falta o ponto onde aconteceu: toque em «Estou aqui», use o centro da propriedade ou escreva as coordenadas.',
  'Elegí de qué se trata.': 'Escolha do que se trata.',
  'Escribí qué viste. Una foto sola no dice qué se estaba mirando.':
    'Escreva o que você viu. Uma foto sozinha não diz o que se estava olhando.',
  'La nota no puede pasar de {maximo} caracteres.':
    'A nota não pode passar de {maximo} caracteres.',
  'La medición tiene que ser un número.': 'A medição tem que ser um número.',
  'Una medición sin unidad es un número sin significado: elegí la unidad.':
    'Uma medição sem unidade é um número sem significado: escolha a unidade.',
  'Pusiste la unidad pero no el valor medido.': 'Você colocou a unidade, mas não o valor medido.',
  'Hasta {maximo} fotos por entrada.': 'Até {maximo} fotos por anotação.',
  'milímetros (lluvia del pluviómetro, espesor)': 'milímetros (chuva do pluviômetro, espessura)',
  'centímetros': 'centímetros',
  'metros (profundidad, altura, largo)': 'metros (profundidade, altura, comprimento)',
  'metros cúbicos': 'metros cúbicos',
  'litros por segundo (caudal de una vertiente o una salida)':
    'litros por segundo (vazão de uma mina de água ou de uma saída)',
  'hectáreas': 'hectares',
  'por ciento (cobertura, humedad declarada por un aparato)':
    'por cento (cobertura, umidade informada por um aparelho)',

  // ─── Cómo medir el suelo cubierto ──────────────────────────────────────────
  'Elegí un lugar que represente al campo, parate donde vas a empezar y tocá «Estoy acá».':
    'Escolha um lugar que represente o campo, pare onde vai começar e toque em «Estou aqui».',
  'Hacé una marca en la punta de la bota y caminá derecho. Cada dos pasos, mirá qué hay debajo de la marca.':
    'Faça uma marca na ponta da bota e caminhe em linha reta. A cada dois passos, olhe o que há debaixo da marca.',
  'Si hay pasto u hojarasca, o lo tapa un arbusto, está cubierto. Si es tierra o piedra a la vista, no.':
    'Se há capim ou serrapilheira, ou se um arbusto o tapa, está coberto. Se é terra ou pedra à vista, não.',
  'Contá {puntos} puntos. Los que estaban cubiertos son el porcentaje: anotalo donde dice «¿Mediste algo?».':
    'Conte {puntos} pontos. Os que estavam cobertos são a porcentagem: anote onde diz «Mediu alguma coisa?».',
  'Agregá en la nota para qué lado caminaste. El año que viene repetilo igual, en la misma época y desde el mismo punto.':
    'Acrescente na nota para que lado você caminhou. No ano que vem repita igual, na mesma época e a partir do mesmo ponto.',
  'Es el método del punto al paso (Evans y Love, 1957).':
    'É o método do ponto a passo (Evans e Love, 1957).',
  'Suelo cubierto, {puntos} puntos al paso.': 'Solo coberto, {puntos} pontos a passo.',

  // ─── Los días y las fechas de una medición ─────────────────────────────────
  'domingo': 'domingo',
  'lunes': 'segunda',
  'martes': 'terça',
  'miércoles': 'quarta',
  'jueves': 'quinta',
  'viernes': 'sexta',
  'sábado': 'sábado',
  'hace menos de una hora': 'há menos de uma hora',
  'hace una hora': 'há uma hora',
  'hace {horas} horas': 'há {horas} horas',

  // ─── El pronóstico del predio ──────────────────────────────────────────────
  'No se pudo traer el pronóstico.': 'Não foi possível trazer a previsão.',
  'Lo que viene': 'O que vem por aí',
  'Trayendo el pronóstico del predio…': 'Trazendo a previsão da propriedade…',
  'Pronóstico del predio': 'Previsão da propriedade',
  'Nada que amerite ir a ver: no se pronostican lluvias grandes para este punto ni mínimas bajo cero en los próximos días.':
    'Nada que justifique ir ver: não há previsão de chuvas grandes para este ponto nem de mínimas abaixo de zero nos próximos dias.',
  'Mínima': 'Mínima',
  'Máxima': 'Máxima',
  'Sin la serie climática de este punto no se puede decir si una lluvia es grande acá: los milímetros están, los avisos de lluvia no. Los de helada no la necesitan.':
    'Sem a série climática deste ponto não dá para dizer se uma chuva é grande aqui: os milímetros aparecem, os avisos de chuva não. Os de geada não precisam dela.',
  'Buscando la serie climática del punto para saber si esta lluvia es grande acá…':
    'Buscando a série climática do ponto para saber se esta chuva é grande aqui…',
  'modelo corrido {cuando}': 'modelo rodado {cuando}',
  'MET Norway, Locationforecast 2.0 (modelo global, 9 días)':
    'MET Norway, Locationforecast 2.0 (modelo global, 9 dias)',
  'Datos del Instituto Meteorológico de Noruega (MET Norway)':
    'Dados do Instituto Meteorológico da Noruega (MET Norway)',
  'Se pronostican {mm} mm de lluvia en el día. Una lluvia diaria así vuelve acá cada {retorno} años.':
    'A previsão é de {mm} mm de chuva no dia. Uma chuva diária assim volta aqui a cada {retorno} anos.',
  'Se pronostican {mm} mm de lluvia en el día: una lluvia que en este punto vuelve cada {retorno} años.':
    'A previsão é de {mm} mm de chuva no dia: uma chuva que neste ponto volta a cada {retorno} anos.',
  'Se pronostican {mm} mm de lluvia en el día, más que la lluvia diaria que en este punto vuelve cada 100 años.':
    'A previsão é de {mm} mm de chuva no dia, mais que a chuva diária que neste ponto volta a cada 100 anos.',
  'La mínima baja a {tmin} °C.': 'A mínima cai a {tmin} °C.',
  'Es el día de ir a ver la obra trabajando: por dónde entra el agua, si el vertedero descarga, hasta dónde sube la represa. Miralo desde un lugar alto: no cruces agua que corre ni te pares aguas abajo de un muro. Si hay movimiento de tierra abierto, conviene taparlo antes.':
    'É o dia de ir ver a obra trabalhando: por onde a água entra, se o vertedouro descarrega, até onde a barragem sobe. Olhe de um lugar alto: não atravesse água correndo nem fique a jusante de um barramento. Se há movimento de terra aberto, convém cobri-lo antes.',
  'Mirá la plantación nueva y dónde se queda el aire frío. Lo que veas, anotalo.':
    'Olhe a plantação nova e onde o ar frio fica parado. O que você vir, anote.',

  // ─── Los avisos de lluvia por correo ───────────────────────────────────────
  'No se pudo leer si los tenés prendidos. Recargá la página para probar de nuevo.':
    'Não foi possível ler se eles estão ligados. Recarregue a página para tentar de novo.',
  'No se pudieron actualizar los avisos con el lugar nuevo del predio.':
    'Não foi possível atualizar os avisos com o novo lugar da propriedade.',
  'No se pudieron apagar. Siguen prendidos: probá de nuevo.':
    'Não foi possível desligar. Continuam ligados: tente de novo.',
  'No se pudieron prender. Probá de nuevo.': 'Não foi possível ligar. Tente de novo.',
  'Avisame por correo antes de una lluvia grande': 'Me avise por e-mail antes de uma chuva grande',
  'Para prenderlos hace falta la serie climática de este punto, que dice qué lluvia es grande acá.':
    'Para ligá-los é preciso a série climática deste ponto, que diz que chuva é grande aqui.',
  'A {correo}, hasta {dias} días antes, si se pronostican {mm} mm o más en un día: la lluvia que acá vuelve cada {anios} años. Es un pronóstico, no una alerta oficial.':
    'Para {correo}, até {dias} dias antes, se a previsão for de {mm} mm ou mais em um dia: a chuva que aqui volta a cada {anios} anos. É uma previsão, não um alerta oficial.',
  'Última revisión: {cuando}. Se revisa una vez por día.':
    'Última revisão: {cuando}. A revisão é feita uma vez por dia.',
  'Todavía no se revisó: se revisa una vez por día.':
    'Ainda não foi revisado: a revisão é feita uma vez por dia.',
  'Hace más de dos días que no se puede revisar este predio. Por ahora no cuentes con el correo: seguí el pronóstico por tu cuenta.':
    'Faz mais de dois dias que não é possível revisar esta propriedade. Por enquanto não conte com o e-mail: acompanhe a previsão por sua conta.',

  // ─── El espejo de agua, desde el satélite ──────────────────────────────────
  'Cómo viene el agua': 'Como está a água',
  'Midiendo el espejo de agua del predio desde satélite…':
    'Medindo o espelho de água da propriedade por satélite…',
  'El espejo de agua del predio': 'O espelho de água da propriedade',
  'Despejado': 'Sem nuvens',
  'tapado': 'encoberto',
  'muy chico': 'muito pequeno',
  'Se mide con el índice NDWI sobre imágenes de 10 m por píxel, descartando las fechas con menos del {minimo} % del predio despejado. Un techo metálico o un manto de nieve pueden contarse como agua, y un espejo chico queda dentro del error de borde: esto dice cómo viene, no reemplaza ir a medir.':
    'Mede-se com o índice NDWI sobre imagens de 10 m por pixel, descartando as datas com menos de {minimo} % da propriedade sem nuvens. Um telhado metálico ou um manto de neve podem contar como água, e um espelho pequeno fica dentro do erro de borda: isto diz como está, não substitui ir medir.',
  'Copernicus Sentinel-2 L2A, índice NDWI (McFeeters, 1996)':
    'Copernicus Sentinel-2 L2A, índice NDWI (McFeeters, 1996)',
  'En ese período no hubo ninguna imagen utilizable del predio.':
    'Nesse período não houve nenhuma imagem aproveitável da propriedade.',
  'Las {fechas} fechas con imagen quedaron tapadas por nubes. No hay medición, pero tampoco quiere decir que no haya agua.':
    'As {fechas} datas com imagem ficaram encobertas por nuvens. Não há medição, mas isso também não quer dizer que não haja água.',
  'El {fecha} había {ha} ha de espejo de agua adentro del predio.':
    'Em {fecha} havia {ha} ha de espelho de água dentro da propriedade.',
  'El espejo creció de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'O espelho cresceu de {antes} para {ahora} ha entre {fecha_antes} e {fecha_ahora}.',
  'El espejo bajó de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'O espelho diminuiu de {antes} para {ahora} ha entre {fecha_antes} e {fecha_ahora}.',
  'El espejo se mantuvo cerca de {ha} ha entre el {fecha_antes} y el {fecha_ahora}.':
    'O espelho se manteve perto de {ha} ha entre {fecha_antes} e {fecha_ahora}.',
  'Hay agua adentro del predio, pero el espejo es más chico que {minimo} ha y a 10 m por píxel eso es todo borde: se ve que está, no cuánto mide.':
    'Há água dentro da propriedade, mas o espelho é menor que {minimo} ha e a 10 m por pixel isso é tudo borda: dá para ver que está ali, não quanto mede.',
  'No se detectó agua abierta adentro del predio en ninguna de las {fechas} fechas despejadas.':
    'Não foi detectada água aberta dentro da propriedade em nenhuma das {fechas} datas sem nuvens.',
  'Si el agua subió, es el momento de ver hasta dónde llegó y si el vertedero trabajó. Sacá la foto desde el mismo lugar de la vez anterior.':
    'Se a água subiu, é a hora de ver até onde chegou e se o vertedouro trabalhou. Tire a foto do mesmo lugar da vez anterior.',
  'Una bajada fuerte puede ser consumo, evaporación o una pérdida. Mirá el pie del muro y el vaso.':
    'Uma queda forte pode ser consumo, evaporação ou uma perda. Olhe o pé do barramento e a bacia de acumulação.',
  'No se pudo medir el espejo de agua.': 'Não foi possível medir o espelho de água.',

  // ─── El vigor de la vegetación, desde el satélite ──────────────────────────
  '{min} a {max}': '{min} a {max}',
  'Cómo viene la vegetación': 'Como está a vegetação',
  'Midiendo el vigor de la vegetación. La primera vez puede tardar casi un minuto: son unos diez años de imágenes de este predio.':
    'Medindo o vigor da vegetação. A primeira vez pode levar quase um minuto: são uns dez anos de imagens desta propriedade.',
  'El vigor del campo, contra sus propios años':
    'O vigor do campo, comparado com seus próprios anos',
  'El servicio no alcanzó a entregar {anios}, así que la comparación está hecha con menos años. Volvé a abrir esta pantalla en un rato: lo que ya llegó queda guardado y se piden sólo los que faltan.':
    'O serviço não conseguiu entregar {anios}, então a comparação foi feita com menos anos. Abra esta tela de novo daqui a pouco: o que já chegou fica salvo e só se pedem os que faltam.',
  'Vigor, mes por mes': 'Vigor, mês a mês',
  'Agua en la vegetación, mes por mes': 'Água na vegetação, mês a mês',
  'Los mismos datos, en una tabla': 'Os mesmos dados, em uma tabela',
  'Vigor': 'Vigor',
  'Otros años': 'Outros anos',
  'Fecha por fecha': 'Data por data',
  'Cada fila es una pasada del satélite. Las que dicen «tapado» tenían menos del {minimo} % del predio a la vista y no entran en ninguna cuenta.':
    'Cada linha é uma passagem do satélite. As que dizem «encoberto» tinham menos de {minimo} % da propriedade à vista e não entram em nenhuma conta.',
  '*El vigor no tiene un valor bueno.* Es el índice NDVI: qué tan verde y tupida está la vegetación, de 0 en el suelo pelado a cerca de 1 en un monte en plena hoja. Un pastizal sano de una zona seca da un número que en una húmeda sería malo, y por eso se compara con este mismo campo en los mismos meses. Un cambio se nombra recién cuando pasa de {cambio}, que es lo que la medición distingue.':
    '*O vigor não tem um valor bom.* É o índice NDVI: quão verde e fechada está a vegetação, de 0 no solo exposto a perto de 1 em uma mata em plena folha. Um campo nativo sadio de uma zona seca dá um número que em uma úmida seria ruim, e por isso se compara com este mesmo campo nos mesmos meses. Só se fala em mudança quando ela passa de {cambio}, que é o que a medição distingue.',
  'Es el promedio de todo el predio, sin el agua, en píxeles de {lado} m. Una cosecha, un lote arado o un cambio de cultivo lo mueven igual que una seca. El agua es el índice NDMI: la que hay en las hojas y en el suelo a la vista, no la que hay en profundidad. La lluvia sale de una grilla de unos 50 km: sirve para saber si llovió más o menos que otros años, no cuánto llovió en tu predio.':
    'É a média de toda a propriedade, sem a água, em pixels de {lado} m. Uma colheita, um talhão arado ou uma troca de cultura mexem nela tanto quanto uma seca. A água é o índice NDMI: a que há nas folhas e no solo à vista, não a que há em profundidade. A chuva sai de uma grade de uns 50 km: serve para saber se choveu mais ou menos que em outros anos, não quanto choveu na sua propriedade.',
  'Los últimos doce meses': 'Os últimos doze meses',
  'Entre qué valores anduvo en los años anteriores': 'Entre que valores andou nos anos anteriores',
  'El del medio': 'O do meio',
  '{titulo}. Con las flechas se recorre mes por mes; los mismos datos están en la tabla de abajo.':
    '{titulo}. Com as setas se percorre mês a mês; os mesmos dados estão na tabela abaixo.',
  'sin una pasada despejada': 'sem uma passagem sem nuvens',
  'Otros años: {min} a {max}': 'Outros anos: {min} a {max}',
  'Lluvia: {mm} mm': 'Chuva: {mm} mm',
  'Copernicus Sentinel-2 L2A, índices NDVI (Rouse et al., 1974) y NDMI (Gao, 1996; Wilson y Sader, 2002)':
    'Copernicus Sentinel-2 L2A, índices NDVI (Rouse et al., 1974) e NDMI (Gao, 1996; Wilson e Sader, 2002)',
  'NASA POWER, precipitación diaria corregida (PRECTOTCORR)':
    'NASA POWER, precipitação diária corrigida (PRECTOTCORR)',
  'Píxeles de {lado} m que entran en el predio: {pixeles}. Hacen falta {minimo}: con menos, casi todo lo que se mide es el borde, mezclado con lo del vecino.':
    'Pixels de {lado} m que cabem na propriedade: {pixeles}. São necessários {minimo}: com menos, quase tudo o que se mede é a borda, misturada com a do vizinho.',
  'No hubo ninguna pasada con el predio despejado, así que no hay vigor para mostrar.':
    'Não houve nenhuma passagem com a propriedade sem nuvens, então não há vigor para mostrar.',
  'En {mes} de {anio} no hubo ninguna pasada con el predio despejado. Ese mes no tiene medición y no se completa con los de al lado.':
    'Em {mes} de {anio} não houve nenhuma passagem com a propriedade sem nuvens. Esse mês não tem medição e não se completa com os vizinhos.',
  'En {mes} de {anio} el vigor fue {valor}. Para saber si es mucho o poco en este campo hacen falta {minimo} años anteriores con {mes} medido, y por ahora hay {n}.':
    'Em {mes} de {anio} o vigor foi {valor}. Para saber se é muito ou pouco neste campo são necessários {minimo} anos anteriores com {mes} medido, e por enquanto há {n}.',
  'En {mes} de {anio} el vigor fue {valor}, más bajo que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'Em {mes} de {anio} o vigor foi {valor}, mais baixo que o habitual: em {n} anos anteriores {mes} deu entre {min} e {max}, com {mediana} no meio.',
  'En {mes} de {anio} el vigor fue {valor}, dentro de lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'Em {mes} de {anio} o vigor foi {valor}, dentro do habitual: em {n} anos anteriores {mes} deu entre {min} e {max}, com {mediana} no meio.',
  'En {mes} de {anio} el vigor fue {valor}, más alto que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.':
    'Em {mes} de {anio} o vigor foi {valor}, mais alto que o habitual: em {n} anos anteriores {mes} deu entre {min} e {max}, com {mediana} no meio.',
  'La vegetación tiene menos agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'A vegetação tem menos água que o habitual para {mes}: {valor}, contra {mediana} no meio dos outros anos.',
  'La vegetación tiene el agua habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'A vegetação tem a água habitual para {mes}: {valor}, contra {mediana} no meio dos outros anos.',
  'La vegetación tiene más agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.':
    'A vegetação tem mais água que o habitual para {mes}: {valor}, contra {mediana} no meio dos outros anos.',
  'No hay lluvia medida para esos meses, así que no se puede decir cuánto de eso lo hizo el cielo.':
    'Não há chuva medida para esses meses, então não dá para dizer quanto disso foi o céu que fez.',
  'Llovió menos: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. La seca alcanza para explicarlo y esto no dice nada malo del manejo.':
    'Choveu menos: {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos. A seca basta para explicar e isto não diz nada de ruim do manejo.',
  'No es por falta de lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'Não é por falta de chuva: caíram {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos.',
  'Y con menos lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El campo sostuvo el verde con menos agua.':
    'E com menos chuva: {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos. O campo sustentou o verde com menos água.',
  'La lluvia también fue la habitual: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'A chuva também foi a habitual: {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos.',
  'Y con más lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El agua de más no se convirtió en más pasto.':
    'E com mais chuva: {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos. A água a mais não virou mais pasto.',
  'Llovió más: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. Con más agua el campo se pone más verde, así que esto todavía no es una mejora.':
    'Choveu mais: {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos. Com mais água o campo fica mais verde, então isto ainda não é uma melhora.',
  'No es por la lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.':
    'Não é pela chuva: caíram {mm} mm entre {desde} e {hasta}, contra {mediana} no meio desses mesmos anos.',
  'Andá a ver qué cambió. Un pastoreo más cargado, un corte, una cosecha, una helada, una plaga o el fuego dan exactamente este número, y desde arriba no se distinguen.':
    'Vá ver o que mudou. Um pastoreio mais pesado, um corte, uma colheita, uma geada, uma praga ou o fogo dão exatamente este número, e de cima não se distinguem.',
  'Andá a ver dónde está más verde. Si es donde hiciste la obra, el descanso o la plantación, sacá la foto y anotalo.':
    'Vá ver onde está mais verde. Se for onde você fez a obra, o descanso ou a plantação, tire a foto e anote.',
  'Andá a ver por dónde se fue el agua después de la última lluvia fuerte: si corrió, si se encharcó o si el suelo está pelado.':
    'Vá ver por onde a água foi embora depois da última chuva forte: se correu, se encharcou ou se o solo está exposto.',
  'No se pudo medir el vigor de la vegetación.': 'Não foi possível medir o vigor da vegetação.',

  // ─── El indicador de regeneración hídrica ──────────────────────────────────
  'Regeneración hídrica': 'Regeneração hídrica',
  '¿El predio se está regenerando?': 'A propriedade está se regenerando?',
  'No se pudieron leer los datos del proyecto. Volvé a abrir esta pantalla en un rato.':
    'Não foi possível ler os dados do projeto. Abra esta tela de novo daqui a pouco.',
  'Esperando lo que mide el satélite. El resultado sale cuando llega todo, para no decir una cosa ahora y otra en un minuto.':
    'Esperando o que o satélite mede. O resultado sai quando chega tudo, para não dizer uma coisa agora e outra daqui a um minuto.',
  'Leyendo el proyecto…': 'Lendo o projeto…',
  'El satélite no contestó del todo, así que falta parte de lo que mide.':
    'O satélite não respondeu por completo, então falta parte do que ele mede.',
  'Para saberlo mejor': 'Para saber melhor',
  'Medir el suelo cubierto': 'Medir o solo coberto',
  'Cómo se arma y de dónde sale': 'Como se monta e de onde sai',
  '*No hay una nota, y es a propósito.* Para sumar todo en un número habría que decidir cuánto carbono vale un milímetro de agua, y eso no lo publicó nadie. Se usa la regla del indicador ODS 15.3.1 de Naciones Unidas para juntar partes que no se suman: si una empeora, el conjunto empeora. Las partes son otras, así que esto no es ese indicador.':
    '*Não há uma nota, e é de propósito.* Para somar tudo em um número seria preciso decidir quanto carbono vale um milímetro de água, e isso ninguém publicou. Usa-se a regra do indicador ODS 15.3.1 das Nações Unidas para juntar partes que não se somam: se uma piora, o conjunto piora. As partes são outras, então isto não é esse indicador.',
  'Se califican la cobertura y el agua que entra al suelo, porque se pueden volver a medir y se sabe cuánto error tienen. El agua guardada y el carbono se muestran sin calificar.':
    'Avaliam-se a cobertura e a água que entra no solo, porque podem ser medidas de novo e se sabe quanto erro têm. A água guardada e o carbono aparecem sem avaliação.',
  'El suelo cubierto se compara con el mismo lugar, a menos de {radio} m, y en la misma época de otro año, con hasta {dias} días de diferencia. Esos dos números son criterio de acequia. Un cambio se nombra desde {cambio} puntos: es lo que pueden diferir dos caminatas de {puntos} puntos sin que haya cambiado nada. Si mediste en varios lugares, cuenta el que más cayó.':
    'O solo coberto se compara com o mesmo lugar, a menos de {radio} m, e na mesma época de outro ano, com até {dias} dias de diferença. Esses dois números são critério de acequia. Só se fala em mudança a partir de {cambio} pontos: é o que podem diferir duas caminhadas de {puntos} pontos sem que nada tenha mudado. Se você mediu em vários lugares, vale o que mais caiu.',
  'Las mediciones salen de esta bitácora: son las que traen un porcentaje y dicen «suelo cubierto» en la nota.':
    'As medições saem deste caderno: são as que trazem uma porcentagem e dizem «solo coberto» na nota.',
  'Naciones Unidas, metadatos del indicador ODS 15.3.1, principio «One Out, All Out»':
    'Nações Unidas, metadados do indicador ODS 15.3.1, princípio «One Out, All Out»',
  'USDA NRCS, TR-55 «Urban Hydrology for Small Watersheds», 2.ª ed. (1986), tablas 2-2c y 2-2d':
    'USDA NRCS, TR-55 «Urban Hydrology for Small Watersheds», 2.ª ed. (1986), tabelas 2-2c e 2-2d',
  'Evans y Love (1957), «The Step-Point Method of Sampling», J. Range Management 10, 208-212':
    'Evans e Love (1957), «The Step-Point Method of Sampling», J. Range Management 10, 208-212',
  'Evans y Geerken (2004) y Wessels et al. (2007), J. Arid Environments 57 y 68: el vigor sin la lluvia':
    'Evans e Geerken (2004) e Wessels et al. (2007), J. Arid Environments 57 e 68: o vigor sem a chuva',
  'Agua guardada': 'Água guardada',
  'Agua que entra al suelo': 'Água que entra no solo',
  'Carbono del suelo': 'Carbono do solo',
  'el agua que entra al suelo': 'a água que entra no solo',
  'la cobertura': 'a cobertura',
  'Hay un retroceso: {lineas}. Mientras una parte empeora no se puede decir que el predio se esté regenerando, aunque otra mejore.':
    'Há um retrocesso: {lineas}. Enquanto uma parte piora não dá para dizer que a propriedade esteja se regenerando, mesmo que outra melhore.',
  'Hay una mejora: {lineas}. De lo que se puede comparar, nada empeoró.':
    'Há uma melhora: {lineas}. Do que se pode comparar, nada piorou.',
  'No se distingue un cambio en lo que se puede comparar: {lineas}. No quiere decir que esté igual, sino que la diferencia es más chica que el error de medirla.':
    'Não se distingue uma mudança no que se pode comparar: {lineas}. Não quer dizer que esteja igual, e sim que a diferença é menor que o erro de medi-la.',
  'Todavía no hay con qué decir si el predio se está regenerando. Esto es el punto de partida.':
    'Ainda não há com que dizer se a propriedade está se regenerando. Este é o ponto de partida.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles: lo mismo que si {mm} mm de lluvia se quedaran en todo el predio.':
    'As reservas carregadas no projeto guardam {m3} m³ úteis: o mesmo que se {mm} mm de chuva ficassem em toda a propriedade.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles. Repartidos en todo el predio no llegan a una décima de milímetro de lluvia.':
    'As reservas carregadas no projeto guardam {m3} m³ úteis. Distribuídos em toda a propriedade não chegam a um décimo de milímetro de chuva.',
  'Las reservas cargadas en el proyecto guardan {m3} m³ útiles.':
    'As reservas carregadas no projeto guardam {m3} m³ úteis.',
  'Desde el satélite se ve agua adentro del predio, pero el proyecto no tiene cargado cuánto guarda.':
    'Do satélite se vê água dentro da propriedade, mas o projeto não tem carregado quanto ela guarda.',
  'El proyecto no tiene reservas de agua cargadas.':
    'O projeto não tem reservas de água carregadas.',
  'El {fecha} el espejo de agua medía {ha} ha.': 'Em {fecha} o espelho de água media {ha} ha.',
  'El más grande de los últimos doce meses fue de {ha} ha, el {fecha}.':
    'O maior dos últimos doze meses foi de {ha} ha, em {fecha}.',
  'En este punto llueven unos {mm} mm por año.': 'Neste ponto chovem uns {mm} mm por ano.',
  'No se califica: el espejo sube y baja con la lluvia y con el uso, y un año con más agua no es una obra que funciona mejor.':
    'Não se avalia: o espelho sobe e desce com a chuva e com o uso, e um ano com mais água não é uma obra que funciona melhor.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}.':
    'Com {ahora} % de solo coberto, de uma chuva de {mm} mm em um dia entram {entra} mm e vão embora {escurre}.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Con el {antes} % de antes entraban {entra_antes}.':
    'Com {ahora} % de solo coberto, de uma chuva de {mm} mm em um dia entram {entra} mm e vão embora {escurre}. Com os {antes} % de antes entravam {entra_antes}.',
  'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Contra la medición anterior no se distingue un cambio.':
    'Com {ahora} % de solo coberto, de uma chuva de {mm} mm em um dia entram {entra} mm e vão embora {escurre}. Em relação à medição anterior não se distingue uma mudança.',
  'La tabla publicada no trae un número para un suelo arenoso en una zona seca, así que no se calcula cuánta agua entra.':
    'A tabela publicada não traz um número para um solo arenoso em uma zona seca, então não se calcula quanta água entra.',
  'Todavía no se puede calcular cuánta agua entra al suelo.':
    'Ainda não dá para calcular quanta água entra no solo.',
  'La de {mm} mm es la lluvia de un día que en este punto vuelve cada {anios} años.':
    'A de {mm} mm é a chuva de um dia que neste ponto volta a cada {anios} anos.',
  'En una hectárea como la que mediste, {entra} mm son {m3} m³.':
    'Em um hectare como o que você mediu, {entra} mm são {m3} m³.',
  'Con más de {corte} % de suelo cubierto y sin pastoreo intenso entrarían {entra} mm.':
    'Com mais de {corte} % de solo coberto e sem pastoreio intenso entrariam {entra} mm.',
  'Se calcula, no se mide: sale de una tabla de pastizales que va por escalones de suelo cubierto, y «entra» es todo lo que no se va. En un cultivo o en un monte no vale.':
    'Calcula-se, não se mede: sai de uma tabela de pastagens que vai por degraus de solo coberto, e «entra» é tudo o que não vai embora. Em uma lavoura ou em uma mata não vale.',
  'Con tan poca agua que se va, el método es menos exacto: tomalo como orden de magnitud.':
    'Com tão pouca água indo embora, o método é menos exato: tome como ordem de grandeza.',
  'Este suelo puede agrietarse al secarse. La cuenta es para cuando ya está mojado: con las grietas abiertas entra mucha más agua.':
    'Este solo pode rachar ao secar. A conta é para quando já está molhado: com as rachaduras abertas entra muito mais água.',
  'En {anios} años el vigor de la vegetación subió, y la lluvia no alcanza para explicarlo.':
    'Em {anios} anos o vigor da vegetação subiu, e a chuva não basta para explicar.',
  'En {anios} años el vigor de la vegetación bajó, y la lluvia no alcanza para explicarlo.':
    'Em {anios} anos o vigor da vegetação caiu, e a chuva não basta para explicar.',
  'En {anios} años el vigor de la vegetación no muestra una tendencia que se distinga de lo que varía solo.':
    'Em {anios} anos o vigor da vegetação não mostra uma tendência que se distinga do que varia sozinho.',
  'El vigor de la vegetación cambió en {anios} años, pero no se puede separar de la lluvia: no se cuenta ni como mejora ni como retroceso.':
    'O vigor da vegetação mudou em {anios} anos, mas não dá para separar da chuva: não conta nem como melhora nem como retrocesso.',
  'Para buscar una tendencia del vigor hacen falta {minimo} años de imágenes que se puedan comparar, y por ahora hay {anios}.':
    'Para procurar uma tendência do vigor são necessários {minimo} anos de imagens comparáveis, e por enquanto há {anios}.',
  'El suelo cubierto subió de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.':
    'O solo coberto subiu de {antes} % para {ahora} % entre {fecha_antes} e {fecha}, no mesmo lugar.',
  'El suelo cubierto bajó de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.':
    'O solo coberto caiu de {antes} % para {ahora} % entre {fecha_antes} e {fecha}, no mesmo lugar.',
  'El suelo cubierto dio {antes} % el {fecha_antes} y {ahora} % el {fecha}: la diferencia entra en el error de contar {puntos} puntos.':
    'O solo coberto deu {antes} % em {fecha_antes} e {ahora} % em {fecha}: a diferença cabe no erro de contar {puntos} pontos.',
  'El {fecha} había {ahora} % de suelo cubierto. Falta otra medición del mismo lugar y la misma época para compararla.':
    'Em {fecha} havia {ahora} % de solo coberto. Falta outra medição do mesmo lugar e da mesma época para comparar.',
  'Todavía no hay ninguna medición de la cobertura.': 'Ainda não há nenhuma medição da cobertura.',
  'Suelo cubierto el {fecha}: {pct} %.': 'Solo coberto em {fecha}: {pct} %.',
  'Más verde no siempre es mejor: un arbusto que invade el pastizal también sube el vigor. Andá a ver qué fue lo que creció.':
    'Mais verde nem sempre é melhor: um arbusto que invade o campo nativo também aumenta o vigor. Vá ver o que foi que cresceu.',
  'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea, y que las prácticas elegidas sumarían {captura} t por año en todo el predio.':
    'Estima-se que os primeiros 30 cm de solo guardam {stock} t de CO₂ equivalente por hectare, e que as práticas escolhidas somariam {captura} t por ano em toda a propriedade.',
  'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea.':
    'Estima-se que os primeiros 30 cm de solo guardam {stock} t de CO₂ equivalente por hectare.',
  'Se estima que las prácticas elegidas sumarían {captura} t de CO₂ equivalente por año en todo el predio.':
    'Estima-se que as práticas escolhidas somariam {captura} t de CO₂ equivalente por ano em toda a propriedade.',
  'El proyecto no tiene el carbono calculado.': 'O projeto não tem o carbono calculado.',
  'Con tantas prácticas a la vez esa suma es un techo y no lo que hay que esperar.':
    'Com tantas práticas ao mesmo tempo essa soma é um teto e não o que se deve esperar.',
  'No se califica: sale de un mapa mundial y de tasas publicadas, no de este suelo. Para saber si subió hace falta un análisis de laboratorio de los primeros 30 cm, repetido en los mismos puntos después de unos años.':
    'Não se avalia: sai de um mapa mundial e de taxas publicadas, não deste solo. Para saber se subiu é preciso uma análise de laboratório dos primeiros 30 cm, repetida nos mesmos pontos depois de alguns anos.',
  'Medí el suelo cubierto en un lugar que represente al campo. Se hace caminando y sin instrumentos: abajo, en el formulario, está cómo.':
    'Meça o solo coberto em um lugar que represente o campo. Faz-se caminhando e sem instrumentos: abaixo, no formulário, está como.',
  'Volvé a medir el suelo cubierto en el mismo lugar cerca del {fecha}. Con dos mediciones de la misma época se puede decir si cambió.':
    'Meça de novo o solo coberto no mesmo lugar perto de {fecha}. Com duas medições da mesma época dá para dizer se mudou.',
  'Para calcular cuánta agua entra al suelo falta correr en el mapa: {que}.':
    'Para calcular quanta água entra no solo falta rodar no mapa: {que}.',
  'Si tenés represas, tanques o cisternas, cargalos en el mapa, en Agua → Balance de agua.':
    'Se você tem barragens, caixas ou cisternas, carregue-as no mapa, em Água → Balanço de água.',
  'el clima (pestaña Clima)': 'o clima (aba Clima)',
  'los extremos (pestaña Clima, «Calcular extremos y riesgo»)':
    'os extremos (aba Clima, «Calcular extremos e risco»)',
  'el suelo (pestaña Suelo)': 'o solo (aba Solo)',
  'Mejora': 'Melhora',
  'Empeora': 'Piora',
  'No se distingue un cambio': 'Não se distingue uma mudança',
  'Todavía no se sabe': 'Ainda não se sabe',
  'No se califica': 'Não se avalia',
  'Desde el satélite': 'Por satélite',
  'Medido a pie': 'Medido a pé',
  'Calculado': 'Calculado',

  // ─── Lo que la app pone en el plano ────────────────────────────────────────
  'Swale {n} ({cota} m · {volumen} m³)': 'Swale {n} ({cota} m · {volumen} m³)',
  'Cortafuego {n} ({largo} m)': 'Aceiro {n} ({largo} m)',
  'Cortina rompevientos ({ancho}×{alto} m · {protegidos} m protegidos)':
    'Quebra-vento ({ancho}×{alto} m · {protegidos} m protegidos)',
  'Hilera silvopastoril {n} ({arboles} árb.)': 'Fileira silvipastoril {n} ({arboles} árv.)',
  'Cuenca (editable)': 'Bacia (editável)',
  'Punto de interés': 'Ponto de interesse',
  'Camino': 'Caminho',
  'Cruce de vertiente ({tipo}) sobre el camino "{camino}"':
    'Travessia de drenagem ({tipo}) no caminho "{camino}"',
  'Espejo de agua': 'Espelho de água',
  'Error desconocido.': 'Erro desconhecido.',
  'Keyline — guías': 'Keyline — guias',
  'Keyline {cota} m (principal)': 'Keyline {cota} m (principal)',
  'Línea clave (maestra)': 'Linha-chave (mestra)',
  'Camellón — línea guía ({grado} %)': 'Camalhão — linha guia ({grado} %)',
  'Camellón — desagüe de parcela': 'Camalhão — dreno da parcela',
  'Camellón — cauce empastado de salida': 'Camalhão — canal gramado de saída',
  'Zona: {nombre}': 'Zona: {nombre}',
  'Sector: {nombre}': 'Setor: {nombre}',
  'Represa sugerida #{n} (ef. {eficiencia}:1)': 'Barragem sugerida #{n} (ef. {eficiencia}:1)',
  'Muro sugerido — {ancho} m de ancho por {alto} m de alto, {volumen} m³ de terraplén.':
    'Barramento sugerido — {ancho} m de largura por {alto} m de altura, {volumen} m³ de aterro.',
  'Embalsaría {agua} sobre un espejo de ~{area} ha.':
    'Represaria {agua} sobre um espelho de ~{area} ha.',
  'Represa {n} (ef. {eficiencia}:1)': 'Barragem {n} (ef. {eficiencia}:1)',
  'Sitio sugerido — agua {agua}, muro {muro} m³':
    'Local sugerido — água {agua}, barramento {muro} m³',
  'Vivienda {n} ({puntaje}%)': 'Moradia {n} ({puntaje}%)',
  'Acceso bebedero {n}': 'Acesso ao bebedouro {n}',
  'Cruce de vertiente ({tipo}) — acceso bebedero {n}':
    'Travessia de drenagem ({tipo}) — acesso ao bebedouro {n}',
  'Borrador': 'Rascunho',
  'Presupuesto': 'Orçamento',
  'Verde = superficie visible desde el punto (línea de visión sobre el MDE{fuente}). No considera vegetación ni construcciones. Útil para miradores, torres de agua, cámaras y privacidad.':
    'Verde = área visível do ponto (linha de visada sobre o MDT{fuente}). Não considera vegetação nem construções. Útil para mirantes, torres de água, câmeras e privacidade.',
  'no cierra nada': 'não fecha nada',
  'Calculá': 'Calcule',
  'No se pudo consultar SoilGrids.': 'Não foi possível consultar o SoilGrids.',
  'L/día': 'L/dia',

  // ─── La puerta publica: el prediagnostico ──────────────────────────────────
  'Prediagnóstico hídrico, gratis y sin cuenta': 'Pré-diagnóstico hídrico, grátis e sem conta',
  'Con un punto y la superficie, acequia devuelve cuánto llueve en ese lugar, en qué parte del año, cuánta agua falta, cuánta se podría juntar y en qué ecorregión está el predio, con las fuentes a la vista.':
    'Com um ponto e a área, acequia devolve quanto chove nesse lugar, em que parte do ano, quanta água falta, quanta se poderia juntar e em que ecorregião está a propriedade, com as fontes à vista.',
  'Gratis y sin cuenta': 'Grátis e sem conta',
  '¿Cuánta agua tiene tu campo?': 'Quanta água tem a sua terra?',
  'Poné dónde está el predio y cuántas hectáreas tiene. acequia te devuelve cuánto llueve ahí, en qué parte del año cae, cuánta agua falta, cuánta se podría juntar y en qué ecorregión estás parado —con la fuente de cada número y con lo que cada número no sabe—.':
    'Diga onde fica a propriedade e quantos hectares ela tem. acequia devolve quanto chove ali, em que parte do ano cai, quanta água falta, quanta se poderia juntar e em que ecorregião você está —com a fonte de cada número e com o que cada número não sabe—.',
  '*Es un prediagnóstico de un punto, no el análisis del predio.* Alcanza para saber con qué agua se cuenta y si vale la pena seguir; no alcanza para dimensionar una obra. Funciona hasta {ha} ha: más arriba de eso un punto solo ya no describe al campo.':
    '*É um pré-diagnóstico de um ponto, não a análise da propriedade.* Basta para saber com que água se conta e se vale a pena seguir; não basta para dimensionar uma obra. Funciona até {ha} ha: acima disso um só ponto já não descreve a propriedade.',
  'No se pudo buscar el lugar. Probá de nuevo o escribí las coordenadas.':
    'Não foi possível buscar o lugar. Tente de novo ou escreva as coordenadas.',
  'El servidor respondió {codigo}.': 'O servidor respondeu {codigo}.',
  'No se pudo calcular el prediagnóstico. Reintentá en unos segundos.':
    'Não foi possível calcular o pré-diagnóstico. Tente de novo em alguns segundos.',
  'Elegí un lugar de la lista o escribí la latitud y la longitud, por ejemplo -31,42 y -64,18.':
    'Escolha um lugar da lista ou escreva a latitude e a longitude, por exemplo -31,42 e -64,18.',
  'Escribí la superficie en hectáreas.': 'Escreva a área em hectares.',
  'Dónde está el predio': 'Onde fica a propriedade',
  'Localidad, paraje o departamento': 'Localidade, lugarejo ou município',
  'Buscar': 'Buscar',
  'Superficie (ha)': 'Área (ha)',
  'Ver el agua de este lugar': 'Ver a água deste lugar',
  'Pidiendo la climatología del punto. La primera consulta de un lugar nuevo puede tardar hasta medio minuto.':
    'Pedindo a climatologia do ponto. A primeira consulta de um lugar novo pode levar até meio minuto.',
  'El agua que cae': 'A água que cai',
  'Lluvia del año': 'Chuva do ano',
  'Lo que la atmósfera pide': 'O que a atmosfera pede',
  'Clima, por aridez': 'Clima, por aridez',
  'Del año': 'Do ano',
  'El mes más seco es {seco} y el más húmedo {humedo}.':
    'O mês mais seco é {seco} e o mais úmido, {humedo}.',
  'El agua que falta': 'A água que falta',
  'Déficit del año': 'Déficit do ano',
  'Excedente del año': 'Excedente do ano',
  'Meses con déficit': 'Meses com déficit',
  '{meses} de 12': '{meses} de 12',
  'Balance mensual de Thornthwaite-Mather, iterado hasta que el año cierra, con una capacidad de agua útil supuesta de {awc} mm.':
    'Balanço mensal de Thornthwaite-Mather, iterado até o ano fechar, com uma capacidade de água disponível suposta de {awc} mm.',
  'El agua que se podría juntar': 'A água que se poderia juntar',
  '{min} a {max} m³ por año': '{min} a {max} m³ por ano',
  'Con un coeficiente de escurrimiento de {min} a {max} sobre {superficie} ha.':
    'Com um coeficiente de escoamento de {min} a {max} sobre {superficie} ha.',
  'Dónde está parado': 'Onde você está',
  'Acá ya se hizo antes': 'Aqui isso já foi feito antes',
  'Lo que hay que saber de estos números': 'O que é preciso saber destes números',
  'De dónde salen': 'De onde saem',
  'Y esto es sólo el punto': 'E isto é só o ponto',
  'Dibujando el predio, acequia calcula por dónde corre el agua: la cuenca que aporta a cada punto, cuánto escurre, dónde da el nivel para una represa y cuánta tierra hay que mover, las líneas clave con los criterios de Yeomans, el riego desde la evapotranspiración, el suelo con datos y el master plan por etapas. Eso ya necesita una cuenta, y la primera es gratis.':
    'Desenhando a propriedade, acequia calcula por onde corre a água: a bacia que contribui para cada ponto, quanto escoa, onde o nível dá para uma barragem e quanta terra há que mover, as linhas-chave com os critérios de Yeomans, a irrigação a partir da evapotranspiração, o solo com dados e o master plan por etapas. Isso já precisa de uma conta, e a primeira é grátis.',
  'Dibujar el predio': 'Desenhar a propriedade',
  'Cómo se lee un predio': 'Como se lê uma propriedade',

  // ─── El asistente del agua ─────────────────────────────────────────────────
  'No se pudo responder.': 'Não foi possível responder.',
  'Se cortó la conexión. Probá de nuevo.': 'A conexão caiu. Tente de novo.',
  'Preguntar sobre este predio': 'Perguntar sobre esta propriedade',
  'Asistente del agua': 'Assistente da água',
  'Cerrar': 'Fechar',
  'Preguntá sobre el análisis de este predio: qué significa un número, de dónde sale, qué conviene correr después.':
    'Pergunte sobre a análise desta propriedade: o que significa um número, de onde sai, o que convém rodar depois.',
  'Leyó: {leidos} · le faltó: {faltaron}': 'Leu: {leidos} · faltou: {faltaron}',
  'Leyó: {leidos}': 'Leu: {leidos}',
  'Leyendo el análisis…': 'Lendo a análise…',
  '¿Por qué el déficit es tan alto en enero?': 'Por que o déficit é tão alto em janeiro?',
  'Preguntar': 'Perguntar',
  'Lee lo que acequia ya calculó para este predio y cita el módulo de cada número. No calcula, no estima y no dimensiona obra.':
    'Lê o que acequia já calculou para esta propriedade e cita o módulo de cada número. Não calcula, não estima e não dimensiona obra.',

  // ─── Los asientos de Estudio ───────────────────────────────────────────────
  'No se pudo invitar.': 'Não foi possível convidar.',
  'No se pudo invitar. Revisá la conexión.': 'Não foi possível convidar. Verifique a conexão.',
  'No se pudo devolver el asiento.': 'Não foi possível devolver o assento.',
  'No se pudo devolver el asiento. Revisá la conexión.':
    'Não foi possível devolver o assento. Verifique a conexão.',
  'Asientos': 'Assentos',
  'Tu Estudio incluye cinco cuentas': 'O seu Estudio inclui cinco contas',
  'La tuya y {invitadas} más. Cada una es una cuenta independiente: tiene sus propios proyectos, con el mismo tope que la tuya, y no ve los de nadie. No son {todas} personas trabajando sobre el mismo predio.':
    'A sua e mais {invitadas}. Cada uma é uma conta independente: tem os seus próprios projetos, com o mesmo limite que a sua, e não vê os de ninguém. Não são {todas} pessoas trabalhando na mesma propriedade.',
  'Todavía no invitaste a nadie.': 'Você ainda não convidou ninguém.',
  'Invitado el {fecha}': 'Convidado em {fecha}',
  'Vuelve a su propio plan. Sus proyectos no se borran.':
    'Volta para o seu próprio plano. Os projetos dela não são apagados.',
  'Confirmar': 'Confirmar',
  'Devolver el asiento': 'Devolver o assento',
  'Te queda un asiento libre.': 'Resta um assento livre.',
  'Te quedan {libres} asientos libres.': 'Restam {libres} assentos livres.',
  'mail de la cuenta': 'e-mail da conta',
  'quién es (opcional)': 'quem é (opcional)',
  'Invitando…': 'Convidando…',
  'Invitar': 'Convidar',
  'Usaste los {asientos} asientos. Devolvé uno para invitar a otra persona.':
    'Você usou os {asientos} assentos. Devolva um para convidar outra pessoa.',
  'El asiento queda anotado apenas invitás, y vale desde que esa persona se registra con ese mail. Mientras acequia esté en acceso restringido, cada cuenta nueva se habilita a mano: avisanos y la damos de alta.':
    'O assento fica anotado assim que você convida, e vale desde que essa pessoa se cadastra com esse e-mail. Enquanto acequia estiver em acesso restrito, cada conta nova é habilitada à mão: avise a gente e nós ativamos.',
  '*Tu plan viene de un asiento de Estudio.* Lo recibiste el {fecha}. Tus proyectos son tuyos y nadie más los ve; el plan vale mientras el Estudio que te invitó siga vigente, y quien lo administra puede devolver el asiento. Si eso pasa, tu cuenta vuelve al plan que tengas propio y no se borra ningún proyecto.':
    '*O seu plano vem de um assento de Estudio.* Você o recebeu em {fecha}. Os seus projetos são seus e mais ninguém os vê; o plano vale enquanto o Estudio que convidou você continuar vigente, e quem o administra pode devolver o assento. Se isso acontecer, a sua conta volta ao plano que você tiver e nenhum projeto é apagado.',

  // ─── El pago ───────────────────────────────────────────────────────────────
  '/año': '/ano',
  '/mes': '/mês',
  'No pudimos iniciar el pago.': 'Não conseguimos iniciar o pagamento.',
  'acequia · Suscripción': 'acequia · Assinatura',
  'Plan {nombre}': 'Plano {nombre}',
  'Facturación anual (2 meses gratis)': 'Cobrança anual (2 meses grátis)',
  'Facturación mensual': 'Cobrança mensal',
  'o AR$ {ars}/año desde Argentina': 'ou AR$ {ars}/ano da Argentina',
  'o AR$ {ars}/mes desde Argentina': 'ou AR$ {ars}/mês da Argentina',
  'Incluye {cuentas} cuentas: la tuya y {invitadas} más, que invitás desde tu cuenta. Cada una tiene sus propios proyectos y no ve los de las demás.':
    'Inclui {cuentas} contas: a sua e mais {invitadas}, que você convida na sua conta. Cada uma tem os seus próprios projetos e não vê os das outras.',
  '*Hoy: USD 0.* Acceso completo por {dias} días. Primer cobro previsto: {fecha}, salvo cancelación previa.':
    '*Hoje: USD 0.* Acesso completo por {dias} dias. Primeira cobrança prevista: {fecha}, salvo cancelamento prévio.',
  'El primer cobro es hoy y la renovación es automática.':
    'A primeira cobrança é hoje e a renovação é automática.',
  'La prueba sin cargo es del plan {plan}, que ya trae todo el análisis y todo el diseño; desde ahí podés pasar a este plan cuando quieras.':
    'O teste sem custo é do plano {plan}, que já traz toda a análise e todo o projeto; dali você pode passar para este plano quando quiser.',
  'Elegí cómo pagar:': 'Escolha como pagar:',
  'Los cobros están cerrados por ahora. Escribinos y te damos de alta a mano.':
    'As cobranças estão fechadas por enquanto. Escreva para nós e ativamos você à mão.',
  'Mercado Pago · Argentina (AR$)': 'Mercado Pago · Argentina (AR$)',
  'PayPal · Internacional (USD)': 'PayPal · Internacional (USD)',
  'La renovación es automática. Podés cancelar antes del primer cobro o más adelante; tu cuenta vuelve a Semilla y conservás tus proyectos.':
    'A renovação é automática. Você pode cancelar antes da primeira cobrança ou mais adiante; a sua conta volta para Semilla e você conserva os seus projetos.',
  'Al suscribirte aceptás los *Términos de Servicio* y la *Política de Privacidad*.':
    'Ao assinar você aceita os *Termos de Serviço* e a *Política de Privacidade*.',
  'Tenés diez días corridos para arrepentirte y que te devolvamos el importe: *botón de arrepentimiento*.':
    'Você tem dez dias corridos para se arrepender e receber o valor de volta: *botão de arrependimento*.',
  '¿Tenés un código de invitación?': 'Tem um código de convite?',

  // ─── El analisis de relieve ────────────────────────────────────────────────
  'No se pudo analizar el relieve (sin datos de elevación).':
    'Não foi possível analisar o relevo (sem dados de elevação).',
  'El relieve es muy plano o uniforme: sin sitios de represa claros. Igual se calcularon las escorrentías.':
    'O relevo é muito plano ou uniforme: sem locais de barragem claros. Mesmo assim os escoamentos foram calculados.',
  'Hubo un error al analizar el relieve. Reintentá.':
    'Houve um erro ao analisar o relevo. Tente de novo.',
  'Acequia analiza el relieve de tu predio y sugiere los mejores sitios de *represas* por eficiencia agua/tierra, junto a un *análisis hídrico de escorrentías*. Son sugerencias orientativas: evaluá cuáles incorporás.':
    'Acequia analisa o relevo da sua propriedade e sugere os melhores locais de *barragens* por eficiência água/terra, junto com uma *análise hídrica dos escoamentos*. São sugestões orientativas: avalie quais incorporar.',
  'Las viviendas y los caminos los propone el *Master Plan*.':
    'As moradias e os caminhos são propostos pelo *Master Plan*.',
  'Primero calculá la *topografía* del predio: de ahí salen las escorrentías y las sugerencias.':
    'Primeiro calcule a *topografia* da propriedade: dali saem os escoamentos e as sugestões.',
  'Analizando el relieve…': 'Analisando o relevo…',
  'Analizar relieve completo': 'Analisar o relevo completo',
  'Represas ({n})': 'Barragens ({n})',
  '{agua} de agua · muro {muro} m³': '{agua} de água · barramento {muro} m³',
  'Represas colocadas ✓': 'Barragens colocadas ✓',
  'Colocar represas en el plano': 'Colocar barragens na planta',
  'Sobre {relieve} — orientativo. Verificá en campo antes de construir.':
    'Sobre {relieve} — orientativo. Verifique em campo antes de construir.',

  // ─── La aptitud de uso ─────────────────────────────────────────────────────
  'Identificando la ecorregión para corregir la aptitud. El relieve ya está calculado; falta saber en qué ecosistema cae, que es lo que decide si una ladera de este porte es para huerta, para pastura o para monte.':
    'Identificando a ecorregião para corrigir a aptidão. O relevo já está calculado; falta saber em que ecossistema ele cai, que é o que decide se uma encosta deste porte é para horta, para pastagem ou para mata.',
  'Calculá la topografía del predio para obtener la aptitud de uso del suelo.':
    'Calcule a topografia da propriedade para obter a aptidão de uso do solo.',
  'Aptitud de uso del suelo': 'Aptidão de uso do solo',
  'Corregido por el ecosistema': 'Corrigido pelo ecossistema',
  'El relieve no sabe en qué bioma está: una loma suave es igual de suave en cualquier parte del mundo. Estos ajustes ya están aplicados en los porcentajes y en el mapa.':
    'O relevo não sabe em que bioma está: uma coxilha suave é igualmente suave em qualquer parte do mundo. Estes ajustes já estão aplicados nas porcentagens e no mapa.',
  'Distribución por aptitud': 'Distribuição por aptidão',
  '{area} analizados, en celdas de {celda} m²': '{area} analisados, em células de {celda} m²',
  'Crea zonas por aptitud dominante en base a pendiente, orientación y acumulación hídrica. No reemplaza relevamiento agronómico/edafológico profesional.':
    'Cria zonas por aptidão dominante com base em declividade, orientação e acumulação hídrica. Não substitui levantamento agronômico/edafológico profissional.',

  // ─── Los caminos y el perfil ───────────────────────────────────────────────
  'Error al trazar por crestas.': 'Erro ao traçar pelas cristas.',
  'Caminos y senderos': 'Caminhos e trilhas',
  '*━* Trazando camino': '*━* Traçando caminho',
  'Color:': 'Cor:',
  'Hacé clic en el mapa para agregar puntos del recorrido.':
    'Clique no mapa para adicionar pontos do percurso.',
  '({vertices}/2 mínimo)': '({vertices}/2 mínimo)',
  '{vertices} puntos — listo': '{vertices} pontos — pronto',
  'Guardar camino ({vertices} pts.)': 'Salvar caminho ({vertices} pts.)',
  'Trazar nuevo camino': 'Traçar novo caminho',
  'Perfil interactivo: {error}': 'Perfil interativo: {error}',
  'Con *⛰* optimizás el trazado entre el primer y último punto: va por crestas/parteaguas, con poca pendiente, y cruza las vertientes con puente/alcantarilla.':
    'Com *⛰* você otimiza o traçado entre o primeiro e o último ponto: vai pelas cristas/divisores de águas, com pouca declividade, e cruza as linhas de drenagem com ponte/bueiro.',
  '{longitud} · {vertices} pts.': '{longitud} · {vertices} pts.',
  'Optimizar por crestas / parteaguas (evita vertientes, poca pendiente)':
    'Otimizar pelas cristas / divisores de águas (evita linhas de drenagem, pouca declividade)',
  'Ver perfil de elevación (en el panel)': 'Ver o perfil de elevação (no painel)',
  'Perfil interactivo abajo (cursor sincronizado con el mapa)':
    'Perfil interativo embaixo (cursor sincronizado com o mapa)',
  'Consultando el relieve…': 'Consultando o relevo…',
  'Error al obtener el perfil': 'Erro ao obter o perfil',
  'Reintentar': 'Tentar de novo',
  'Hacé clic en 📈 para cargar.': 'Clique em 📈 para carregar.',
  'Color': 'Cor',
  'Trazá caminos, senderos o accesos.': 'Trace caminhos, trilhas ou acessos.',
  'Podés ver el perfil de elevación de cada uno.': 'Você pode ver o perfil de elevação de cada um.',
  '↑ Subida': '↑ Subida',
  '↓ Bajada': '↓ Descida',
  'Pendiente': 'Declividade',
  'Perfil sobre {relieve} — orientativo.': 'Perfil sobre {relieve} — orientativo.',

  // ─── La captacion ──────────────────────────────────────────────────────────
  'Superficie {n}': 'Superfície {n}',
  'Para calcular la captación necesitás cargar los datos climáticos del terreno.':
    'Para calcular a captação você precisa carregar os dados climáticos do terreno.',
  'Ir a Clima y cargar datos': 'Ir a Clima e carregar os dados',
  'Total consumo: *{consumo_total_litros_dia} L/día · {consumo_anual} m³/año*':
    'Consumo total: *{consumo_total_litros_dia} L/dia · {consumo_anual} m³/ano*',
  'las superficies de suelo': 'as superfícies de solo',
  'Captación por superficie': 'Captação por superfície',
  '↓ {captacion} m³ capt.': '↓ {captacion} m³ capt.',
  '↑ {consumo} m³ cons.': '↑ {consumo} m³ cons.',
  'C = {coef} sale del suelo de este predio (grupo hidrológico {grupo}), no de una tabla general.':
    'C = {coef} sai do solo desta propriedade (grupo hidrológico {grupo}), não de uma tabela geral.',
  'Coeficiente puesto a mano. Para «{superficie}», acá corresponde {coef}.':
    'Coeficiente posto à mão. Para «{superficie}», aqui corresponde {coef}.',
  'Cantidad ({unidad})': 'Quantidade ({unidad})',
  'L/día por unidad': 'L/dia por unidade',
  'Total: *{litros} L/día* · *{volumen} m³/año*': 'Total: *{litros} L/dia* · *{volumen} m³/ano*',
  'Tanque / cisterna recomendado': 'Cisterna recomendada',
  '= {volumen} litros': '= {volumen} litros',
  'En el mes más seco, la captación cubre alrededor de *1 día* de consumo.':
    'No mês mais seco, a captação cobre cerca de *1 dia* de consumo.',
  'En el mes más seco, la captación cubre alrededor de *{dias} días* de consumo.':
    'No mês mais seco, a captação cobre cerca de *{dias} dias* de consumo.',
  '✓ La captación supera el consumo todos los meses.':
    '✓ A captação supera o consumo todos os meses.',
  'Esto *no es un tanque*: sale de la misma cuenta, pero el año no cierra. Con {captacionAnual} m³ de captación anual, una cisterna más grande que eso no se llena nunca, y el problema no es dónde guardar el agua sino que no llega.':
    'Isto *não é uma cisterna*: sai da mesma conta, mas o ano não fecha. Com {captacionAnual} m³ de captação anual, uma cisterna maior que isso nunca enche, e o problema não é onde guardar a água e sim que ela não chega.',
  'Para que cierre con lo que hoy se consume hacen falta unos *{techoNecesario} m²* de superficie captante —la que hay rinde eso—, o bajar el consumo, o traer agua de otro lado.':
    'Para fechar com o que hoje se consome são necessários uns *{techoNecesario} m²* de superfície de captação —a que existe rende isso—, ou baixar o consumo, ou trazer água de outro lado.',
  'Captación vs Consumo mensual (m³)': 'Captação vs Consumo mensal (m³)',
  'Capt.': 'Capt.',
  'Cons.': 'Cons.',
  'Captación {mes}: {volumen} m³': 'Captação {mes}: {volumen} m³',
  'Consumo {mes}: {volumen} m³': 'Consumo {mes}: {volumen} m³',
  'Detalle mensual (m³)': 'Detalhe mensal (m³)',
  'Bal.': 'Bal.',

  // ─── El carbono ────────────────────────────────────────────────────────────
  'Dibujá el predio (3+ mojones) para estimar el carbono.':
    'Desenhe a propriedade (3+ marcos) para estimar o carbono.',
  'Carbono del predio': 'Carbono da propriedade',
  'Stock actual en el suelo (0–30 cm)': 'Estoque atual no solo (0–30 cm)',
  'Cargá el análisis de *Suelo* para estimar el stock (usa carbono orgánico y densidad aparente).':
    'Carregue a análise de *Solo* para estimar o estoque (usa carbono orgânico e densidade aparente).',
  'Prácticas a implementar': 'Práticas a implementar',
  'tC/ha por aplicación': 'tC/ha por aplicação',
  'Potencial de captura': 'Potencial de captura',
  't CO₂e / año': 't CO₂e / ano',
  't CO₂e en 10 años': 't CO₂e em 10 anos',
  'Más *{pulso_unico} t CO₂e* por cada aplicación de enmienda, que no se repite sola: ya está contada una vez en los diez años.':
    'Mais *{pulso_unico} t CO₂e* por cada aplicação de adubo orgânico, que não se repete sozinha: já está contada uma vez nos dez anos.',
  '≈ compensar {autos} autos por año.': '≈ compensar {autos} carros por ano.',
  'Con tres o más prácticas de manejo a la vez, este total es un *techo y no una expectativa*: la literatura muestra sinergia entre pares de prácticas, pero nadie publicó el apilado de todas, y sumar las tasas da por encima de lo observado.':
    'Com três ou mais práticas de manejo ao mesmo tempo, este total é um *teto e não uma expectativa*: a literatura mostra sinergia entre pares de práticas, mas ninguém publicou o empilhamento de todas, e somar as taxas dá acima do observado.',
  'No suma carbono al perfil: *{sin_captura}*. Con muestreo profundo la siembra directa redistribuye el carbono —gana arriba y pierde abajo— en vez de agregarlo. Vale por la erosión, la infiltración y la estructura, no por el carbono.':
    'Não soma carbono ao perfil: *{sin_captura}*. Com amostragem profunda o plantio direto redistribui o carbono —ganha em cima e perde embaixo— em vez de acrescentá-lo. Vale pela erosão, pela infiltração e pela estrutura, não pelo carbono.',
  'Cobertura arbolada actual: *{arbolado} %* del predio (contexto para agroforestería).':
    'Cobertura arbórea atual: *{arbolado} %* da propriedade (contexto para agrofloresta).',
  'Estimación orientativa. Cada tasa viaja con su fuente y su rango publicado, y ninguna fuente es argentina: en agroforestería el rango abarca un factor 20, así que el valor del medio no se lee solo. Para créditos de carbono o reportes formales se requiere muestreo de suelo y una metodología certificada.':
    'Estimativa orientativa. Cada taxa viaja com a sua fonte e a sua faixa publicada, e nenhuma fonte é argentina: em agrofloresta a faixa abrange um fator 20, então o valor do meio não se lê sozinho. Para créditos de carbono ou relatórios formais é necessária amostragem de solo e uma metodologia certificada.',

  // ─── Los cortafuegos ───────────────────────────────────────────────────────
  'Fajas cortafuego sobre las líneas de cresta (divisorias): cortan la ladera arriba, son de fácil acceso y el fuego pierde impulso al llegar al filo.':
    'Faixas corta-fogo sobre as linhas de crista (divisores de águas): cortam a encosta em cima, são de fácil acesso e o fogo perde impulso ao chegar ao topo.',
  'Primero calculá la topografía para detectar las líneas de cresta.':
    'Primeiro calcule a topografia para detectar as linhas de crista.',
  'Ancho de la faja despejada': 'Largura da faixa limpa',
  'Según combustible y pendiente: 4–8 m en pastizal, 10–20 m en monte.':
    'Segundo o combustível e a declividade: 4–8 m em campo nativo, 10–20 m em mata.',
  'Detectar cortafuegos': 'Detectar aceiros',
  'fajas': 'faixas',
  'ha despejadas': 'ha limpos',
  'Ancho {ancho} m. Orientativo — no reemplaza un plan de manejo del fuego.':
    'Largura {ancho} m. Orientativo — não substitui um plano de manejo do fogo.',

  // ─── El presupuesto ────────────────────────────────────────────────────────
  'Traer cantidades del proyecto': 'Trazer as quantidades do projeto',
  'Fila': 'Linha',
  'El movimiento de suelo de la represa no entra acá: el volumen de tierra del muro no se puede deducir de la capacidad embalsada. Dimensioná el muro en la pestaña Represa y traé el volumen medido en banco desde ahí.':
    'O movimento de terra da barragem não entra aqui: o volume de terra do barramento não pode ser deduzido da capacidade represada. Dimensione o barramento na aba Barragem e traga dali o volume medido no corte.',
  'Traé las cantidades del proyecto (perímetro, cañerías, represa, riego) o agregá filas manualmente. Los precios son editables.':
    'Traga as quantidades do projeto (perímetro, tubulações, barragem, irrigação) ou adicione linhas à mão. Os preços são editáveis.',
  'Total': 'Total',
  'Retorno estimado': 'Retorno estimado',
  'Ingreso anual esperado': 'Receita anual esperada',
  'Costo operativo anual': 'Custo operacional anual',
  'Recuperación de la inversión': 'Recuperação do investimento',
  '{payback} años': '{payback} anos',
  'al menos {payback} años': 'pelo menos {payback} anos',
  'Cargá un margen anual positivo (ingreso > costo) para calcular el repago.':
    'Informe uma margem anual positiva (receita > custo) para calcular o retorno.',
  'Pesos por dólar': 'Pesos por dólar',
  'Con este valor se pasa de una moneda a la otra. De entrada viene el que usa acequia para cobrar: cambialo por el tuyo.':
    'Com este valor se passa de uma moeda à outra. De início vem o que acequia usa para cobrar: troque pelo seu.',
  'Poné a cuánto está el dólar para pasar los precios de una moneda a la otra.':
    'Informe a cotação do dólar para passar os preços de uma moeda à outra.',
  'Total parcial': 'Total parcial',
  'Falta el precio de 1 renglón: la inversión es mayor que este total.':
    'Falta o preço de 1 linha: o investimento é maior que este total.',
  'Faltan los precios de {n} renglones: la inversión es mayor que este total.':
    'Faltam os preços de {n} linhas: o investimento é maior que este total.',
  'De dónde salen los precios': 'De onde vêm os preços',
  'Las cantidades salen de lo ya calculado en el proyecto. Viene con precio sólo lo que tiene uno publicado, y es de Argentina: ajustalo a tu zona y a tus proveedores.':
    'As quantidades vêm do que já foi calculado no projeto. Só vem com preço o que tem um publicado, e ele é da Argentina: ajuste-o à sua região e aos seus fornecedores.',

  // ─── El electrificador ─────────────────────────────────────────────────────
  'El electrificador para esos {alambrado} m': 'O eletrificador para esses {alambrado} m',
  'Hilos electrificados': 'Fios eletrificados',
  'Vegetación sobre el alambre': 'Vegetação sobre o arame',
  'Animal a contener': 'Animal a conter',
  'Equipo': 'Aparelho',
  'joules de SALIDA, no almacenados': 'joules de SAÍDA, não armazenados',
  'Varilla de tierra': 'Haste de aterramento',
  '{varillas} varillas de {largo_varilla} m, cada {separacion} m':
    '{varillas} hastes de {largo_varilla} m, a cada {separacion} m',
  'A medir en la punta': 'A medir na ponta',
  'con voltímetro, no con la cuenta': 'com voltímetro, não com a conta',
  '*Las dos fuentes publicadas no coinciden, y las dos tienen razón.* Por recorrido de cerco —hilos unidos en las puntas, que trabajan en paralelo— dan *{cota_cerco_j} J*; por alambre energizado y fuga de vegetación dan *{cota_alambre_j} J*. La primera mira la resistencia del conductor, la segunda la fuga: con el alambre limpio manda una y con pasto encima manda la otra. {explicacion} Se recomienda la mayor.':
    '*As duas fontes publicadas não coincidem, e as duas têm razão.* Por percurso de cerca —fios unidos nas pontas, que trabalham em paralelo— dão *{cota_cerco_j} J*; por arame energizado e fuga da vegetação dão *{cota_alambre_j} J*. A primeira olha a resistência do condutor, a segunda a fuga: com o arame limpo manda uma e com capim em cima manda a outra. {explicacion} Recomenda-se a maior.',
  '*El alambre pesa más que el equipo en una tirada larga.*':
    '*O arame pesa mais que o aparelho em um trecho longo.*',
  'Este alambre tiene la resistencia del calibre 12,5 que la fuente recomienda para alambrado permanente.':
    'Este arame tem a resistência do calibre 12,5 que a fonte recomenda para cerca permanente.',
  'Este alambre tiene {veces} veces la resistencia del calibre 12,5 que la fuente recomienda para alambrado permanente.':
    'Este arame tem {veces} vezes a resistência do calibre 12,5 que a fonte recomenda para cerca permanente.',
  'Con {metros} m de alambre energizado, el circuito queda en *{ohm} Ω*.':
    'Com {metros} m de arame energizado, o circuito fica em *{ohm} Ω*.',
  '*El ensayo de la tierra*, que es la única verificación publicada que existe y la que casi nadie hace: {ensayo}':
    '*O teste do aterramento*, que é a única verificação publicada que existe e a que quase ninguém faz: {ensayo}',
  'Voltaje en la punta, salida mínima bajo carga y mínimo de varillas: {fuente_nrcs_382}. Resistencia por calibre, regla de varilla por joule y ensayo de la tierra: {fuente_kurtz_frey}. Las dos lecturas sobre los hilos: {fuente_booher} y {fuente_ontario}. El equipo tiene que entregar al menos {salida_min_bajo_carga_v} V con el alambrado cargado, y los aisladores aguantar 10.000 V.':
    'Tensão na ponta, saída mínima sob carga e mínimo de hastes: {fuente_nrcs_382}. Resistência por calibre, regra de haste por joule e teste do aterramento: {fuente_kurtz_frey}. As duas leituras sobre os fios: {fuente_booher} e {fuente_ontario}. O aparelho tem que entregar pelo menos {salida_min_bajo_carga_v} V com a cerca carregada, e os isoladores aguentar 10.000 V.',

  // ─── El entorno y el contexto actual ───────────────────────────────────────
  'Marcá al menos 3 mojones.': 'Marque ao menos 3 marcos.',
  'No se pudo obtener el contexto.': 'Não foi possível obter o contexto.',
  'Marcá los mojones del predio para consultar su entorno.':
    'Marque os marcos da propriedade para consultar o seu entorno.',
  'Consultando datos abiertos…': 'Consultando dados abertos…',
  'Volver a consultar': 'Consultar de novo',
  'Consultar el entorno del predio': 'Consultar o entorno da propriedade',
  'en {radio} km': 'em {radio} km',
  '*{amenazadas}* registros de especies con algún grado de amenaza (IUCN) en la zona. Verificá presencia de especies protegidas antes de intervenir.':
    '*{amenazadas}* registros de espécies com algum grau de ameaça (IUCN) na região. Verifique a presença de espécies protegidas antes de intervir.',
  'Estado de conservación (IUCN)': 'Estado de conservação (IUCN)',
  'Especies más observadas': 'Espécies mais observadas',
  'Entorno (OpenStreetMap)': 'Entorno (OpenStreetMap)',
  'Poblados': 'Povoados',
  'Áreas protegidas': 'Áreas protegidas',
  'Cursos de agua': 'Cursos de água',
  'Cuerpos de agua': 'Corpos de água',
  'Contexto actual — qué hay alrededor': 'Contexto atual — o que há em volta',
  'No se pudo consultar el servicio de mapas en este momento. No es que no haya nada: es que no se pudo preguntar. Volvé a intentar en un rato.':
    'Não foi possível consultar o serviço de mapas neste momento. Não é que não haja nada: é que não foi possível perguntar. Tente de novo daqui a pouco.',
  'No hay actividad industrial, agroindustria ni infraestructura de paso *mapeada* en {radio} km a la redonda, ni cultivos declarados en {radio_cultivo} km. OpenStreetMap se releva a mano y su cobertura es despareja: en buena parte del continente la minería chica y los pozos todavía no están cargados, y casi ningún campo dice qué se siembra en él. Que no aparezca no quiere decir que no exista.':
    'Não há atividade industrial, agroindústria nem infraestrutura de passagem *mapeada* em {radio} km ao redor, nem cultivos declarados em {radio_cultivo} km. O OpenStreetMap é levantado à mão e a sua cobertura é desigual: em boa parte do continente a mineração pequena e os poços ainda não estão carregados, e quase nenhuma área diz o que se planta nela. Que não apareça não quer dizer que não exista.',
  'Hay más de los que entran en una consulta: las cantidades son un piso, no un total.':
    'Há mais do que cabe em uma consulta: as quantidades são um piso, não um total.',
  'OpenStreetMap (ODbL), radio de {radio} km. La distancia es al borde del rasgo mapeado y el rumbo, hacia su centro; en ductos y líneas, al punto más cercano de la traza. La infraestructura —ductos, líneas y estaciones transformadoras— se busca en {radio_infraestructura} km, porque no contamina sino que restringe, y una restricción lejos no restringe. Los cultivos se buscan en {radio_cultivo} km y sólo aparecen los campos que declaran qué se siembra, que son pocos. Es un radio de vecindad, no un modelo de deriva de agroquímicos. Se nombra la actividad, no a quien la realiza.':
    'OpenStreetMap (ODbL), raio de {radio} km. A distância é até a borda do elemento mapeado e o rumo, até o seu centro; em dutos e linhas, até o ponto mais próximo do traçado. A infraestrutura —dutos, linhas e subestações— é buscada em {radio_infraestructura} km, porque não contamina e sim restringe, e uma restrição longe não restringe. Os cultivos são buscados em {radio_cultivo} km e só aparecem as áreas que declaram o que se planta, que são poucas. É um raio de vizinhança, não um modelo de deriva de agrotóxicos. Nomeia-se a atividade, não quem a realiza.',

  // ─── La escala de permanencia ──────────────────────────────────────────────
  'Escala de permanencia': 'Escala de permanência',
  'Los 8 factores de Yeomans para diseñar el predio, de lo más permanente a lo más cambiable. Marcá lo que ya analizaste o decidiste y anotá la decisión. Se guarda con el proyecto.':
    'Os 8 fatores de Yeomans para projetar a propriedade, do mais permanente ao mais mutável. Marque o que você já analisou ou decidiu e anote a decisão. Fica salvo com o projeto.',
  'Nota / decisión…': 'Nota / decisão…',
  '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% medio':
    '{longitud} · ↑{sube} ↓{baja} m · {pendiente}% médio',
  'Cerrar perfil': 'Fechar o perfil',
  '{pend}% local': '{pend}% local',

  // ─── El riego ──────────────────────────────────────────────────────────────
  'Riego por sector (ETc → caudal)': 'Irrigação por setor (ETc → vazão)',
  'Cargá el *clima* para tomar la evapotranspiración (ETo) y la lluvia mensual. El riego se calcula sobre esos datos.':
    'Carregue o *clima* para tomar a evapotranspiração (ETo) e a chuva mensal. A irrigação é calculada sobre esses dados.',
  'Zona de riego': 'Zona de irrigação',
  'Manual (ingresar ha)': 'Manual (informar ha)',
  'Sector (ha)': 'Setor (ha)',
  'Sector (ha) · de la zona': 'Setor (ha) · da zona',
  'Horas de riego/día': 'Horas de rega/dia',
  'Agua útil del suelo: {agua} mm/m (de Suelo → agua útil 0–100 cm).':
    'Água disponível do solo: {agua} mm/m (de Solo → água disponível 0–100 cm).',
  'Agua útil asumida {agua} mm/m. Cargá Suelo para afinar el turno de riego.':
    'Água disponível assumida {agua} mm/m. Carregue Solo para afinar o turno de rega.',
  'Pico ({mes})': 'Pico ({mes})',
  'necesidad neta de riego': 'necessidade líquida de irrigação',
  'nodo de consumo (red B1)': 'nó de consumo (rede B1)',
  'Caudal en {horas} h': 'Vazão em {horas} h',
  'si regás por turnos': 'se você regar por turnos',
  '{neto} mm/año netos': '{neto} mm/ano líquidos',
  'Turno de riego (mes pico)': 'Turno de rega (mês de pico)',
  'Cada': 'A cada',
  'Lámina neta': 'Lâmina líquida',
  'Lámina bruta': 'Lâmina bruta',
  'La lámina neta = agua útil de la zona radicular × agotamiento permitido ({agotamiento} %). El intervalo se ajusta al consumo del mes de mayor demanda.':
    'A lâmina líquida = água disponível da zona das raízes × esgotamento permitido ({agotamiento} %). O intervalo se ajusta ao consumo do mês de maior demanda.',
  'Emisores': 'Emissores',
  '{caudal} L/h cada uno': '{caudal} L/h cada um',
  'Caudal sistema': 'Vazão do sistema',
  'Riego/día pico': 'Rega/dia no pico',
  '{horas} h por turno': '{horas} h por turno',
  'Necesidad de riego por mes': 'Necessidade de irrigação por mês',
  'FAO-56 · ETc = ETo·Kc, precipitación efectiva USDA-SCS, lámina por agua útil (Saxton-Rawls). El caudal continuo puede cargarse como consumo en la Red de agua para dimensionar la cañería.':
    'FAO-56 · ETc = ETo·Kc, precipitação efetiva USDA-SCS, lâmina por água disponível (Saxton-Rawls). A vazão contínua pode ser carregada como consumo na Rede de água para dimensionar a tubulação.',

  // ─── El emplazamiento y los sectores ───────────────────────────────────────
  'El relieve es muy plano o uniforme: sin sitios claros.':
    'O relevo é muito plano ou uniforme: sem locais claros.',
  'Análisis de sectores': 'Análise de setores',
  'Emplazamiento de vivienda': 'Localização da moradia',
  'La casa es la zona 0 del diseño. Sugerimos los mejores sitios por pendiente suave, orientación al sol, fuera de drenajes y posición media-alta.':
    'A casa é a zona 0 do projeto. Sugerimos os melhores locais por declividade suave, orientação ao sol, fora das linhas de drenagem e posição média-alta.',
  'Sugerir zona de vivienda': 'Sugerir zona de moradia',
  '🏠 Vivienda {n}': '🏠 Moradia {n}',
  'pend. {pendiente}% · {motivos}': 'decl. {pendiente}% · {motivos}',
  'Colocadas en el plano ✓': 'Colocadas na planta ✓',
  'Colocar {viviendas} en el plano': 'Colocar {viviendas} na planta',
  '{icono} Dibujando: {label}': '{icono} Desenhando: {label}',
  'Restaurar color por defecto': 'Restaurar a cor padrão',
  'Hacé clic en el mapa para delimitar el sector.': 'Clique no mapa para delimitar o setor.',
  '({vertices}/3 mínimo)': '({vertices}/3 mínimo)',
  '{vertices} vértices — listo': '{vertices} vértices — pronto',
  'Guardar sector ({vertices} vért.)': 'Salvar setor ({vertices} vért.)',
  'Marcar sector en mapa': 'Marcar setor no mapa',
  'Sectores detectados automáticamente ({n})': 'Setores detectados automaticamente ({n})',
  'Aplicar todos al plano': 'Aplicar todos à planta',
  'Aplicado al plano ✓': 'Aplicado à planta ✓',
  '+ Aplicar al plano': '+ Aplicar à planta',
  'Sectores marcados': 'Setores marcados',
  '{vertices} vértices': '{vertices} vértices',
  'Color personalizado': 'Cor personalizada',
  'restaurar': 'restaurar',
  'Usá el botón de arriba para marcar sectores en el mapa.':
    'Use o botão acima para marcar setores no mapa.',

  // ─── La silvopastura ───────────────────────────────────────────────────────
  'Hileras de árboles a nivel sobre las curvas, con pasto entre ellas: sombra para el ganado, forraje, cortina interna y retención de agua y suelo sin perder superficie de pastoreo.':
    'Fileiras de árvores em nível sobre as curvas, com pasto entre elas: sombra para o gado, forragem, quebra-vento interno e retenção de água e solo sem perder área de pastoreio.',
  'Primero calculá la topografía para trazar las hileras sobre las curvas de nivel.':
    'Primeiro calcule a topografia para traçar as fileiras sobre as curvas de nível.',
  'Separación entre hileras (vertical)': 'Espaçamento entre fileiras (vertical)',
  'Desnivel entre una hilera y la siguiente ladera abajo.':
    'Desnível entre uma fileira e a seguinte encosta abaixo.',
  'Distancia entre árboles': 'Distância entre árvores',
  'Espaciamiento de plantación dentro de cada hilera.':
    'Espaçamento de plantio dentro de cada fileira.',
  'Generar hileras': 'Gerar fileiras',
  'hileras': 'fileiras',
  'árboles': 'árvores',
  'Hileras cada {desnivel} m de desnivel · árboles cada {espaciamiento} m. Orientativo — no elige especie ni valida densidad.':
    'Fileiras a cada {desnivel} m de desnível · árvores a cada {espaciamiento} m. Orientativo — não escolhe espécie nem valida densidade.',

  // ─── Los sitios de represa ─────────────────────────────────────────────────
  'No se encontraron sitios claros dentro del terreno. Probá con la cuenca a mano.':
    'Não foram encontrados locais claros dentro do terreno. Tente com a bacia à mão.',
  'Hubo un error al buscar sitios. Reintentá.': 'Houve um erro ao buscar locais. Tente de novo.',
  'Buscando sitios…': 'Buscando locais…',
  'Sugerir mejores sitios de represa': 'Sugerir os melhores locais de barragem',
  'Rankeados por eficiencia (agua embalsable ÷ muro): prioriza los cuellos de botella entre laderas, donde poco muro embalsa mucho.':
    'Ordenados por eficiência (água represável ÷ barramento): prioriza os gargalos entre encostas, onde pouco barramento represa muito.',
  'agua/muro': 'água/barramento',
  'Muro': 'Barramento',
  'Ancho muro': 'Largura do barramento',
  'Altura': 'Altura',
  'Sitio puesto en el mapa': 'Local posto no mapa',
  'Poner el sitio en el mapa': 'Pôr o local no mapa',
  'Las cifras salen del relieve global (~30 m) con la altura de muro mejor rankeada: sirven para ordenar los sitios entre sí, no como proyecto. El pin marca dónde iría el muro; el espejo lo dibujás vos en «Cálculo de embalse», sobre las curvas de nivel finas.':
    'Os números saem do relevo global (~30 m) com a altura de barramento mais bem ranqueada: servem para ordenar os locais entre si, não como projeto. O pino marca onde iria o barramento; o espelho é você quem desenha em «Cálculo de reservatório», sobre as curvas de nível finas.',

  // ─── El sol y las sombras ──────────────────────────────────────────────────
  'Sol y sombras': 'Sol e sombras',
  'Calculá primero la *topografía* (grilla de elevación densa) para proyectar las sombras del terreno.':
    'Calcule primeiro a *topografia* (grade de elevação densa) para projetar as sombras do terreno.',
  'Sombras activas — ocultar': 'Sombras ativas — ocultar',
  'Mostrar mapa de sombras': 'Mostrar o mapa de sombras',
  'Altura del sol': 'Altura do sol',
  'sobre el horizonte': 'sobre o horizonte',
  'dirección del sol': 'direção do sol',
  'El sol está bajo el horizonte a esta hora — todo el predio queda en penumbra.':
    'O sol está abaixo do horizonte a esta hora — toda a propriedade fica na penumbra.',
  'Fecha (día del año)': 'Data (dia do ano)',
  'día {doy}': 'dia {doy}',
  'Hora solar': 'Hora solar',
  'Pausar': 'Pausar',
  'Ver pasar el día': 'Ver o dia passar',
  'Horas de sol del día': 'Horas de sol do dia',
  'mín': 'mín',
  'prom': 'média',
  'Luz astronómica del día: {horas} h ({salida}–{puesta}).':
    'Luz astronômica do dia: {horas} h ({salida}–{puesta}).',
  'Incluye la sombra de los objetos.': 'Inclui a sombra dos objetos.',
  'Ocultar mapa de horas de sol': 'Ocultar o mapa de horas de sol',
  'Calcular horas de sol': 'Calcular horas de sol',
  'Objetos que dan sombra': 'Objetos que fazem sombra',
  'Hacé clic en el mapa para plantar el árbol.': 'Clique no mapa para plantar a árvore.',
  'Levantar un polígono del plano como volumen:': 'Levantar um polígono da planta como volume:',
  'Dibujá una zona o un polígono (la casa, el galpón, una tapia) y vas a poder levantarlo acá con su altura.':
    'Desenhe uma zona ou um polígono (a casa, o galpão, um muro) e você vai poder levantá-lo aqui com a sua altura.',
  'Sombras del terreno por ray-march sobre el MDE ({relieve}). Las sombras de árboles y construcciones se proyectan geométricamente (mucho más finas que la celda del MDE) y suponen suelo plano bajo el objeto. Hora solar, sin nubes. Orientativo para ubicar cultivos, invernaderos, viviendas y paneles.':
    'Sombras do terreno por ray-march sobre o MDT ({relieve}). As sombras de árvores e construções são projetadas geometricamente (muito mais finas que a célula do MDT) e supõem solo plano sob o objeto. Hora solar, sem nuvens. Orientativo para localizar cultivos, estufas, moradias e painéis.',

  // ─── La topografia ─────────────────────────────────────────────────────────
  'No se pudo consultar el relieve. Revisá la conexión y probá de nuevo.':
    'Não foi possível consultar o relevo. Verifique a conexão e tente de novo.',
  'Agregá mojones para consultar la elevación y pendiente del terreno.':
    'Adicione marcos para consultar a elevação e a declividade do terreno.',
  '{resolucion} · enciende relieve + curvas': '{resolucion} · liga relevo + curvas',
  'Mejor modelo disponible del lugar · enciende relieve + curvas':
    'Melhor modelo disponível do lugar · liga relevo + curvas',
  'Analizando…': 'Analisando…',
  'Analizar relieve': 'Analisar o relevo',
  'Elevación mín.': 'Elevação mín.',
  'Elevación máx.': 'Elevação máx.',
  'max − min': 'máx − mín',
  'de la muestra': 'da amostra',
  'Pendiente y escurrimiento': 'Declividade e escoamento',
  'Dirección escurrimiento': 'Direção do escoamento',
  'agua fluye hacia {rumbo}': 'a água flui para {rumbo}',
  'Punto más alto: *{alto}* ({cota_alto} m) → más bajo: *{bajo}* ({cota_bajo} m)':
    'Ponto mais alto: *{alto}* ({cota_alto} m) → mais baixo: *{bajo}* ({cota_bajo} m)',
  'Resolución {resolucion}. Puede diferir de la topografía actual. No apto para diseño de obras sin relevamiento GPS profesional.':
    'Resolução {resolucion}. Pode diferir da topografia atual. Não é apto para projeto de obras sem levantamento GPS profissional.',
  'Medido sobre *{celdas}* celdas del relieve que caen adentro del perímetro. Es el mismo relieve que dibuja las curvas de nivel, así que el máximo de acá y el rótulo de la curva más alta coinciden.':
    'Medido sobre *{celdas}* células do relevo que caem dentro do perímetro. É o mesmo relevo que desenha as curvas de nível, então o máximo daqui e o rótulo da curva mais alta coincidem.',
  '*Es una muestra* de *{puntos}* puntos —los mojones, el centro y una grilla interior—, no el relieve completo: un pico o una vaguada entre dos puntos no aparece, y la pendiente general sale de los dos extremos de esa muestra. Calculá el relieve para que estos números salgan de todas las celdas.':
    '*É uma amostra* de *{puntos}* pontos —os marcos, o centro e uma grade interna—, não o relevo completo: um pico ou um talvegue entre dois pontos não aparece, e a declividade geral sai dos dois extremos dessa amostra. Calcule o relevo para que estes números saiam de todas as células.',
  'Perfil de elevación (mojones)': 'Perfil de elevação (marcos)',
  'min {cota} m': 'mín {cota} m',
  'max {cota} m': 'máx {cota} m',

  // ─── El vaso real de la represa ────────────────────────────────────────────
  'El vaso que encuentra el terreno': 'O vaso que o terreno encontra',
  '({veces}× el dibujado)': '({veces}× o desenhado)',
  'Vaso real · agua': 'Vaso real · água',
  'Polígono · agua': 'Polígono · água',
  'Vaso real · espejo': 'Vaso real · espelho',
  'Polígono · espejo': 'Polígono · espelho',
  'Cota de derrame': 'Cota de vertimento',
  'Límite del relieve disponible': 'Limite do relevo disponível',
  'Por encima de esa cota el agua se va por la silla de montar más baja del contorno y el embalse no existe. Ahí va el vertedero: el punto está marcado en el mapa.':
    'Acima dessa cota a água sai pela sela mais baixa do contorno e o reservatório não existe. Ali vai o vertedouro: o ponto está marcado no mapa.',
  'Al nivel actual quedan {margen} m de margen.': 'No nível atual restam {margen} m de margem.',
  'El vaso llega al límite de la ventana de relieve antes de encontrar por dónde derramar, así que esa cota es lo que el modelo alcanza a ver y no la cota de derrame del terreno.':
    'O vaso chega ao limite da janela de relevo antes de encontrar por onde verter, então essa cota é o que o modelo consegue ver e não a cota de vertimento do terreno.',
  'El nivel de agua que estás mirando está por encima de ese tope: el agua se iría antes de llegar ahí. El volumen del vaso real que figura arriba es el de un embalse que no se puede llenar tanto.':
    'O nível de água que você está olhando está acima desse teto: a água sairia antes de chegar ali. O volume do vaso real que aparece acima é o de um reservatório que não pode encher tanto.',
  'Prof. contra el muro': 'Prof. contra o barramento',
  'Prof. máxima del vaso': 'Prof. máxima do vaso',
  'No son el mismo número y el que decide la altura del muro es el primero. En un cuello de botella con hoya, el punto más hondo del vaso está lejos del muro; el muro sólo tiene que llegar al pelo de agua que toca su cara interna. El dimensionamiento de abajo todavía usa la profundidad máxima, que lo engorda.':
    'Não são o mesmo número, e o que decide a altura do barramento é o primeiro. Em um gargalo com uma cova no fundo, o ponto mais fundo do vaso está longe do barramento; o barramento só precisa chegar ao nível de água que toca a sua face interna. O dimensionamento abaixo ainda usa a profundidade máxima, que o engorda.',
  'El vaso real se inunda desde el muro con el método Priority-Flood (Barnes, Lehman y Mulla, 2014: *Computers & Geosciences* 62: 117–127) sobre {celdas} celdas de {paso} m. El polígono dibujado no define el volumen: define de qué lado del muro está el agua. *Los dos números se muestran juntos a propósito*, hasta validar el nuevo con predios medidos; el que sigue alimentando el movimiento de tierra y la simulación anual es el del polígono.':
    'O vaso real é inundado a partir do barramento com o método Priority-Flood (Barnes, Lehman e Mulla, 2014: *Computers & Geosciences* 62: 117–127) sobre {celdas} células de {paso} m. O polígono desenhado não define o volume: define de que lado do barramento está a água. *Os dois números aparecem juntos de propósito*, até validar o novo com propriedades medidas; o que continua alimentando o movimento de terra e a simulação anual é o do polígono.',

  // ─── El vertedero ──────────────────────────────────────────────────────────
  'Punta A': 'Ponta A',
  'Punta B': 'Ponta B',
  'empatan': 'empatam',
  'ninguna': 'nenhuma',
  'De qué lado va el vertedero': 'De que lado vai o vertedouro',
  'Los dos criterios son los de la fuente y en ese orden: primero la *pendiente*, porque es la que decide si el vertido encárcava, y después el *recorrido hasta el cauce*, que es costo. El recorrido se mide siguiendo el agua sobre el relieve desde cada punta hasta el curso que la represa interrumpe, y el camino del lado elegido se dibuja en el mapa: lo que hay que mirar es si el agua va para donde dice.':
    'Os dois critérios são os da fonte e nessa ordem: primeiro a *declividade*, porque é a que decide se o vertimento abre voçoroca, e depois o *percurso até o curso de água*, que é custo. O percurso é medido seguindo a água sobre o relevo desde cada ponta até o curso que a barragem interrompe, e o caminho do lado escolhido é desenhado no mapa: o que é preciso olhar é se a água vai para onde diz.',
  'Lo que se mide es la pendiente del *terreno alrededor* de cada punta, no la del canal: con celdas de relieve de decenas de metros un canal de vertedero no existe en el modelo. Sirve para comparar las dos puntas entre sí, que es la pregunta de este paso; el vertedero se dimensiona aparte y el ancho se releva a campo. Fuentes: {fuentes}.':
    'O que se mede é a declividade do *terreno ao redor* de cada ponta, não a do canal: com células de relevo de dezenas de metros um canal de vertedouro não existe no modelo. Serve para comparar as duas pontas entre si, que é a pergunta deste passo; o vertedouro é dimensionado à parte e a largura se levanta em campo. Fontes: {fuentes}.',

  // ─── La zonificacion ───────────────────────────────────────────────────────
  'Zonificación del predio': 'Zoneamento da propriedade',
  'Dibujando: {label}': 'Desenhando: {label}',
  'Hacé clic en el mapa para agregar vértices.': 'Clique no mapa para adicionar vértices.',
  '{vertices} vértices — listo para guardar': '{vertices} vértices — pronto para salvar',
  'Guardar zona ({vertices} vért.)': 'Salvar zona ({vertices} vért.)',
  'Nueva zona': 'Nova zona',
  'Aún no hay zonas. Creá la primera usando el botón de arriba.':
    'Ainda não há zonas. Crie a primeira usando o botão acima.',
  'Usos del suelo · {area} ha en total': 'Usos do solo · {area} ha no total',
  'Uso': 'Uso',
  '{area} ha · {vertices} vértices': '{area} ha · {vertices} vértices',
  'Observaciones, plan de uso...': 'Observações, plano de uso...',

  // ─── Lo que contestan las rutas ────────────────────────────────────────────
  'Necesitás iniciar sesión.': 'Você precisa entrar na sua conta.',
  'Esta función está incluida en el plan {plan}.': 'Esta função está incluída no plano {plan}.',
  'Demasiadas solicitudes. Probá de nuevo en un momento.':
    'Solicitações demais. Tente de novo em um momento.',
  'Tu sesión venció. Volvé a ingresar.': 'A sua sessão venceu. Entre novamente.',
  'Los asientos los incluye el plan Estudio.': 'Os assentos estão incluídos no plano Estudio.',
  'Solicitud inválida.': 'Solicitação inválida.',
  'Escribí un mail válido, con arroba y dominio.':
    'Escreva um e-mail válido, com arroba e domínio.',
  'Falta el asiento.': 'Falta o assento.',
  'El asistente todavía no está disponible.': 'O assistente ainda não está disponível.',
  'Esperá unos segundos antes de la próxima pregunta.':
    'Espere alguns segundos antes da próxima pergunta.',
  'JSON inválido.': 'JSON inválido.',
  'Escribí una pregunta.': 'Escreva uma pergunta.',
  'La pregunta no puede pasar de {tope} caracteres.':
    'A pergunta não pode passar de {tope} caracteres.',
  'Falta el análisis del proyecto.': 'Falta a análise do projeto.',
  'No se pudo responder ahora. Probá de nuevo; si sigue pasando, avisanos con el código {codigo}.':
    'Não foi possível responder agora. Tente de novo; se continuar acontecendo, avise a gente com o código {codigo}.',
  'El asistente no devolvió una respuesta.': 'O assistente não devolveu uma resposta.',
  'Faltan lat/lng.': 'Faltam lat/lng.',
  'Coordenadas fuera de rango.': 'Coordenadas fora da faixa.',
  'Iniciá sesión.': 'Entre na sua conta.',
  'Demasiados intentos. Esperá un momento y probá de nuevo.':
    'Tentativas demais. Espere um momento e tente de novo.',
  'Ingresá un código.': 'Informe um código.',
  'No pudimos validar el código.': 'Não conseguimos validar o código.',
  'Falta arranque, el día de rebrote en formato MM-DD.':
    'Falta arranque, o dia de rebrota no formato MM-DD.',
  'El 29 de febrero no existe en tres de cada cuatro años: elegí otro día de arranque.':
    'O 29 de fevereiro não existe em três de cada quatro anos: escolha outro dia de início.',
  'Falta dias, el largo de la temporada, entre 1 y 365.':
    'Falta dias, a duração da temporada, entre 1 e 365.',
  'Falta aw: el agua útil de las tres capas de 30 cm en mm, separadas por coma.':
    'Falta aw: a água disponível das três camadas de 30 cm em mm, separadas por vírgula.',
  'cn tiene que estar entre 0 y 100 sin incluirlos: en 0 la retención es infinita y en 100 escurre toda la lluvia.':
    'cn tem que estar entre 0 e 100 sem incluí-los: em 0 a retenção é infinita e em 100 escoa toda a chuva.',
  'lat/lng no son números.': 'lat/lng não são números.',
  'Open-Meteo no disponible, reintentá en unos segundos.':
    'Open-Meteo não disponível, tente de novo em alguns segundos.',
  'Open-Meteo respondió con error {codigo}.': 'Open-Meteo respondeu com erro {codigo}.',
  'Respuesta inválida de Open-Meteo.': 'Resposta inválida de Open-Meteo.',
  'Open-Meteo no devolvió serie para este punto.': 'Open-Meteo não devolveu série para este ponto.',
  'La serie de este punto trae {dias} días incompletos y la cadena es continua, así que un hueco se arrastra a las temporadas siguientes. No se puede calcular el índice acá.':
    'A série deste ponto traz {dias} dias incompletos e a cadeia é contínua, então uma lacuna se arrasta para as temporadas seguintes. Não é possível calcular o índice aqui.',
  'La ventana de temporada pedida no es válida.': 'A janela de temporada pedida não é válida.',
  'El balance no corrió con estas entradas: revisá el agua útil y la ventana.':
    'O balanço não rodou com estas entradas: confira a água disponível e a janela.',
  'Open-Meteo no devolvió serie diaria para este punto.':
    'Open-Meteo não devolveu série diária para este ponto.',
  'Serie insuficiente para calcular extremos.': 'Série insuficiente para calcular extremos.',
  'Faltan desde/hasta, en formato YYYY-MM-DD.': 'Faltam desde/hasta, no formato YYYY-MM-DD.',
  'Las fechas van en formato YYYY-MM-DD.': 'As datas vão no formato YYYY-MM-DD.',
  'Alguna de las dos fechas no existe.': 'Alguma das duas datas não existe.',
  'La fecha de inicio tiene que ser anterior o igual a la de fin.':
    'A data de início tem que ser anterior ou igual à de fim.',
  'La ventana pedida son {dias} días y el tope es {tope}. Se pide una temporada de crecimiento y su calentamiento, no la serie entera.':
    'A janela pedida tem {dias} dias e o limite é {tope}. Pede-se uma temporada de crescimento e o seu aquecimento, não a série inteira.',
  'El archivo de ERA5 arranca el {dia}.': 'O arquivo de ERA5 começa em {dia}.',
  'Open-Meteo no devolvió serie para esta ventana.':
    'Open-Meteo não devolveu série para esta janela.',
  'Daymet no disponible.': 'Daymet não disponível.',
  'Daymet respondió {codigo}.': 'Daymet respondeu {codigo}.',
  'Daymet cambió el formato de la tabla.': 'Daymet mudou o formato da tabela.',
  'NASA POWER no disponible, reintentá en unos segundos.':
    'NASA POWER não disponível, tente de novo em alguns segundos.',
  'NASA POWER respondió con error {codigo}.': 'NASA POWER respondeu com erro {codigo}.',
  'Se necesitan al menos 3 mojones.': 'São necessários ao menos 3 marcos.',
  'Planetary Computer respondió {codigo}.': 'Planetary Computer respondeu {codigo}.',
  'No se pudo consultar la cobertura (Planetary Computer no disponible).':
    'Não foi possível consultar a cobertura (Planetary Computer não disponível).',
  'Sin datos de cobertura para esta ubicación.': 'Sem dados de cobertura para esta localização.',
  'No se pudo calcular la cobertura ({codigo}).':
    'Não foi possível calcular a cobertura ({codigo}).',
  'El cálculo de cobertura tardó demasiado, reintentá.':
    'O cálculo de cobertura demorou demais, tente de novo.',
  'Respuesta de cobertura sin datos.': 'Resposta de cobertura sem dados.',
  'Ese idioma no está disponible.': 'Esse idioma não está disponível.',
  'No pudimos guardar el idioma. Probá nuevamente.':
    'Não conseguimos salvar o idioma. Tente novamente.',
  'Ingresá un nombre de entre 2 y 120 caracteres.': 'Informe um nome de 2 a 120 caracteres.',
  'No pudimos guardar el nombre. Probá nuevamente.':
    'Não conseguimos salvar o nome. Tente novamente.',
  'Faltan los puntos.': 'Faltam os pontos.',
  'Un pedido no puede pasar de 500 puntos.': 'Um pedido não pode passar de 500 pontos.',
  'No se pudo obtener el contexto (servicios no disponibles).':
    'Não foi possível obter o contexto (serviços não disponíveis).',
  'Demasiadas búsquedas seguidas. Esperá unos segundos.':
    'Buscas demais em seguida. Espere alguns segundos.',
  'Servicio de búsqueda no disponible.': 'Serviço de busca não disponível.',
  'No se pudo buscar la localidad.': 'Não foi possível buscar a localidade.',
  'Macrostrat respondió {codigo}.': 'Macrostrat respondeu {codigo}.',
  'No se pudo consultar la geología (Macrostrat no disponible).':
    'Não foi possível consultar a geologia (Macrostrat não disponível).',
  'Ningún mapa geológico cubre ese punto.': 'Nenhum mapa geológico cobre esse ponto.',
  'CHIRPS sólo cubre entre {tope}°S y {tope}°N.': 'CHIRPS só cobre entre {tope}°S e {tope}°N.',
  'ClimateSERV no responde.': 'ClimateSERV não responde.',
  'ClimateSERV rechazó el pedido.': 'ClimateSERV recusou o pedido.',
  'CHIRPS no tiene datos para este punto.': 'CHIRPS não tem dados para este ponto.',
  'Falta la superficie en hectáreas.': 'Falta a área em hectares.',
  'La superficie tiene que estar entre {min} y {max} ha. Abajo del piso el resultado es ruido; arriba del techo un punto solo ya no describe al predio.':
    'A área tem que estar entre {min} e {max} ha. Abaixo do piso o resultado é ruído; acima do teto um só ponto já não descreve a propriedade.',
  'El servidor de clima (NASA POWER) no respondió. Reintentá en unos segundos.':
    'O servidor de clima (NASA POWER) não respondeu. Tente de novo em alguns segundos.',
  'El servidor de clima respondió {codigo}. Reintentá en unos segundos.':
    'O servidor de clima respondeu {codigo}. Tente de novo em alguns segundos.',
  'El servidor de clima devolvió una respuesta que no se pudo leer.':
    'O servidor de clima devolveu uma resposta que não foi possível ler.',
  'El servidor de clima no devolvió los parámetros esperados.':
    'O servidor de clima não devolveu os parâmetros esperados.',
  'No se pudo calcular el prediagnóstico con esos datos.':
    'Não foi possível calcular o pré-diagnóstico com esses dados.',
  'Esta ecorregión todavía no tiene ficha propia en el catálogo, así que lo que se muestra es el bioma global, que es más grueso.':
    'Esta ecorregião ainda não tem ficha própria no catálogo, então o que aparece é o bioma global, que é mais grosseiro.',
  'No se pudo determinar la ecorregión: {detalle}':
    'Não foi possível determinar a ecorregião: {detalle}',
  'El pronóstico todavía no está disponible.': 'A previsão ainda não está disponível.',
  'lat/lng fuera de rango.': 'lat/lng fora da faixa.',
  'Falta el proyecto.': 'Falta o projeto.',
  'No se encontró el proyecto.': 'O projeto não foi encontrado.',
  'La medición satelital todavía no está disponible.':
    'A medição por satélite ainda não está disponível.',
  'SoilGrids rechazó la consulta ({codigo}).': 'SoilGrids recusou a consulta ({codigo}).',
  'No se pudo leer SoilGrids (ISRIC) ni desde los rásters ni desde la API de consulta. El dato del punto existe: volvé a tocar «Analizar suelo» en un minuto. Cuando entre queda guardado 30 días y no se vuelve a pedir.':
    'Não foi possível ler o SoilGrids (ISRIC) nem pelos rasters nem pela API de consulta. O dado do ponto existe: toque de novo em «Analisar o solo» em um minuto. Quando entrar, fica guardado 30 dias e não é pedido de novo.',
  'Soil Data Access no disponible.': 'Soil Data Access não disponível.',
  'Soil Data Access respondió {codigo}.': 'Soil Data Access respondeu {codigo}.',
  'Wayback respondió {codigo}.': 'Wayback respondeu {codigo}.',
  'No se pudo cargar el índice histórico (Wayback no disponible).':
    'Não foi possível carregar o índice histórico (Wayback não disponível).',

  // ─── Cuando algo falla ─────────────────────────────────────────────────────
  'No hubo respuesta. Revisá la conexión y probá de nuevo.':
    'Não houve resposta. Verifique a conexão e tente de novo.',
  'La consulta tardó demasiado. Probá de nuevo en unos segundos.':
    'A consulta demorou demais. Tente de novo em alguns segundos.',
  'El servicio de relieve no contestó. Probá de nuevo en unos minutos.':
    'O serviço de relevo não respondeu. Tente de novo em alguns minutos.',
  'Pasaron 30 segundos sin respuesta. Intentá de nuevo.':
    'Passaram 30 segundos sem resposta. Tente de novo.',
  'Sin datos de elevación válidos.': 'Sem dados de elevação válidos.',
  'El servidor de clima (NASA POWER) tardó demasiado. Reintentá en unos segundos.':
    'O servidor de clima (NASA POWER) demorou demais. Tente de novo em alguns segundos.',
  'El servicio de cobertura respondió {codigo}.': 'O serviço de cobertura respondeu {codigo}.',
  'No se obtuvieron píxeles de cobertura para el predio.':
    'Não foram obtidos pixels de cobertura para a propriedade.',
  'Marcá al menos 3 mojones para ubicar el predio.':
    'Marque ao menos 3 marcos para localizar a propriedade.',
  'El servicio de contexto respondió {codigo}.': 'O serviço de contexto respondeu {codigo}.',
  'El servicio de suelo no respondió ({codigo}). Probá de nuevo en un minuto.':
    'O serviço de solo não respondeu ({codigo}). Tente de novo em um minuto.',
  'El servicio histórico respondió {codigo}.': 'O serviço histórico respondeu {codigo}.',
  'El GeoTIFF no dice en qué proyección está. Reproyectalo a WGS84 o UTM WGS84.':
    'O GeoTIFF não diz em que projeção está. Reprojete para WGS84 ou UTM WGS84.',
  'Proyección no soportada (EPSG {epsg}). Reproyectá el GeoTIFF a WGS84 o UTM WGS84.':
    'Projeção não suportada (EPSG {epsg}). Reprojete o GeoTIFF para WGS84 ou UTM WGS84.',
  'El GeoTIFF no tiene bandas.': 'O GeoTIFF não tem bandas.',
  'El archivo tiene {bandas} bandas: parece una imagen, no un modelo de elevación. Para calcarlo de fondo usá «Pegar plano».':
    'O arquivo tem {bandas} bandas: parece uma imagem, não um modelo de elevação. Para decalcá-lo de fundo use «Colar planta».',
  'El GeoTIFF no tiene cotas válidas.': 'O GeoTIFF não tem cotas válidas.',
  'No se pudo leer el archivo KMZ.': 'Não foi possível ler o arquivo KMZ.',
  'El KMZ no contiene un archivo .kml.': 'O KMZ não contém um arquivo .kml.',
  'Archivo .kml vacío.': 'Arquivo .kml vazio.',
  'El CSV no tiene datos.': 'O CSV não tem dados.',
  'El CSV necesita columnas «lat» y «lng» (o latitude/longitude). Columnas encontradas: {columnas}.':
    'O CSV precisa das colunas «lat» e «lng» (ou latitude/longitude). Colunas encontradas: {columnas}.',
  'No se encontraron coordenadas válidas en el CSV.':
    'Não foram encontradas coordenadas válidas no CSV.',
  'No se encontraron coordenadas en el archivo.': 'Não foram encontradas coordenadas no arquivo.',
  'No hay sesión activa.': 'Não há sessão ativa.',
  'Tu plan incluye 1 proyecto activo. Eliminá alguno o pasá a un plan superior para crear más.':
    'O seu plano inclui 1 projeto ativo. Exclua algum ou passe para um plano superior para criar mais.',
  'Tu plan incluye {tope} proyectos activos. Eliminá alguno o pasá a un plan superior para crear más.':
    'O seu plano inclui {tope} projetos ativos. Exclua algum ou passe para um plano superior para criar mais.',
  'Se necesitan al menos 2 puntos.': 'São necessários ao menos 2 pontos.',
  'No se pudo construir la línea.': 'Não foi possível construir a linha.',
  'No se pudieron generar puntos de muestra.': 'Não foi possível gerar pontos de amostra.',
  'Polígono inválido.': 'Polígono inválido.',
  'Ninguna celda del grid cayó dentro del polígono.':
    'Nenhuma célula da grade caiu dentro do polígono.',
  'No recibimos la URL de pago.': 'Não recebemos a URL de pagamento.',
  'Iniciá sesión para dar de baja la suscripción.':
    'Entre na sua conta para cancelar a assinatura.',
  'El servicio de pronóstico no respondió, probá de nuevo en un rato.':
    'O serviço de previsão não respondeu, tente de novo daqui a pouco.',
  'El servicio de pronóstico respondió con error {codigo}.':
    'O serviço de previsão respondeu com erro {codigo}.',
  'Respuesta inválida del servicio de pronóstico.': 'Resposta inválida do serviço de previsão.',
  'El servicio no devolvió pronóstico para este punto.':
    'O serviço não devolveu previsão para este ponto.',
  'El proyecto todavía no tiene un predio dibujado.':
    'O projeto ainda não tem uma propriedade desenhada.',
  'El predio del proyecto no cierra un polígono.':
    'A propriedade do projeto não fecha um polígono.',
  'La medición satelital no está configurada todavía.':
    'A medição por satélite ainda não está configurada.',
  'El servicio satelital no respondió, probá de nuevo en un rato.':
    'O serviço de satélite não respondeu, tente de novo daqui a pouco.',
  'La medición satelital rechazó las credenciales.':
    'A medição por satélite recusou as credenciais.',
  'Se agotó la cuota mensual de mediciones satelitales.':
    'Esgotou-se a cota mensal de medições por satélite.',
  'El servicio satelital respondió con error {codigo}.':
    'O serviço de satélite respondeu com erro {codigo}.',
  'Respuesta inválida del servicio satelital.': 'Resposta inválida do serviço de satélite.',
  'RESOLVE respondió {codigo}.': 'RESOLVE respondeu {codigo}.',
  'No se pudo consultar la ecorregión (RESOLVE no disponible).':
    'Não foi possível consultar a ecorregião (RESOLVE não disponível).',
  'RESOLVE contestó con un error: {mensaje}.': 'RESOLVE respondeu com um erro: {mensaje}.',
  'Sin ecorregión terrestre en ese punto.': 'Sem ecorregião terrestre nesse ponto.',
  'Ese mail ya tiene un asiento. Revisá la lista de abajo.':
    'Esse e-mail já tem um assento. Confira a lista abaixo.',
  'Ese mail no parece válido. Revisalo y probá de nuevo.':
    'Esse e-mail não parece válido. Confira e tente de novo.',
  'Tu cuenta ya es una de las {cuentas}; los asientos son para las otras {asientos}.':
    'A sua conta já é uma das {cuentas}; os assentos são para as outras {asientos}.',
  'Estudio incluye {cuentas} cuentas (la tuya y {asientos} asientos). Revocá uno para invitar a otra persona.':
    'Estudio inclui {cuentas} contas (a sua e {asientos} assentos). Revogue um para convidar outra pessoa.',
  'No se pudo revocar.': 'Não foi possível revogar.',
  'Ese asiento no está vigente.': 'Esse assento não está vigente.',
  'Esta forma se coloca con un solo clic.': 'Esta forma se coloca com um só clique.',
  '{forma} necesita {minimo} puntos: todavía no marcaste ninguno.':
    '{forma} precisa de {minimo} pontos: você ainda não marcou nenhum.',
  '{forma} necesita {minimo} puntos: marcaste 1.':
    '{forma} precisa de {minimo} pontos: você marcou 1.',
  '{forma} necesita {minimo} puntos: marcaste {puestos}.':
    '{forma} precisa de {minimo} pontos: você marcou {puestos}.',
  'Una línea': 'Uma linha',
  'Una curva': 'Uma curva',
  'Un polígono': 'Um polígono',
  'Un círculo': 'Um círculo',
  'Una cota': 'Uma cota',
  'Una flecha': 'Uma seta',
  'No pudimos verificar tu sesión. Probá recargar la página; si sigue pasando, avisanos con el código {codigo}.':
    'Não conseguimos verificar a sua sessão. Tente recarregar a página; se continuar acontecendo, avise a gente com o código {codigo}.',
  'La muestra gratis de topografía llega hasta {tope} ha y este predio tiene {predio} ha. Sin tope de tamaño está en el plan {plan}.':
    'A amostra grátis de topografia vai até {tope} ha e esta propriedade tem {predio} ha. Sem limite de tamanho está no plano {plan}.',
  'Unidad sin nombre en el mapa': 'Unidade sem nome no mapa',
  'Mapa no identificado': 'Mapa não identificado',
  'Sin cita en la fuente': 'Sem citação na fonte',
  'Mercado Pago no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con PayPal o escribinos.':
    'O Mercado Pago não conseguiu iniciar este pagamento. Nada foi cobrado e o seu plano continua como estava. Tente com PayPal ou escreva para nós.',
  'PayPal no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con Mercado Pago o escribinos.':
    'O PayPal não conseguiu iniciar este pagamento. Nada foi cobrado e o seu plano continua como estava. Tente com Mercado Pago ou escreva para nós.',

  // ─── Lo que el prediagnostico no sabe ──────────────────────────────────────
  'Es un rango porque el coeficiente de escurrimiento lo decide el suelo, y este prediagnóstico no lo mide: entre un suelo arenoso y uno arcilloso hay un factor {factor}, sobre pastura en estado regular. En suelos que se agrietan —vertisoles— hasta el extremo bajo puede quedar alto: con escurrimiento medido durante años en Patancheru, un vertisol escurrió entre el 7 y el 11 % de la lluvia donde esta tabla da 32 %. Para dimensionar un tanque o una represa hace falta el análisis de suelo del predio.':
    'É uma faixa porque o coeficiente de escoamento é decidido pelo solo, e este pré-diagnóstico não o mede: entre um solo arenoso e um argiloso há um fator {factor}, sobre pastagem em estado regular. Em solos que racham —vertissolos— até o extremo baixo pode ficar alto: com escoamento medido durante anos em Patancheru, um vertissolo escoou entre 7 e 11 % da chuva onde esta tabela dá 32 %. Para dimensionar uma cisterna ou uma barragem é necessária a análise de solo da propriedade.',
  'La lluvia y la temperatura salen de una grilla de unos 50 km, así que en montaña o cerca de la costa pueden diferir bastante de las del predio. Adentro de acequia se calibran con el dato de una estación cercana.':
    'A chuva e a temperatura saem de uma grade de uns 50 km, então em montanha ou perto da costa podem diferir bastante das da propriedade. Dentro de acequia são calibradas com o dado de uma estação próxima.',
  'El déficit se calculó suponiendo una capacidad de agua útil de {awc} mm, que es un valor medio: el suelo real del predio puede guardar la mitad o el doble, y eso mueve el déficit.':
    'O déficit foi calculado supondo uma capacidade de água disponível de {awc} mm, que é um valor médio: o solo real da propriedade pode guardar a metade ou o dobro, e isso move o déficit.',
  'Es el prediagnóstico de un punto, no el análisis del predio: todavía no hay cuenca de aporte, ni pendiente, ni líneas clave, ni sitios de represa.':
    'É o pré-diagnóstico de um ponto, não a análise da propriedade: ainda não há bacia de contribuição, nem declividade, nem linhas-chave, nem locais de barragem.',
  'NASA POWER — climatología 1981-2023, grilla de ~50 km, consultada por punto':
    'NASA POWER — climatologia 1981-2023, grade de ~50 km, consultada por ponto',
  'Coeficiente de escorrentía anual orientativo por grupo hidrológico y cobertura (tabla de lib/cuenca.ts; es una fracción media del año y no el CN de una tormenta, y en suelos que se agrietan se sabe alta)':
    'Coeficiente de escoamento anual orientativo por grupo hidrológico e cobertura (tabela de lib/cuenca.ts; é uma fração média do ano e não o CN de uma tempestade, e em solos que racham se sabe alta)',

  // ─── Los modulos que el asistente dice que leyo ────────────────────────────
  'clima': 'clima',
  'relieve': 'relevo',
  'suelo': 'solo',
  'captación': 'captação',
  'represa': 'barragem',
  'riego': 'irrigação',
  'cobertura': 'cobertura',
  'carbono': 'carbono',
  'entorno': 'entorno',
  'red de servicios': 'rede de serviços',
  'camellones': 'camalhões',
  'zonificación': 'zoneamento',

  // ─── El motor del electrificador ───────────────────────────────────────────
  'Los {hilos} hilos no están unidos en las puntas, así que no trabajan en paralelo: unirlos divide la resistencia por {hilos} y no cuesta nada.':
    'Os {hilos} fios não estão unidos nas pontas, então não trabalham em paralelo: uni-los divide a resistência por {hilos} e não custa nada.',
  '{veces} veces la resistencia del calibre 12,5 en una tirada de {km} km: la fuente dice textualmente que no hay que depender del polihilo en tiradas largas.':
    '{veces} vezes a resistência do calibre 12,5 em um trecho de {km} km: a fonte diz textualmente que não se deve depender do fio eletroplástico em trechos longos.',
  'Manda la fuga: con {hilos} hilos el alambre energizado son {millas} millas, y para la carga elegida —«{banda}»— la fuente da un joule por milla.':
    'Manda a fuga: com {hilos} fios o arame energizado são {millas} milhas, e para a carga escolhida —«{banda}»— a fonte dá um joule por milha.',
  'Manda la fuga: con {hilos} hilos el alambre energizado son {millas} millas, y para la carga elegida —«{banda}»— la fuente da un joule cada {por_joule} millas.':
    'Manda a fuga: com {hilos} fios o arame energizado são {millas} milhas, e para a carga escolhida —«{banda}»— a fonte dá um joule a cada {por_joule} milhas.',
  'Manda el recorrido: con el alambre limpio los hilos unidos no suman carga, así que gobierna la regla de un joule por milla de cerco.':
    'Manda o percurso: com o arame limpo os fios unidos não somam carga, então vale a regra de um joule por milha de cerca.',
  'No mezclar metales en el sistema de tierra: el par galvanizado-cobre se come las conexiones por electrólisis. La fuente pide el mismo metal en todo el circuito.':
    'Não misturar metais no sistema de aterramento: o par galvanizado-cobre corrói as conexões por eletrólise. A fonte pede o mesmo metal em todo o circuito.',
  'El equipo de {joules} J pide {metros} m de varilla por la regla de 3 pies por joule, bastante más que el mínimo de tres varillas.':
    'O aparelho de {joules} J pede {metros} m de haste pela regra de 3 pés por joule, bem mais que o mínimo de três hastes.',
  'A 90 m del equipo, poner el alambre a tierra hasta que baje a 2.000 V o menos y medir la última varilla: tendría que dar 0 y se tolera hasta {tolerancia} V. Si da más, se agregan varillas.':
    'A 90 m do aparelho, pôr o arame em contato com a terra até que baixe a 2.000 V ou menos e medir a última haste: deveria dar 0 e se tolera até {tolerancia} V. Se der mais, acrescentam-se hastes.',
  'El alambrado es corto: cualquier equipo del mercado alcanza en energía, así que lo que decide es la puesta a tierra.':
    'A cerca é curta: qualquer aparelho do mercado basta em energia, então o que decide é o aterramento.',
  'Con varios hilos y vegetación encima, la fuente menciona que algunos productores desconectan los hilos de abajo en la temporada de más pasto en vez de comprar más equipo.':
    'Com vários fios e vegetação em cima, a fonte menciona que alguns produtores desconectam os fios de baixo na temporada de mais capim em vez de comprar mais aparelho.',
  'Los joules son una estimación: nadie publica la fuga de un aislador ni de un metro de pasto mojado. Lo que está publicado es cuánto voltaje tiene que haber en la punta —{animal}: {volts} V— y eso se mide, no se calcula.':
    'Os joules são uma estimativa: ninguém publica a fuga de um isolador nem de um metro de capim molhado. O que está publicado é quanta tensão tem que haver na ponta —{animal}: {volts} V— e isso se mede, não se calcula.',
  'Vacunos': 'Bovinos',
  'Ovinos y caprinos de pelo': 'Ovinos e caprinos de pelo',
  'Equinos, porcinos y caprinos de carne': 'Equinos, suínos e caprinos de corte',
  'Acero alta resistencia, calibre 8': 'Aço de alta resistência, calibre 8',
  'El de menor resistencia de la tabla. Se usa en tiradas largas o como conductor de bajada.':
    'O de menor resistência da tabela. Usa-se em trechos longos ou como condutor de descida.',
  'Acero alta resistencia, calibre 10': 'Aço de alta resistência, calibre 10',
  'Acero alta resistencia, calibre 12,5': 'Aço de alta resistência, calibre 12,5',
  'El que la fuente recomienda para alambrado permanente y semipermanente, con galvanizado tipo III. Es la referencia contra la que se comparan los demás.':
    'O que a fonte recomenda para cerca permanente e semipermanente, com galvanização tipo III. É a referência contra a qual se comparam os demais.',
  'Acero alta resistencia, calibre 14': 'Aço de alta resistência, calibre 14',
  'Más fino que lo recomendado: en tiradas largas puede obligar a un equipo más grande.':
    'Mais fino que o recomendado: em trechos longos pode obrigar a um aparelho maior.',
  'Acero alta resistencia, calibre 16': 'Aço de alta resistência, calibre 16',
  '2,4 veces más resistente que el de 12,5. La fuente lo nombra justamente para mostrar lo que se paga por ahorrar en el alambre.':
    '2,4 vezes mais resistente que o de 12,5. A fonte o cita justamente para mostrar o que se paga por economizar no arame.',
  'Polihilo de 6 conductores': 'Fio eletroplástico de 6 condutores',
  'Alambrado temporario. Sirve para dividir una parcela, no para una tirada larga.':
    'Cerca temporária. Serve para dividir uma parcela, não para um trecho longo.',
  'Polihilo de 3 conductores': 'Fio eletroplástico de 3 condutores',
  'El más resistivo de todos: casi 300 veces el de 12,5. Para tramos cortos y nada más.':
    'O mais resistivo de todos: quase 300 vezes o de 12,5. Para trechos curtos e nada mais.',
  'Alambre limpio, sin pasto tocando': 'Arame limpo, sem capim encostando',
  'Algo de pasto en la base': 'Algum capim na base',
  'Pasto y ramas sobre el alambre': 'Capim e galhos sobre o arame',

  // ─── Las practicas de carbono ──────────────────────────────────────────────
  'Pastoreo regenerativo (AMP)': 'Pastoreio regenerativo (AMP)',
  'Johnson et al. (2022), PeerJ — ranchos AMP del sudeste de EE. UU., 17,6 años de adopción':
    'Johnson et al. (2022), PeerJ — ranchos AMP do sudeste dos EUA, 17,6 anos de adoção',
  'Cobertura permanente del suelo': 'Cobertura permanente do solo',
  'Poeplau & Don (2015), metaanálisis de 33 estudios, 0,32 ± 0,08 tC/ha/año a 22 cm':
    'Poeplau & Don (2015), metanálise de 33 estudos, 0,32 ± 0,08 tC/ha/ano a 22 cm',
  'Agroforestería / silvopastoril': 'Agrofloresta / silvipastoril',
  'Revisión de 27 estudios de suelo, 1,4 tC/ha/año; el rango publicado va de 0,23 a 4,38':
    'Revisão de 27 estudos de solo, 1,4 tC/ha/ano; a faixa publicada vai de 0,23 a 4,38',
  'Compost / enmiendas orgánicas': 'Composto / adubos orgânicos',
  'Silver et al. (2018), pastizales de California: 2,1 ± 1,0 tC/ha por aplicación':
    'Silver et al. (2018), campos da Califórnia: 2,1 ± 1,0 tC/ha por aplicação',
  'Siembra directa / sin laboreo': 'Plantio direto / sem preparo do solo',
  'Luo, Wang & Sun (2010), 69 experimentos pareados con muestreo a más de 40 cm: redistribuye el carbono en el perfil, no lo agrega':
    'Luo, Wang & Sun (2010), 69 experimentos pareados com amostragem a mais de 40 cm: redistribui o carbono no perfil, não o acrescenta',

  // ─── El contexto actual, rasgo por rasgo ───────────────────────────────────
  '1 tramo mapeado': '1 trecho mapeado',
  '{n} tramos mapeados': '{n} trechos mapeados',
  '1 parcela mapeada': '1 parcela mapeada',
  '{n} parcelas mapeadas': '{n} parcelas mapeadas',
  '{n} en el radio': '{n} no raio',
  'cruza el predio o pasa al lado': 'cruza a propriedade ou passa ao lado',
  'dentro del predio o lindando': 'dentro da propriedade ou na divisa',
  'a {km} km al {rumbo}': 'a {km} km a {rumbo}',
  'áridos': 'agregados',
  'carbón': 'carvão',
  'arcilla': 'argila',
  'oro': 'ouro',
  'arena': 'areia',
  'hierro': 'ferro',
  'ripio': 'cascalho',
  'turba': 'turfa',
  'caliza': 'calcário',
  'petróleo': 'petróleo',
  'piedra': 'pedra',
  'sal': 'sal',
  'cobre': 'cobre',
  'litio': 'lítio',
  'plata': 'prata',
  'mármol': 'mármore',
  'granito': 'granito',
  'piedra de corte': 'pedra de cantaria',
  'solar': 'solar',
  'hidroeléctrica': 'hidrelétrica',
  'eólica': 'eólica',
  'a gas': 'a gás',
  'a biomasa': 'a biomassa',
  'a carbón': 'a carvão',
  'a fuel oil': 'a óleo combustível',
  'de baterías': 'de baterias',
  'por quema de residuos': 'por queima de resíduos',
  'a biogás': 'a biogás',
  'a gasoil': 'a diesel',
  'geotérmica': 'geotérmica',
  'nuclear': 'nuclear',
  'Estación transformadora de alta tensión': 'Subestação de alta tensão',
  'Subestación de tracción ferroviaria': 'Subestação de tração ferroviária',
  'Estación convertidora (corriente continua)': 'Estação conversora (corrente contínua)',
  'gas': 'gás',
  'gas natural': 'gás natural',
  'hidrocarburos': 'hidrocarbonetos',
  'líquidos de gas natural': 'líquidos de gás natural',
  'GLP': 'GLP',
  'GNL': 'GNL',
  'combustible': 'combustível',
  'agua': 'água',
  'agua caliente': 'água quente',
  'agua de lluvia': 'água de chuva',
  'cloacal': 'esgoto',
  'efluentes': 'efluentes',
  'desagüe': 'drenagem',
  'calor': 'calor',
  'vapor': 'vapor',
  'salmuera': 'salmoura',
  'pulpa mineral (mineroducto)': 'polpa mineral (mineroduto)',
  'productos químicos': 'produtos químicos',
  'amoníaco': 'amônia',
  'hidrógeno': 'hidrogênio',
  'etileno': 'etileno',
  'propileno': 'propileno',
  'arroz': 'arroz',
  'cereal': 'cereal',
  'trigo': 'trigo',
  'cebada': 'cevada',
  'avena': 'aveia',
  'centeno': 'centeio',
  'maíz': 'milho',
  'soja': 'soja',
  'girasol': 'girassol',
  'colza': 'canola',
  'algodón': 'algodão',
  'caña de azúcar': 'cana-de-açúcar',
  'remolacha azucarera': 'beterraba açucareira',
  'remolacha': 'beterraba',
  'papa': 'batata',
  'mandioca': 'mandioca',
  'sorgo': 'sorgo',
  'pastura': 'pastagem',
  'forraje': 'forragem',
  'alfalfa': 'alfafa',
  'hortalizas': 'hortaliças',
  'huerta': 'horta',
  'espárrago': 'aspargo',
  'frutilla': 'morango',
  'arándanos': 'mirtilo',
  'uva': 'uva',
  'olivo': 'oliveira',
  'café': 'café',
  'té': 'chá',
  'cacao': 'cacau',
  'tabaco': 'tabaco',
  'lúpulo': 'lúpulo',
  'lavanda': 'lavanda',
  'flores': 'flores',
  'banana': 'banana',
  'coco': 'coco',
  'dátil': 'tâmara',
  'palma': 'palma',
  'palma aceitera': 'dendê',
  'caucho': 'borracha',
  'agave': 'agave',
  'propano': 'propano',
  'purines': 'dejetos líquidos',
  'estiércol': 'esterco',
  'líquido cloacal': 'esgoto',
  'ensilaje': 'silagem',
  'grano': 'grão',
  'cosecha': 'colheita',
  'alimento balanceado': 'ração',
  'vino': 'vinho',
  'cerveza': 'cerveja',
  'agua potable': 'água potável',
  'Cantera a cielo abierto': 'Pedreira a céu aberto',
  'Relleno sanitario o basural': 'Aterro sanitário ou lixão',
  'Invernaderos': 'Estufas',
  'Cría de animales a corral': 'Criação de animais em confinamento',
  'Vivero': 'Viveiro',
  'Viñedo': 'Vinhedo',
  'Plantación frutal': 'Pomar',
  'Campo de cultivo': 'Área de cultivo',
  'Mina': 'Mina',
  'Aserradero': 'Serraria',
  'Frigorífico o matadero': 'Frigorífico ou matadouro',
  'Molino': 'Moinho',
  'Planta agroindustrial': 'Planta agroindustrial',
  'Depósito de chatarra': 'Depósito de sucata',
  'Ladrillería': 'Olaria',
  'Pozo de mina': 'Poço de mina',
  'Socavón de mina': 'Galeria de mina',
  'Dique de colas (residuo minero)': 'Barragem de rejeitos (resíduo de mineração)',
  'Pozo de petróleo o gas': 'Poço de petróleo ou gás',
  'Antorcha de quema de gas': 'Flare de queima de gás',
  'Gasómetro': 'Gasômetro',
  'Planta de tratamiento de efluentes': 'Estação de tratamento de efluentes',
  'Planta industrial': 'Planta industrial',
  'Chimenea industrial': 'Chaminé industrial',
  'Silo': 'Silo',
  'Silo bunker (forraje)': 'Silo trincheira (forragem)',
  'Tanque de almacenamiento': 'Tanque de armazenamento',
  'Ducto': 'Duto',
  'Central eléctrica': 'Usina elétrica',
  'Línea de alta tensión': 'Linha de alta tensão',

  // ─── Las categorias de conservacion ────────────────────────────────────────
  'En peligro crítico': 'Criticamente em perigo',
  'En peligro': 'Em perigo',
  'Vulnerable': 'Vulnerável',
  'Casi amenazada': 'Quase ameaçada',
  'Preocupación menor': 'Pouco preocupante',
  'Datos insuficientes': 'Dados insuficientes',
  'Animalia': 'Animalia',
  'Fungi': 'Fungi',
  'Plantae': 'Plantae',
  'GBIF (biodiversidad) · OpenStreetMap/Nominatim + Overpass (ubicación, entorno y contexto actual) — datos abiertos, orientativos':
    'GBIF (biodiversidade) · OpenStreetMap/Nominatim + Overpass (localização, entorno e contexto atual) — dados abertos, orientativos',

  // ─── Las fechas clave del sol ──────────────────────────────────────────────
  '21 dic (verano)': '21 dez (verão)',
  '21 mar (otoño)': '21 mar (outono)',
  '21 jun (invierno)': '21 jun (inverno)',
  '23 sep (primavera)': '23 set (primavera)',
  '21 dic (invierno)': '21 dez (inverno)',
  '21 mar (primavera)': '21 mar (primavera)',
  '21 jun (verano)': '21 jun (verão)',
  '23 sep (otoño)': '23 set (outono)',
  '21 dic': '21 dez',
  '21 mar': '21 mar',
  '21 jun': '21 jun',
  '23 sep': '23 set',
  'Árbol joven': 'Árvore jovem',
  'Árbol adulto': 'Árvore adulta',
  'Algarrobo maduro': 'Algarobeira adulta',
  'Vivienda': 'Moradia',
  'Muro / tapia': 'Muro / mureta',

  // ─── Las clases de aptitud ─────────────────────────────────────────────────
  'A — Huerta intensiva': 'A — Horta intensiva',
  'B — Frutales': 'B — Frutíferas',
  'C — Pasturas / silvopastoril': 'C — Pastagens / silvipastoril',
  'D — Forestal / conservación': 'D — Florestal / conservação',
  'E — Reserva / sin uso': 'E — Reserva / sem uso',
  'Zonas planas en la ladera asoleada y con acceso al agua. Aptas para horticultura intensiva, jardines productivos y cultivos de ciclo corto.':
    'Zonas planas na encosta ensolarada e com acesso à água. Aptas para horticultura intensiva, jardins produtivos e cultivos de ciclo curto.',
  'Laderas suaves que miran al sol del mediodía. Buenas condiciones de temperatura y drenaje para árboles frutales y viña.':
    'Encostas suaves voltadas para o sol do meio-dia. Boas condições de temperatura e drenagem para árvores frutíferas e videira.',
  'Áreas moderadamente planas a inclinadas. Adecuadas para pasturas naturales o implantadas, silvopastoril y cultivos extensivos.':
    'Áreas moderadamente planas a inclinadas. Adequadas para pastagens naturais ou plantadas, silvipastoril e cultivos extensivos.',
  'Pendientes pronunciadas y laderas con menos insolación. Conservación de monte nativo, forestación productiva o cortafuegos.':
    'Declives acentuados e encostas com menos insolação. Conservação de mata nativa, florestamento produtivo ou aceiros.',
  'Zonas con limitaciones severas: pendiente muy alta, fondos de valle inundables o posición expuesta. Reserva ecológica o sin uso.':
    'Zonas com limitações severas: declividade muito alta, fundos de vale inundáveis ou posição exposta. Reserva ecológica ou sem uso.',

  // ─── Los ocho factores de la Escala ────────────────────────────────────────
  '1 · Clima': '1 · Clima',
  'Lluvias, vientos, heladas, Köppen, asoleamiento.': 'Chuvas, ventos, geadas, Köppen, insolação.',
  '2 · Geografía': '2 · Geografia',
  'Relieve, pendientes, orientación, curvas de nivel.':
    'Relevo, declividades, orientação, curvas de nível.',
  'Keyline, represas, swales, cosecha y distribución.':
    'Keyline, barragens, swales, captação e distribuição.',
  '4 · Accesos': '4 · Acessos',
  'Caminos principales por lomas y divisorias.':
    'Caminhos principais por coxilhas e divisores de águas.',
  '5 · Sistemas': '5 · Sistemas',
  'Vegetación, cultivos, animales, zonas de uso.': 'Vegetação, cultivos, animais, zonas de uso.',
  '6 · Estructuras': '6 · Estruturas',
  'Casa, galpones, infraestructura productiva.': 'Casa, galpões, infraestrutura produtiva.',
  '7 · Subdivisiones': '7 · Subdivisões',
  'Potreros, cercos, parcelas de manejo.': 'Piquetes, cercas, parcelas de manejo.',
  '8 · Suelo': '8 · Solo',
  'Fertilidad, materia orgánica, manejo regenerativo.':
    'Fertilidade, matéria orgânica, manejo regenerativo.',

  // ─── El motor del vaso ─────────────────────────────────────────────────────
  'El muro no cierra el vaso: {seco} de las {celdas} celdas inundadas ({pct} %) caen del lado seco, o sea que el agua le da la vuelta al muro antes de llegar a los {cota} m. El volumen y la cota de derrame de este cálculo no describen un embalse sino hasta dónde se inunda el valle: para embalsar hay que alargar el muro o bajar el pelo de agua.':
    'O barramento não fecha o vaso: {seco} das {celdas} células inundadas ({pct} %) caem do lado seco, ou seja, a água contorna o barramento antes de chegar aos {cota} m. O volume e a cota de vertimento deste cálculo não descrevem um reservatório e sim até onde o vale se inunda: para represar é preciso alongar o barramento ou baixar o nível de água.',
  'El vaso llega al límite del modelo de elevación a los {cota} m. El volumen informado es un mínimo, no una estimación: hay que ampliar la ventana de relieve.':
    'O vaso chega ao limite do modelo de elevação aos {cota} m. O volume informado é um mínimo, não uma estimativa: é preciso ampliar a janela de relevo.',
  'El vaso entra en {celdas} celdas de {paso} m. Con tan pocas celdas la forma del vaso es la de la grilla y no la del terreno.':
    'O vaso cabe em {celdas} células de {paso} m. Com tão poucas células a forma do vaso é a da grade e não a do terreno.',
  'El agua se derrama por la punta del muro, no por una silla de montar del vaso. Eso no se arregla con un vertedero: hay que alargar el muro.':
    'A água verte pela ponta do barramento, não por uma sela do vaso. Isso não se resolve com um vertedouro: é preciso alongar o barramento.',
  'No se puede decidir si el agua se iría por la punta del muro: el eje ocupa {eje} celda(s) de {paso} m y la prueba necesita al menos {minimo} para distinguir una punta del medio del muro. Con un paso efectivo de {paso_fuente} m, un cierre de este largo no está representado en el relieve. No es un defecto del muro y no se arregla alargándolo: la verificación necesita relieve de paso fino sobre el cierre o un relevamiento.':
    'Não dá para decidir se a água sairia pela ponta do barramento: o eixo ocupa {eje} célula(s) de {paso} m e a prova precisa de pelo menos {minimo} para distinguir uma ponta do meio do barramento. Com um passo efetivo de {paso_fuente} m, um fechamento deste comprimento não está representado no relevo. Não é um defeito do barramento e não se resolve alongando-o: a verificação precisa de relevo de passo fino sobre o fechamento ou de um levantamento.',
  'El eje del muro ocupa {eje} celda(s) de {paso} m: más corto que el paso de la grilla, el cierre no está representado en el relieve.':
    'O eixo do barramento ocupa {eje} célula(s) de {paso} m: mais curto que o passo da grade, o fechamento não está representado no relevo.',
  'Los dos lados del muro tienen casi la misma cota: el relieve no alcanza para saber de qué lado queda el agua. Conviene dibujar el espejo para que el cálculo lo deduzca del polígono.':
    'Os dois lados do barramento têm quase a mesma cota: o relevo não basta para saber de que lado fica a água. Convém desenhar o espelho para que o cálculo o deduza do polígono.',
  'El terreno baja de los dos lados del eje elegido: ahí no hay vaso que cerrar, el muro está sobre un lomo y no sobre un cierre de valle.':
    'O terreno desce dos dois lados do eixo escolhido: ali não há vaso para fechar, o barramento está sobre uma crista e não sobre um fechamento de vale.',
  'El polígono no embalsa nada a este nivel; el vaso real sí.':
    'O polígono não represa nada neste nível; o vaso real sim.',
  'El agua llega más allá de lo que dibujaste: el vaso real son {vaso} ha contra las {poligono} del polígono. Es terreno que el muro inunda igual.':
    'A água chega além do que você desenhou: o vaso real são {vaso} ha contra os {poligono} do polígono. É terreno que o barramento inunda do mesmo jeito.',
  'Parte de lo que dibujaste no se inunda: el vaso real son {vaso} ha contra las {poligono} del polígono. El agua no llega hasta ahí.':
    'Parte do que você desenhou não se inunda: o vaso real são {vaso} ha contra os {poligono} do polígono. A água não chega até ali.',
  'Los dos cálculos coinciden: el polígono que dibujaste sigue bastante bien el borde del agua.':
    'Os dois cálculos coincidem: o polígono que você desenhou segue bastante bem a borda da água.',

  // ─── El vertedero, lado por lado ───────────────────────────────────────────
  'No se pudo medir la pendiente del canal de salida sobre el relieve.':
    'Não foi possível medir a declividade do canal de saída sobre o relevo.',
  'Sin pendiente medida no hay cuadro que consultar.':
    'Sem declividade medida não há quadro para consultar.',
  '{pct} % es más plano que la fila más plana del cuadro 10 de AH-590 ({minimo} %): a esa pendiente el canal no evacúa.':
    '{pct} % é mais plano que a linha mais plana do quadro 10 do AH-590 ({minimo} %): com essa declividade o canal não evacua.',
  'El terreno cae {pct} % de este lado, casi nada. No es el mejor candidato por ser el más plano: es uno que no drena. El manual pide {entrada} % hacia el vaso sólo para que el canal de entrada se vacíe, y su cuadro de vertederos naturales no tiene fila por debajo de {minimo} %. Acá el vertedero hay que excavarlo con pendiente de proyecto.':
    'O terreno cai {pct} % deste lado, quase nada. Não é o melhor candidato por ser o mais plano: é um que não drena. O manual pede {entrada} % para o vaso só para que o canal de entrada se esvazie, e o seu quadro de vertedouros naturais não tem linha abaixo de {minimo} %. Aqui o vertedouro tem que ser escavado com declividade de projeto.',
  'El terreno cae {pct} % de este lado, dentro de las filas del cuadro 10 de AH-590 ({minimo} a {maximo} %): puede funcionar como vertedero natural, y ahí el manual se ahorra la obra entera del canal —«excavation of the inlet channel or the exit channel, or both, can be omitted where the natural slopes meet the minimum slope requirements»—. La consigna es tocarlo lo menos posible.':
    'O terreno cai {pct} % deste lado, dentro das linhas do quadro 10 do AH-590 ({minimo} a {maximo} %): pode funcionar como vertedouro natural, e aí o manual poupa a obra inteira do canal —«excavation of the inlet channel or the exit channel, or both, can be omitted where the natural slopes meet the minimum slope requirements»—. A regra é mexer nele o mínimo possível.',
  'Con {pct} % el canal queda en la banda empinada del cuadro 8 (5 a 10 %), donde la velocidad admisible baja un escalón para toda cobertura y todo suelo.':
    'Com {pct} % o canal fica na faixa íngreme do quadro 8 (5 a 10 %), onde a velocidade admissível desce um degrau para toda cobertura e todo solo.',
  'El terreno cae {pct} % de este lado: pasa las filas del cuadro 10, así que el vertedero deja de poder ser natural y hay que excavarlo. Sigue estando en tabla, pero en la banda empinada: la cobertura se elige por la velocidad admisible más baja, y el pie del canal pide protección.':
    'O terreno cai {pct} % deste lado: passa das linhas do quadro 10, então o vertedouro deixa de poder ser natural e é preciso escavá-lo. Continua na tabela, mas na faixa íngreme: a cobertura é escolhida pela velocidade admissível mais baixa, e o pé do canal pede proteção.',
  '{pct} % pasa el {maximo} % que cubre el cuadro 8 de AH-590: ahí no hay velocidad admisible publicada para ninguna cobertura.':
    '{pct} % passa dos {maximo} % que o quadro 8 do AH-590 cobre: ali não há velocidade admissível publicada para nenhuma cobertura.',
  'El terreno cae {pct} % de este lado, más empinado que la última banda del cuadro 8 ({maximo} %). El manual deja de dar velocidad admisible: un vertedero de tierra con pasto acá se encárcava, y lo que corresponde es revestirlo o buscar el otro estribo. acequia no interpola más allá de la tabla.':
    'O terreno cai {pct} % deste lado, mais íngreme que a última faixa do quadro 8 ({maximo} %). O manual deixa de dar velocidade admissível: um vertedouro de terra com capim aqui abre voçoroca, e o que corresponde é revesti-lo ou buscar a outra ombreira. acequia não interpola além da tabela.',
  'Aguas abajo del muro el relieve no dibuja un cauce sobre esta grilla: el recorrido de vuelta no se puede medir y los dos estribos quedan comparados sólo por su pendiente.':
    'A jusante do barramento o relevo não desenha um curso de água sobre esta grade: o percurso de volta não pode ser medido e as duas ombreiras ficam comparadas só pela sua declividade.',
  'Desde esta punta del muro no hay celda con dato del lado de aguas abajo: la grilla se corta ahí.':
    'Desta ponta do barramento não há célula com dado do lado de jusante: a grade se corta ali.',
  'La pendiente media del recorrido es {media} %, pero tiene un tramo de {tramo} %: la media está en tabla y ese tramo no. Es donde se encárcava.':
    'A declividade média do percurso é {media} %, mas tem um trecho de {tramo} %: a média está na tabela e esse trecho não. É onde abre voçoroca.',
  'El agua que saliera por acá se vuelve al embalse en vez de irse: no es una salida.':
    'A água que saísse por aqui volta para o reservatório em vez de ir embora: não é uma saída.',
  'El recorrido del vertido pasa pegado al muro. AH-590 lo prohíbe —«the direction of slope of the exit channel must be such that discharge does not flow against any part of the dam»— porque es así como se rompe el talud de aguas abajo. Se arregla con un dique de encauce, no eligiendo este lado.':
    'O percurso do vertimento passa colado ao barramento. O AH-590 proíbe isso —«the direction of slope of the exit channel must be such that discharge does not flow against any part of the dam»— porque é assim que se rompe o talude de jusante. Resolve-se com um dique de encaminhamento, não escolhendo este lado.',
  'El terreno ya tiene por dónde derramar: la silla de montar que le pone el techo al vaso. Ese es el vertedero natural que AH-590 prefiere a cualquier canal excavado —«a natural spillway does not require excavation to provide enough capacity to conduct the pond outflow to a safe point of release»—, así que antes de elegir un estribo conviene ir a mirar ese punto.':
    'O terreno já tem por onde verter: a sela que põe o teto no vaso. Esse é o vertedouro natural que o AH-590 prefere a qualquer canal escavado —«a natural spillway does not require excavation to provide enough capacity to conduct the pond outflow to a safe point of release»—, então antes de escolher uma ombreira convém ir olhar esse ponto.',
  'Ojo que hoy el vaso derrama por una punta del muro, no por una silla: eso no es un vertedero, es el agua yéndose por el estribo. Se arregla alargando el muro.':
    'Atenção: hoje o vaso verte por uma ponta do barramento, não por uma sela: isso não é um vertedouro, é a água indo embora pela ombreira. Resolve-se alongando o barramento.',
  'El cierre entra en {celdas} celda(s) de {paso} m, así que no se puede saber si el agua se iría por una silla del vaso o por la punta del muro: a este paso de relieve las dos cosas caen en la misma celda. La elección del estribo que sigue vale para el recorrido del vertido; la cota de derrame hay que verificarla con relieve fino o en el campo.':
    'O fechamento cabe em {celdas} célula(s) de {paso} m, então não dá para saber se a água sairia por uma sela do vaso ou pela ponta do barramento: com este passo de relevo as duas coisas caem na mesma célula. A escolha da ombreira que segue vale para o percurso do vertimento; a cota de vertimento tem que ser verificada com relevo fino ou em campo.',
  'Ninguna de las dos puntas devuelve el agua a un lugar seguro: las dos la llevan contra el muro o de vuelta al embalse. La fuente tiene una salida para eso y es una obra, no una elección: un dique de encauce que lleve el vertido a un punto de descarga seguro aguas abajo.':
    'Nenhuma das duas pontas devolve a água a um lugar seguro: as duas a levam contra o barramento ou de volta ao reservatório. A fonte tem uma saída para isso e é uma obra, não uma escolha: um dique de encaminhamento que leve o vertimento a um ponto de descarga seguro a jusante.',
  'Las dos puntas dan parecido: {pendiente} % y {largo} m de vuelta al cauce de un lado, {otra_pendiente} % y {otro_largo} m del otro. En esa franja la grilla no alcanza para distinguirlas, así que la decisión es tuya: elegí por lo que viste en el campo.':
    'As duas pontas dão parecido: {pendiente} % e {largo} m de volta ao curso de água de um lado, {otra_pendiente} % e {otro_largo} m do outro. Nessa faixa a grade não basta para distingui-las, então a decisão é sua: escolha pelo que você viu em campo.',
  'Conviene la punta A del muro.': 'Convém a ponta A do barramento.',
  'Conviene la punta B del muro.': 'Convém a ponta B do barramento.',
  'El vertido vuelve al cauce en {largo} m, bajando {desnivel} m.':
    'O vertimento volta ao curso de água em {largo} m, descendo {desnivel} m.',
  'Pero el agua no llega al cauce: se queda en una hoya a los {largo} m. Eso es un encharcamiento al pie de la represa, y la fuente pide descargar «at a point well downstream».':
    'Mas a água não chega ao curso de água: fica em uma depressão aos {largo} m. Isso é um encharcamento ao pé da barragem, e a fonte pede descarregar «at a point well downstream».',
  'El recorrido llega al límite de la grilla a los {largo} m sin encontrar el cauce: más allá el modelo no sabe, así que ese número es un mínimo.':
    'O percurso chega ao limite da grade aos {largo} m sem encontrar o curso de água: além dali o modelo não sabe, então esse número é um mínimo.',
  'La otra punta queda descartada.': 'A outra ponta fica descartada.',
  'Y ojo con la otra punta, porque es la más tendida de las dos —{otra} % contra {esta} %— y aun así no es la que conviene: el criterio de «menor pendiente» tiene piso.':
    'E atenção à outra ponta, porque é a mais suave das duas —{otra} % contra {esta} %— e mesmo assim não é a que convém: o critério de «menor declividade» tem piso.',
  'La otra punta queda peor.': 'A outra ponta fica pior.',
  'La otra punta cae {pendiente} % y vuelve al cauce en {largo} m.':
    'A outra ponta cai {pendiente} % e volta ao curso de água em {largo} m.',

  // ─── El cierre, lado por lado ──────────────────────────────────────────────
  'La grilla tiene {celdas} celdas y comparar los {lados} lados pide recorrerla una vez por lado. Se omite la comparación para no colgar la pantalla; el lado se elige a mano.':
    'A grade tem {celdas} células e comparar os {lados} lados pede percorrê-la uma vez por lado. A comparação é omitida para não travar a tela; o lado se escolhe à mão.',
  'Cerrando por este lado no se forma vaso: el terreno baja de los dos lados del eje o la arista cae fuera de la grilla.':
    'Fechando por este lado não se forma vaso: o terreno desce dos dois lados do eixo ou a aresta cai fora da grade.',
  'El vaso de este lado son {celdas} celdas, menos de {minimo}: a esa escala la forma que se mide es la de la grilla y no la del terreno.':
    'O vaso deste lado são {celdas} células, menos de {minimo}: nessa escala a forma que se mede é a da grade e não a do terreno.',
  'Cerrando por acá el muro no embalsa nada: el terreno derrama a una cota que no llega al punto más bajo del eje, así que el agua que hay la sostiene la hoya y se va por otro lado. El muro sobra.':
    'Fechando por aqui o barramento não represa nada: o terreno verte a uma cota que não chega ao ponto mais baixo do eixo, então a água que há é sustentada pela depressão e sai por outro lado. O barramento sobra.',
  'La comparación no incluye la carga sobre el vertedero —todavía no se eligió el lado— así que los muros salen con el mínimo de altura y la tierra de todos está subestimada por igual. La relación entre lados se sostiene; los m³ de cada uno, no.':
    'A comparação não inclui a carga sobre o vertedouro —ainda não se escolheu o lado— então os barramentos saem com o mínimo de altura e a terra de todos está subestimada por igual. A relação entre lados se sustenta; os m³ de cada um, não.',
  'Algún lado llena su vaso hasta el límite de la grilla en vez de hasta una silla de montar: ahí el volumen informado es un mínimo y la comparación lo favorece sin motivo. Conviene ampliar el área analizada.':
    'Algum lado enche o seu vaso até o limite da grade em vez de até uma sela: ali o volume informado é um mínimo e a comparação o favorece sem motivo. Convém ampliar a área analisada.',
  'Ningún lado del polígono forma un vaso que se pueda medir sobre esta grilla.':
    'Nenhum lado do polígono forma um vaso que se possa medir sobre esta grade.',
  'Los dos mejores lados dan casi lo mismo, así que elegí vos: el lado {lado} deja {relacion} m³ de agua por cada m³ de tierra movida, {agua} m³ embalsados con {muro} m de muro.':
    'Os dois melhores lados dão quase o mesmo, então escolha você: o lado {lado} deixa {relacion} m³ de água por cada m³ de terra movida, {agua} m³ represados com {muro} m de barramento.',
  'Conviene cerrar por el lado {lado}: deja {relacion} m³ de agua por cada m³ de tierra movida, {agua} m³ embalsados con {muro} m de muro.':
    'Convém fechar pelo lado {lado}: deixa {relacion} m³ de água por cada m³ de terra movida, {agua} m³ represados com {muro} m de barramento.',
  'Aun así es el mejor de los lados y no un buen cierre: con {relacion} m³ de agua por m³ de tierra se está portando como una presa de ladera, que es la posición de menor eficiencia que describe la fuente. Vale la pena probar otro lugar del predio antes que otro lado de este polígono.':
    'Mesmo assim é o melhor dos lados e não um bom fechamento: com {relacion} m³ de água por m³ de terra se comporta como uma barragem de encosta, que é a posição de menor eficiência que a fonte descreve. Vale a pena tentar outro lugar da propriedade antes que outro lado deste polígono.',
  'El muro mide {veces} veces el largo del espejo: es la relación que la fuente manda mirar, y cuanto más chica, más cuello de botella y menos ladera.':
    'O barramento mede {veces} vezes o comprimento do espelho: é a relação que a fonte manda olhar, e quanto menor, mais gargalo e menos encosta.',
  'El vaso llega a {prof} m de profundidad natural, menos de los {minimo} m que pide la fuente: a esa profundidad el agua se calienta, pierde calidad y la evaporación se lleva una fracción grande de lo embalsado.':
    'O vaso chega a {prof} m de profundidade natural, menos que os {minimo} m que a fonte pede: a essa profundidade a água esquenta, perde qualidade e a evaporação leva uma fração grande do que foi represado.',
  'El vaso llega a {prof} m de profundidad natural, más de los {maximo} m que la fuente toma como límite: un muro así termina en 8 o 9 m y eso ya es proyecto de ingeniero.':
    'O vaso chega a {prof} m de profundidade natural, mais que os {maximo} m que a fonte toma como limite: um barramento assim termina em 8 ou 9 m e isso já é projeto de engenheiro.',
  'Para juntar el material de ese muro habría que bajar el fondo del vaso más de lo razonable: la tierra hay que traerla de un préstamo cercano, y entonces el m³ de agua de ese lado cuesta otra cosa.':
    'Para juntar o material desse barramento seria preciso baixar o fundo do vaso mais do que o razoável: a terra tem que vir de um empréstimo próximo, e então o m³ de água desse lado custa outra coisa.',
  'Ojo con esto: el lado más bajo es el {lado}, que es el que acequia venía sugiriendo, y no es el que conviene. Cerrando por ahí la relación baja a {relacion} m³ de agua por m³ de tierra. La cota más baja no es un criterio publicado; la relación de almacenamiento sí.':
    'Atenção a isto: o lado mais baixo é o {lado}, que é o que acequia vinha sugerindo, e não é o que convém. Fechando por ali a relação cai para {relacion} m³ de água por m³ de terra. A cota mais baixa não é um critério publicado; a relação de armazenamento sim.',
  'Ojo con esto: el lado más bajo es el {lado}, que es el que acequia venía sugiriendo, y no es el que conviene. Cerrando por ahí ese muro no sirve: el motivo está en su fila. La cota más baja no es un criterio publicado; la relación de almacenamiento sí.':
    'Atenção a isto: o lado mais baixo é o {lado}, que é o que acequia vinha sugerindo, e não é o que convém. Fechando por ali esse barramento não serve: o motivo está na sua linha. A cota mais baixa não é um critério publicado; a relação de armazenamento sim.',
  'sirve sin excavar': 'serve sem escavar',
  'hay que excavarlo': 'é preciso escavá-lo',
  'muy empinado': 'muito íngreme',
  'no drena': 'não drena',
  'vuelve al cauce': 'volta ao curso de água',
  'se encharca antes': 'encharca antes',
  'sin dato más allá': 'sem dado além',

  // ─── El credito del relieve ────────────────────────────────────────────────
  'Relieve: Copernicus GLO-30 · © DLR e.V. 2010-2014 y © Airbus DS GmbH 2014-2018 (COPERNICUS · UE · ESA)':
    'Relevo: Copernicus GLO-30 · © DLR e.V. 2010-2014 e © Airbus DS GmbH 2014-2018 (COPERNICUS · UE · ESA)',
  'Relieve: SRTM 30 m · NASA / USGS': 'Relevo: SRTM 30 m · NASA / USGS',
  'Relieve: Terrarium · Mapzen / AWS (SRTM + GMTED)':
    'Relevo: Terrarium · Mapzen / AWS (SRTM + GMTED)',
  'Relieve: DEM propio del usuario': 'Relevo: DEM próprio do usuário',
  'Relieve: USGS 3DEP · U.S. Geological Survey (dominio público)':
    'Relevo: USGS 3DEP · U.S. Geological Survey (domínio público)',
  'Relieve: IGN RGE ALTI · © IGN France (Licence Ouverte / Etalab 2.0)':
    'Relevo: IGN RGE ALTI · © IGN France (Licence Ouverte / Etalab 2.0)',
  'Relieve: MDT PNOA-LiDAR · © IGN España (CC-BY 4.0, scne.es)':
    'Relevo: MDT PNOA-LiDAR · © IGN España (CC-BY 4.0, scne.es)',
  'Relieve: HRDEM · CanElevation / RNCan (Open Government Licence – Canada)':
    'Relevo: HRDEM · CanElevation / RNCan (Open Government Licence – Canada)',
  'Relieve: AHN · PDOK / Rijkswaterstaat (Países Bajos, dominio público)':
    'Relevo: AHN · PDOK / Rijkswaterstaat (Países Baixos, domínio público)',
  'Relieve: swissALTI3D · © swisstopo (Suiza, datos abiertos)':
    'Relevo: swissALTI3D · © swisstopo (Suíça, dados abertos)',
  '~{paso} m/píxel': '~{paso} m/pixel',

  // ─── Las superficies de captacion ──────────────────────────────────────────
  'Techo metálico / tejas': 'Telhado metálico / telhas',
  'Zinc, chapa, teja cerámica': 'Zinco, chapa, telha cerâmica',
  'chapa galvanizada, el material de mayor rendimiento del catálogo; la pérdida es humectación y evaporación del primer milímetro':
    'chapa galvanizada, o material de maior rendimento do catálogo; a perda é molhamento e evaporação do primeiro milímetro',
  'Techo paja / orgánico': 'Telhado de palha / orgânico',
  'Paja, quincho, palma': 'Palha, sapê, palmeira',
  'rango muy ancho y muy dependiente del espesor, la pendiente y la edad del quincho: acá el default es el que menos hay que creerle':
    'faixa muito larga e muito dependente da espessura, da inclinação e da idade da palha: aqui o valor padrão é aquele em que menos se deve acreditar',
  'Pavimento / concreto': 'Pavimento / concreto',
  'Asfalto, hormigón, ladrillo': 'Asfalto, concreto, tijolo',
  'hormigón y asfalto en buen estado; el ladrillo con junta abierta baja al piso del rango':
    'concreto e asfalto em bom estado; o tijolo com junta aberta desce ao piso da faixa',
  'Camino compactado': 'Caminho compactado',
  'Tosca, tierra apisonada': 'Cascalho, terra batida',
  'depende del grado de compactación y de si hay cuneta; un camino recién rastreado escurre la mitad que uno transitado':
    'depende do grau de compactação e de haver valeta; um caminho recém-patrolado escoa a metade de um já transitado',
  'Suelo natural / pastizal': 'Solo natural / campo',
  'Pastura, campo abierto': 'Pastagem, campo aberto',
  'el rango son los cuatro grupos hidrológicos: 0,08 en suelo arenoso y 0,28 en arcilloso':
    'a faixa são os quatro grupos hidrológicos: 0,08 em solo arenoso e 0,28 em argiloso',
  'Suelo con cobertura arbórea': 'Solo com cobertura arbórea',
  'Monte, bosque, jardín denso': 'Mata, bosque, jardim denso',
  'el rango son los cuatro grupos hidrológicos: 0,06 en suelo arenoso y 0,21 en arcilloso':
    'a faixa são os quatro grupos hidrológicos: 0,06 em solo arenoso e 0,21 em argiloso',
  'Suelo cultivado': 'Solo cultivado',
  'Huerta, cultivo anual': 'Horta, cultivo anual',
  'el rango son los cuatro grupos hidrológicos: 0,09 en suelo arenoso y 0,32 en arcilloso':
    'a faixa são os quatro grupos hidrológicos: 0,09 em solo arenoso e 0,32 em argiloso',
  'Personalizado': 'Personalizado',
  'Ingresá el coeficiente manualmente': 'Informe o coeficiente à mão',
  'lo pone el usuario': 'quem define é o usuário',

  // ─── Los consumos de agua ──────────────────────────────────────────────────
  'Bebida, cocina, higiene (~80 L/p/día)': 'Bebida, cozinha, higiene (~80 L/p/dia)',
  'Huerta / jardín': 'Horta / jardim',
  'Riego promedio anual (~2 L/m²/día)': 'Rega média anual (~2 L/m²/dia)',
  'Riego suplementario (~5 mm/día, 5.000 L/ha)': 'Irrigação suplementar (~5 mm/dia, 5.000 L/ha)',
  'Ganadería bovina': 'Pecuária bovina',
  '15–80 L/animal/día': '15–80 L/animal/dia',
  'Ganadería caprina/ovina': 'Criação de caprinos/ovinos',
  '3–11 L/animal/día': '3–11 L/animal/dia',
  'Ganadería porcina': 'Criação de suínos',
  '1–30 L/animal/día': '1–30 L/animal/dia',
  'Aves de corral': 'Aves de criação',
  '0,2–0,5 L/ave/día': '0,2–0,5 L/ave/dia',
  'Equinos': 'Equinos',
  '18–82 L/animal/día': '18–82 L/animal/dia',
  'Ingresá el consumo por unidad manualmente': 'Informe o consumo por unidade à mão',
  'Coeficiente de material, no medido en este predio. Rango de trabajo {piso}–{techo}: {fuente}.':
    'Coeficiente de material, não medido nesta propriedade. Faixa de trabalho {piso}–{techo}: {fuente}.',
  'Sin análisis de suelo todavía: este coeficiente es el de un suelo pesado y puede sobreestimar lo que junta una ladera arenosa hasta tres veces. Corré el análisis de suelo antes de dimensionar el tanque con esto.':
    'Ainda sem análise de solo: este coeficiente é o de um solo pesado e pode superestimar em até três vezes o que uma encosta arenosa junta. Rode a análise de solo antes de dimensionar a cisterna com isto.',

  // ─── Los sectores ──────────────────────────────────────────────────────────
  'Sol de verano': 'Sol de verão',
  'Trayectoria alta del sol, verano': 'Trajetória alta do sol, verão',
  'Sol de invierno': 'Sol de inverno',
  'Trayectoria baja del sol, invierno': 'Trajetória baixa do sol, inverno',
  'Viento predominante': 'Vento predominante',
  'Dirección del viento principal': 'Direção do vento principal',
  'Viento de la estación fría': 'Vento da estação fria',
  'Viento predominante del trimestre más frío': 'Vento predominante do trimestre mais frio',
  'Brisa cálida': 'Brisa quente',
  'Viento cálido / brisa de verano': 'Vento quente / brisa de verão',
  'Riesgo de incendio': 'Risco de incêndio',
  'Zona de mayor riesgo de incendio': 'Zona de maior risco de incêndio',
  'Riesgo de inundación': 'Risco de inundação',
  'Área susceptible a anegamiento': 'Área suscetível a alagamento',
  'Bolsón de helada': 'Bolsão de geada',
  'Acumulación de aire frío / heladas': 'Acúmulo de ar frio / geadas',
  'Deriva / contaminación': 'Deriva / contaminação',
  'Agroquímicos, humo, polvo de vecinos': 'Agrotóxicos, fumaça, poeira de vizinhos',
  'Corredor de fauna': 'Corredor de fauna',
  'Paso de fauna nativa, biodiversidad': 'Passagem de fauna nativa, biodiversidade',
  'Polinizadores': 'Polinizadores',
  'Flujo de abejas y polinizadores': 'Fluxo de abelhas e polinizadores',
  'Privacidad / miradas': 'Privacidade / olhares',
  'Miradas externas a tapar con vegetación': 'Olhares externos a tapar com vegetação',
  'Vista positiva': 'Vista positiva',
  'Paisaje, cerros, vegetación linda': 'Paisagem, morros, vegetação bonita',
  'Vista negativa': 'Vista negativa',
  'Ruta, industria, construcción fea': 'Estrada, indústria, construção feia',
  'Fuente de ruido': 'Fonte de ruído',
  'Ruta, vecinos, actividad industrial': 'Estrada, vizinhos, atividade industrial',
  'Acceso al predio': 'Acesso à propriedade',
  'Entrada, caminos, portal': 'Entrada, caminhos, portal',
  'Sector de uso personalizado': 'Setor de uso personalizado',
  'Viento {rumbo}': 'Vento {rumbo}',
  'Dirección predominante del viento: {rumbo} ({azimut}°), media de los {meses} meses medidos.':
    'Direção predominante do vento: {rumbo} ({azimut}°), média dos {meses} meses medidos.',
  'La rosa está partida (concentración {concentracion}): en el año el viento entra por más de un lado y una sola flecha no lo describe.':
    'A rosa está partida (concentração {concentracion}): no ano o vento entra por mais de um lado e uma só seta não o descreve.',
  'Concentración {concentracion} de 1: el viento entra casi siempre por el mismo lado.':
    'Concentração {concentracion} de 1: o vento entra quase sempre pelo mesmo lado.',
  'Viento de la estación fría ({rumbo})': 'Vento da estação fria ({rumbo})',
  'Trimestre más frío: {meses}.': 'Trimestre mais frio: {meses}.',
  'Esos meses no traen dirección, así que se usó el año entero.':
    'Esses meses não trazem direção, então se usou o ano inteiro.',
  'El viento entra del {rumbo} ({azimut}°), medido.':
    'O vento entra de {rumbo} ({azimut}°), medido.',
  'La rosa de esos meses está partida: una sola cortina perpendicular no alcanza, hacen falta dos con orientaciones distintas.':
    'A rosa desses meses está partida: um só quebra-vento perpendicular não basta, são necessários dois com orientações diferentes.',
  'Una cortina forestal perpendicular a ese rumbo es la que más resguardo da.':
    'Um quebra-vento florestal perpendicular a esse rumo é o que mais abrigo dá.',
  'Sol del solsticio alto': 'Sol do solstício alto',
  'Noche polar': 'Noite polar',
  'En esta latitud el sol no sale ese día: no hay recorrido que dibujar.':
    'Nesta latitude o sol não nasce nesse dia: não há percurso para desenhar.',
  'Sol de verano (trayectoria alta)': 'Sol de verão (trajetória alta)',
  'Sol de invierno (trayectoria baja)': 'Sol de inverno (trajetória baixa)',
  'En el solsticio de verano el sol sale por el {salida} y se pone por el {puesta}, y pasa por el {lado} a máxima elevación.':
    'No solstício de verão o sol nasce a {salida} e se põe a {puesta}, e passa pelo {lado} na elevação máxima.',
  'En el solsticio de verano el sol no se pone: da la vuelta completa al horizonte, y pasa por el {lado} a máxima elevación.':
    'No solstício de verão o sol não se põe: dá a volta completa no horizonte, e passa pelo {lado} na elevação máxima.',
  'En el solsticio de invierno el sol sale por el {salida} y se pone por el {puesta}, con una trayectoria baja hacia el {lado}. Es la que manda para invernaderos, termosifones y sombra de invierno.':
    'No solstício de inverno o sol nasce a {salida} e se põe a {puesta}, com uma trajetória baixa para o {lado}. É a que manda para estufas, aquecedores solares e sombra de inverno.',
  'Riesgo de fuego (ladera {rumbo})': 'Risco de fogo (encosta {rumbo})',
  'Escurrimiento hacia el {rumbo}.': 'Escoamento para {rumbo}.',
  'Ladera expuesta al sol → mayor desecación → riesgo alto.':
    'Encosta exposta ao sol → mais ressecamento → risco alto.',
  'Ladera umbría → menor desecación → riesgo moderado.':
    'Encosta sombreada → menos ressecamento → risco moderado.',
  'Pendiente: {pct} %.': 'Declividade: {pct} %.',

  // ─── Las categorias de zona ────────────────────────────────────────────────
  'Zona de vivienda': 'Zona de moradia',
  'Casa, galpón, construcciones principales': 'Casa, galpão, construções principais',
  'Horticultura intensiva, aromáticas, flores': 'Horticultura intensiva, aromáticas, flores',
  'Frutales, berries, árboles productivos': 'Frutíferas, berries, árvores produtivas',
  'Monte nativo / bosque': 'Mata nativa / bosque',
  'Vegetación nativa, reserva ecológica': 'Vegetação nativa, reserva ecológica',
  'Pasturas / ganadería': 'Pastagens / pecuária',
  'Pastizal, paddocks, manejo rotacional': 'Campo nativo, piquetes, manejo rotacionado',
  'Granos, forraje, siembra directa': 'Grãos, forragem, plantio direto',
  'Infraestructura / caminos': 'Infraestrutura / caminhos',
  'Caminos, alambrados, instalaciones': 'Caminhos, cercas, instalações',
  'Cuerpo de agua': 'Corpo de água',
  'Represas, jagüeles, zanjas, arroyos': 'Barragens, cacimbas, valas, córregos',
  'Compost / vivero': 'Composto / viveiro',
  'Área de compostaje, propagación, semillero': 'Área de compostagem, propagação, sementeira',
  'Zona 0 · Centro': 'Zona 0 · Centro',
  'Casa / núcleo. Máxima frecuencia de uso': 'Casa / núcleo. Máxima frequência de uso',
  'Zona 1 · Intensiva': 'Zona 1 · Intensiva',
  'Huerta diaria, aromáticas, lo más visitado': 'Horta diária, aromáticas, o mais visitado',
  'Zona 2 · Semi-intensiva': 'Zona 2 · Semi-intensiva',
  'Frutales, animales menores, riego': 'Frutíferas, animais menores, irrigação',
  'Zona 3 · Granja': 'Zona 3 · Lavoura',
  'Cultivos, pasturas, producción comercial': 'Cultivos, pastagens, produção comercial',
  'Zona 4 · Semi-silvestre': 'Zona 4 · Semissilvestre',
  'Forraje, leña, manejo extensivo': 'Forragem, lenha, manejo extensivo',
  'Zona 5 · Silvestre': 'Zona 5 · Silvestre',
  'Reserva, observación, sin intervención': 'Reserva, observação, sem intervenção',
  'Bosque de alimento': 'Floresta de alimentos',
  'Food forest: estratos comestibles': 'Food forest: estratos comestíveis',
  'Silvopastoril': 'Silvipastoril',
  'Árboles + pastura + animales integrados': 'Árvores + pastagem + animais integrados',
  'Acuicultura': 'Aquicultura',
  'Estanque productivo, peces, plantas acuát.': 'Tanque produtivo, peixes, plantas aquát.',
  'Apiario': 'Apiário',
  'Colmenas, flora melífera': 'Colmeias, flora melífera',
  'Cortina / barrera': 'Quebra-vento / barreira',
  'Cortina rompevientos, barrera viva': 'Quebra-vento, barreira viva',
  'Recreación': 'Recreação',
  'Descanso, juegos, fogón, camping': 'Descanso, jogos, fogueira, camping',
  'Uso personalizado': 'Uso personalizado',
  'Definí el uso específico': 'Defina o uso específico',

  // ─── Por que un sitio sirve para la vivienda ───────────────────────────────
  'casi plano': 'quase plano',
  'pendiente moderada': 'declividade moderada',
  'orientación norte': 'orientação norte',
  'orientación sur': 'orientação sul',
  'buena orientación solar': 'boa orientação solar',
  'orientación fría': 'orientação fria',
  'en zona de escorrentía': 'em zona de escoamento',
  'posición media-alta': 'posição média-alta',
  'cima expuesta': 'topo exposto',
  'fondo de valle (húmedo)': 'fundo de vale (úmido)',
  'sobre loma bien drenada': 'sobre coxilha bem drenada',
  'Puente': 'Ponte',
  'puente': 'ponte',
  'Alcantarilla / tubo': 'Bueiro / tubo',
  'alcantarilla': 'bueiro',

  // ─── El motor del riego ────────────────────────────────────────────────────
  'La lluvia efectiva cubre la demanda todo el año: riego sólo de apoyo en rachas secas.':
    'A chuva efetiva cobre a demanda o ano todo: irrigação só de apoio em estiagens.',
  'Pico de riego en {mes}: {neto} mm/día netos ({bruto} mm/día brutos con eficiencia {eficiencia} %).':
    'Pico de irrigação em {mes}: {neto} mm/dia líquidos ({bruto} mm/dia brutos com eficiência {eficiencia} %).',
  'El sistema necesita {necesita} h/día en el pico pero hay {hay} h disponibles: subí el caudal, agregá líneas o dividí el sector en turnos.':
    'O sistema precisa de {necesita} h/dia no pico mas há {hay} h disponíveis: suba a vazão, adicione linhas ou divida o setor em turnos.',
  'Sistema de baja eficiencia: el goteo puede ahorrar 30–40 % de agua en clima seco y ventoso.':
    'Sistema de baixa eficiência: o gotejamento pode economizar 30–40 % de água em clima seco e ventoso.',
  'Turno de riego todos los días, con lámina neta de {lamina} mm (agua útil de la zona radicular).':
    'Turno de rega todos os dias, com lâmina líquida de {lamina} mm (água disponível da zona das raízes).',
  'Turno de riego cada {dias} días aproximadamente, con lámina neta de {lamina} mm (agua útil de la zona radicular).':
    'Turno de rega a cada {dias} dias aproximadamente, com lâmina líquida de {lamina} mm (água disponível da zona das raízes).',
  'Huerta / hortalizas': 'Horta / hortaliças',
  'Frutales de pepita/carozo': 'Frutíferas de pomo/caroço',
  'Cítricos': 'Cítricos',
  'Aromáticas / medicinales': 'Aromáticas / medicinais',
  'Pastura / forraje': 'Pastagem / forragem',
  'Césped / jardín': 'Gramado / jardim',
  'Forestal / monte joven': 'Florestal / mata jovem',
  'Goteo': 'Gotejamento',
  'Goteo espaciado (frutal)': 'Gotejamento espaçado (frutífera)',
  'Cinta de goteo (hortaliza)': 'Fita gotejadora (hortaliça)',
  'Goteo subsuperficial': 'Gotejamento subsuperficial',
  'Manguera exudante': 'Mangueira porosa',
  'Microaspersión': 'Microaspersão',
  'Nebulización (invernadero)': 'Nebulização (estufa)',
  'Aspersión': 'Aspersão',
  'Cañón / aspersor grande': 'Canhão / aspersor grande',
  'Pivote central': 'Pivô central',
  'Surco / manto': 'Sulco / inundação',

  // ─── Los conceptos del presupuesto ─────────────────────────────────────────
  'Cañería {diametro} PN {presion}': 'Tubulação {diametro} PN {presion}',
  'Movimiento de suelo (banco excavado)': 'Movimento de terra (escavado no corte)',
  'Alambrado perimetral': 'Cerca perimetral',
  'Conjuntos de esquina': 'Conjuntos de canto',
  'Movimiento': 'Movimento',
  'Instalación de riego': 'Instalação de irrigação',

  // ─── De dónde sale cada precio del presupuesto ─────────────────────────────
  'Alambrado: 7 hilos de alambre liso, con postes cada 12 m, varillas cada 2 m y mano de obra; no incluye esquineros ni tranqueras. INTA Bordenave, marzo de 2026: 14.490 pesos argentinos por metro, US$ 10,30 al dólar de ese día.':
    'Cerca: 7 fios de arame liso, com mourões a cada 12 m, balancins a cada 2 m e mão de obra; não inclui os conjuntos de canto nem as porteiras. INTA Bordenave, março de 2026: 14.490 pesos argentinos por metro, US$ 10,30 pelo câmbio daquele dia.',
  'Riego por goteo enterrado: entre US$ 3.200 y US$ 3.300 por hectárea en cultivos extensivos, según un relevamiento del INTA entre proveedores publicado en abril de 2026. No aclara si incluye la perforación y la bomba.':
    'Irrigação por gotejamento subsuperficial: entre US$ 3.200 e US$ 3.300 por hectare em culturas extensivas, segundo um levantamento do INTA entre fornecedores publicado em abril de 2026. Não esclarece se inclui a perfuração do poço e a bomba.',
  'Riego por pivote de dos o tres posiciones: unos US$ 2.500 por hectárea en cultivos extensivos, según un relevamiento del INTA entre proveedores publicado en abril de 2026. No aclara si incluye la perforación y la bomba.':
    'Irrigação por pivô de duas ou três posições: cerca de US$ 2.500 por hectare em culturas extensivas, segundo um levantamento do INTA entre fornecedores publicado em abril de 2026. Não esclarece se inclui a perfuração do poço e a bomba.',

  // ─── Los simbolos y los elementos a escala ─────────────────────────────────
  'Construcción': 'Construção',
  'Animales': 'Animais',
  'Energía': 'Energia',
  'Acceso': 'Acesso',
  'Casa': 'Casa',
  'Invernadero': 'Estufa',
  'Depósito': 'Depósito',
  'Molino / bomba': 'Moinho / bomba',
  'Huerta': 'Horta',
  'Frutal': 'Frutífera',
  'Colmena': 'Colmeia',
  'Vacas': 'Vacas',
  'Corral': 'Curral',
  'Estanque peces': 'Tanque de peixes',
  'Panel solar': 'Painel solar',
  'Eólico': 'Eólico',
  'Biodigestor': 'Biodigestor',
  'Portón / acceso': 'Portão / acesso',
  'Estacionamiento': 'Estacionamento',
  'Mirador': 'Mirante',
  'Canteros y masas': 'Canteiros e massas',
  'Personas y vehículos': 'Pessoas e veículos',
  'Árbol grande': 'Árvore grande',
  'Árbol': 'Árvore',
  'Conífera': 'Conífera',
  'Palmera': 'Palmeira',
  'Arbusto': 'Arbusto',
  'Herbácea': 'Herbácea',
  'Gramíneas': 'Gramíneas',
  'Pastura': 'Pastagem',
  'Flores': 'Flores',
  'Masa arbustiva': 'Massa arbustiva',
  'Monte / bosque': 'Mata / bosque',
  'Persona': 'Pessoa',
  'Camioneta': 'Caminhonete',
  'Tractor': 'Trator',
  'Bicicleta': 'Bicicleta',
  'Dibujos': 'Desenhos',

  // ─── Por que falta la clase del mapa de climas ─────────────────────────────
  'el mapa respondió con un error': 'o mapa respondeu com um erro',
  'el mapa respondió sin la clase': 'o mapa respondeu sem a classe',
  'el mapa tardó más de 12 s': 'o mapa demorou mais de 12 s',
  'no se pudo consultar el mapa': 'não foi possível consultar o mapa',
  'Punto más alto: *{cota_alto} m* → más bajo: *{cota_bajo} m*':
    'Ponto mais alto: *{cota_alto} m* → mais baixo: *{cota_bajo} m*',

  // ─── Unidades del consumo de agua y categoria por defecto del presupuesto ───
  'personas': 'pessoas',
  'animales': 'animais',
  'unidades': 'unidades',
  'Otros': 'Outros',
};
