import 'server-only';

/**
 * El cliente de Claude del sitio.
 *
 * La implementación se mudó a `@arteytierra/ia` el 21/12/2026, cuando apareció
 * el segundo asistente —el del agua, en acequia— y el cliente pasó a tener dos
 * consumidores. Este archivo queda como el borde: es el que declara
 * `server-only`, así que un componente de cliente que intente importar
 * `askClaude` desde acá rompe el build en vez de mandar la clave al navegador.
 *
 * Por eso no se borró y los módulos del chatbot siguen importando de acá.
 */

export { askClaude, DEFAULT_MODEL, type ClaudeMessage, type OpcionesClaude } from '@arteytierra/ia/claude';
