/**
 * Las aguadas que el usuario dibuja en el mapa.
 *
 * Esto es un tipo de documento, no un motor: lo que el usuario puso en el
 * plano, con su carpeta de la Escala de permanencia. Lo leen `MapLeaflet`,
 * `mapa/aguadasLayer`, `mapa/PanelCapas`, `ReservaPredioPanel` y
 * `hooks/useCadSnap`.
 *
 * **Lo que había acá y por qué no está más.** Este archivo tenía además un
 * `calcularAguadas()` de la primera versión de la app —líneas de
 * escurrimiento, bajos, sitios sugeridos, keyline y un volumen anual— que
 * alimentaba a `AguadasPanel.tsx`. Ese panel dejó de montarse cuando la
 * pestaña «Represas» pasó a `SitiosRepresaPanel` + `CutFillPanel`, así que
 * el motor quedó sin un solo consumidor, sin tests, y con cuatro supuestos
 * que ninguna pantalla mostraba:
 *
 * - un coeficiente de escorrentía anual de 0,25 fijo para todo el planeta,
 *   sin fuente citada;
 * - «1 m de lluvia» clavado en el volumen de cada sitio sugerido, sin mirar
 *   la precipitación del predio;
 * - «3 m² de espejo por cada m³ embalsado», sin fuente;
 * - un área de aporte que era la envolvente convexa de **todos** los puntos
 *   más altos que el bajo, que no es una cuenca de aporte ni se le parece.
 *
 * Cada una de esas cosas ya existe resuelta y citada en otro lado, y es ahí
 * donde hay que ir a buscarla:
 *
 * | lo que hacía | dónde está hoy |
 * |---|---|
 * | coeficiente anual | `cuenca.ts` → `coefEscorrentiaAnual(grupo, cobertura)`, con tabla por grupo hidrológico × cobertura, rango de validez y el caso medido donde se sabe equivocada (vertisoles de Patancheru) |
 * | escurrimiento de un evento | `cuenca.ts` → `escurrimientoSCS`, método SCS-CN del NEH-630 cap. 10 |
 * | cuenca de aporte real | `cuencaHidro.ts` → `flujoD8` sobre la grilla de elevación |
 * | sitios de represa | `SitiosRepresaPanel` + `lib/vaso.ts` (fórmula prismoidal del EFM cap. 11, con ejemplo resuelto) |
 * | keyline | `keyline.ts` + `keylineGeometria.ts` (Yeomans, Pavlov, NRCS-330) |
 *
 * Borrar el motor muerto es la respuesta honesta a «ese 0,25 no tiene
 * fuente»: no había que buscarle una fuente, había que dejar de tener un
 * segundo cálculo de lo mismo. La skill `motor-de-calculo` pide fuente,
 * unidades, rango de validez y un caso resuelto; un cálculo sin consumidor
 * no puede tener nada de eso, y mientras siga en el árbol alguien lo va a
 * volver a enchufar.
 */

export interface ElementoAguada {
  id: string;
  tipo: 'represa' | 'swale' | 'keyline';
  nombre: string;
  notas: string;
  lat?: number;
  lng?: number;
  elevation?: number;
  vertices?: Array<{ lat: number; lng: number }>;
  capaId?: string;   // carpeta de usuario (Escala de permanencia) donde está archivada
}
