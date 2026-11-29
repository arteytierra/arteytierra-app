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
};
