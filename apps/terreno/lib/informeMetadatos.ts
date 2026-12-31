/**
 * Lectura verificada de `metadatos` para el informe compartido.
 *
 * ── Por qué existe ───────────────────────────────────────────────────────────
 * `terreno.proyectos.metadatos` es un `jsonb` sin esquema, y la página del
 * informe lo leía con un cast ciego por sección:
 *
 *     represa: meta['represa'] as RepresaResumen | undefined,
 *
 * TypeScript da esa afirmación por buena y nadie la verifica contra el dato
 * real. Entonces una sección con otra forma —`{"represa": true}`, un objeto al
 * que le falta una clave, un texto donde va un número— no se saltea: **mata la
 * página entera**. El síntoma es un 500 con el cuerpo vacío, porque el primer
 * `formatearNumero(undefined)` tira `TypeError: Cannot read properties of
 * undefined (reading 'toLocaleString')` río abajo, ya adentro del render.
 *
 * Y `/informe/<token>` es la única pantalla de acequia que se le manda a
 * alguien de afuera: el dueño comparte el enlace, el comitente lo abre y ve una
 * pantalla en blanco. El informe tiene veinte capítulos independientes; que uno
 * sin leer se lleve puestos a los otros diecinueve es la clase de falla
 * equivocada.
 *
 * ── Qué hace ─────────────────────────────────────────────────────────────────
 * Declara la forma mínima de cada sección y la verifica antes de entregarla. Si
 * no cumple, la sección vuelve `undefined` y el informe la omite, igual que si
 * el proyecto no la tuviera: el resto de los capítulos se imprimen.
 *
 * **Una sección es entera o no está.** No se entrega a medias ni se completa lo
 * que falta: `mojones` con un vértice de menos es otro polígono y otra
 * superficie, y un año de clima con once meses es otra lluvia anual. Un número
 * plausible y equivocado es peor que un capítulo ausente.
 *
 * ── Hasta dónde llega ────────────────────────────────────────────────────────
 * Verifica los campos obligatorios del primer nivel de cada sección, y entra un
 * nivel más donde el informe imprime adentro: los doce meses del clima, los
 * puntos de elevación, los ítems de cobertura, los rubros del presupuesto, los
 * vértices de cada zona, y los cinco campos que el barrido mostró que voltean
 * el render. Más abajo sólo exige que sea un objeto o una lista.
 *
 * Esa profundidad no se dedujo leyendo los tipos: se vaciaron de a uno los
 * veinticuatro campos declarados sólo como `objeto` o `lista`, contra informes
 * publicados de verdad. Cinco se llevaron puesta la página y están declarados
 * un nivel más; los otros diecinueve salieron con el informe entero y quedan
 * como están. Validar recursivamente veinte árboles de tipos duplicaría el
 * esquema en dos lenguajes y se desincronizaría al primer campo nuevo.
 *
 * Lo que queda más abajo lo ataja `app/informe/[token]/error.tsx`, que necesita
 * el límite de `Suspense` de `page.tsx` para correr: sin él, una excepción de
 * SSR aborta el shell y vuelve el 500. Las dos cosas van juntas.
 *
 * ── Qué se rompe si cambia ───────────────────────────────────────────────────
 * Ser más estricto acá **borra capítulos de informes que hoy andan**, en
 * silencio. Y la interfaz de TypeScript no alcanza para saber qué exigir: tres
 * veces ya declaraba obligatorio un campo que ningún proyecto guardado tiene
 * —las tres capas nuevas del suelo, el contexto del entorno, los dos campos de
 * `ResultadoCaptacion`—, y exigirlos borraba el capítulo de suelo en cinco
 * proyectos, el de entorno en cuatro y el de captación en cuatro. Lo que vale
 * es qué hay guardado en producción, y hay que ir a mirarlo.
 */

/**
 * Las clases de valor que distingue un `jsonb`.
 *
 * `ausente` y `nulo` son dos cosas distintas y por eso se separan: un campo
 * declarado `'numero|nulo'` —`bomba_kw`, que es `null` cuando no hace falta
 * bombeo— tiene que estar. Mientras fueron la misma clase, declararlo así lo
 * volvía opcional sin querer, y un campo que falta llega al render como
 * `undefined`, que es exactamente lo que rompe `formatearNumero`. Lo opcional
 * de verdad se declara en `siEsta`.
 */
type Clase =
  | 'numero' | 'texto' | 'booleano' | 'lista' | 'objeto' | 'nulo' | 'ausente';

/**
 * Qué se le exige a un campo. Un texto nombra una o varias clases aceptables
 * (`'numero|nulo'`, `'texto|objeto'`); `{ cada }` pide una lista de objetos de
 * esa forma, con `largo` si la cantidad es parte del contrato; `{ forma }` pide
 * un objeto de esa forma.
 */
export type Exigencia =
  | string
  | { cada: Forma; largo?: number }
  | { forma: Forma; nulo?: true };

export interface Forma {
  /** Si falta uno de éstos, o viene de otra clase, la sección se descarta. */
  exige: Record<string, Exigencia>;
  /** Si están tienen que cumplir; ausentes no molestan. */
  siEsta?: Record<string, Exigencia>;
}

function claseDe(v: unknown): Clase {
  if (v === undefined) return 'ausente';
  if (v === null) return 'nulo';
  if (Array.isArray(v)) return 'lista';
  // `NaN` e `Infinity` no sobreviven a un `jsonb`, pero sí a un `as`: un número
  // que no es finito se imprime «NaN» y acá vale lo mismo que un texto.
  if (typeof v === 'number') return Number.isFinite(v) ? 'numero' : 'texto';
  if (typeof v === 'string') return 'texto';
  if (typeof v === 'boolean') return 'booleano';
  if (typeof v === 'object') return 'objeto';
  return 'texto';
}

function cumpleExigencia(v: unknown, e: Exigencia): boolean {
  if (typeof e === 'string') return e.split('|').includes(claseDe(v));
  if ('cada' in e) {
    if (!Array.isArray(v)) return false;
    if (e.largo !== undefined && v.length !== e.largo) return false;
    return v.every(x => cumpleForma(x, e.cada));
  }
  if (e.nulo && v === null) return true;
  return cumpleForma(v, e.forma);
}

/** Si el valor es un objeto con todos los campos que la forma pide. */
export function cumpleForma(v: unknown, f: Forma): boolean {
  if (claseDe(v) !== 'objeto') return false;
  const o = v as Record<string, unknown>;
  for (const [campo, e] of Object.entries(f.exige)) {
    if (!cumpleExigencia(o[campo], e)) return false;
  }
  for (const [campo, e] of Object.entries(f.siEsta ?? {})) {
    if (o[campo] !== undefined && !cumpleExigencia(o[campo], e)) return false;
  }
  return true;
}

// ── Las formas de adentro ────────────────────────────────────────────────────

const PUNTO = {
  exige: { lat: 'numero', lng: 'numero', elevation: 'numero' },
} as const satisfies Forma;

const MES = {
  exige: {
    mes: 'texto', precip_mm: 'numero', tmax_c: 'numero', tmin_c: 'numero',
    tmean_c: 'numero', etp_mm: 'numero', balance_mm: 'numero',
    viento_ms: 'numero',
  },
} as const satisfies Forma;

const ITEM_COBERTURA = {
  // `resumirCobertura` lee `it.clase.nombre` de los cinco primeros.
  exige: { clase: { forma: { exige: { nombre: 'texto' } } }, pct: 'numero' },
} as const satisfies Forma;

const RUBRO = {
  exige: {
    categoria: 'texto', concepto: 'texto', unidad: 'texto',
    cantidad: 'numero', precioUnit: 'numero', subtotal: 'numero',
  },
} as const satisfies Forma;

const VERTICE = { exige: { lat: 'numero', lng: 'numero' } } as const satisfies Forma;

/*
 * ── Los cinco que hay que mirar por dentro ───────────────────────────────────
 *
 * Cuáles son no se dedujo leyendo los tipos: se barrieron todos los campos que
 * la forma exigía sólo como `objeto` o `lista`, vaciándolos de a uno contra un
 * informe publicado de verdad. Veinticuatro pruebas; cinco voltearon el render
 * —`extremos.tormenta`, `captacion.resultado`, `suelo.interp`,
 * `suelo.grupo_hidro` y `suelo.roca`— y las otras diecinueve salieron con el
 * informe entero. Son esos cinco los que valen un nivel más, y no los veinte
 * que un esquema completo declararía por simetría.
 *
 * Cada forma lista lo que el informe imprime, no todo lo que la interfaz tiene:
 * una forma declara el mínimo, no el total. Más abajo todavía —`interp.ph`
 * vacío, por ejemplo— no se verifica, y ahí ataja `error.tsx`.
 */

const TORMENTA = {
  exige: {
    metodo: 'texto', p24h_max_registrada: 'numero',
    recurrencias: {
      cada: { exige: { periodo_retorno: 'numero', mm: 'numero' } },
    },
  },
} as const satisfies Forma;

const RESULTADO_CAPTACION = {
  exige: {
    captacion_mensual_m3: 'lista', consumo_mensual_m3: 'lista',
    balance_mensual_m3: 'lista', captacion_anual_m3: 'numero',
    captacion_anual_litros: 'numero', consumo_anual_m3: 'numero',
    balance_anual_m3: 'numero', tanque_recomendado_m3: 'numero',
    cobertura_minima_dias: 'numero', meses_deficit: 'numero',
    consumo_total_litros_dia: 'numero',
    captacion_por_superficie: 'lista', consumo_por_categoria: 'lista',
    balance_trimestral: 'lista',
  },
  // La interfaz los declara obligatorios y **ningún snapshot guardado los
  // trae**: se agregaron después, y el informe ya los lee con un `??` que
  // deduce si el tanque cierra a partir del balance anual. Tercera vez que la
  // interfaz dice obligatorio y el dato dice opcional.
  siEsta: { tanque_cierra: 'booleano', techo_necesario_m2: 'numero|nulo' },
} as const satisfies Forma;

const INTERP_SUELO = {
  exige: {
    ph: 'objeto', carbono: 'objeto', fertilidad: 'objeto',
    recomendaciones: 'lista',
    textura: { forma: { exige: { clase: 'texto', descripcion: 'texto' } } },
  },
} as const satisfies Forma;

const GRUPO_HIDRO = {
  exige: {
    grupo: 'texto', ksat_min: 'numero', capa_limitante: 'texto',
    cn_pastura: 'numero', infiltracion: 'texto', descripcion: 'texto',
  },
} as const satisfies Forma;

const ROCA = {
  exige: {
    unidad: 'texto', formacion: 'texto|nulo', litologias: 'lista',
    familia: 'texto|nulo', descripcion: 'texto|nulo',
    edad: {
      forma: {
        exige: {
          desde_ma: 'numero|nulo', hasta_ma: 'numero|nulo',
          periodo: 'texto|nulo',
        },
      },
    },
    mapa: { forma: { exige: { nombre: 'texto', cita: 'texto' } } },
  },
} as const satisfies Forma;

// ── Las formas de cada sección ───────────────────────────────────────────────

/**
 * Las claves son las de `metadatos`, tal como las escribe el mapa. No siempre
 * coinciden con el nombre del campo en `InformeData`: la red de servicios se
 * guarda en `red_agua` y se imprime como `redAgua`.
 *
 * Van `as const` para que `metadatos.test.ts` las compare contra los tipos al
 * compilar: un campo que cambia de clase y no se cambia acá borra su capítulo.
 */
export const FORMAS = {
  clima: {
    exige: {
      lat: 'numero', lng: 'numero', precip_anual_mm: 'numero',
      etp_anual_mm: 'numero', tmean_anual_c: 'numero',
      viento_dir_ppal: 'texto', fuente: 'texto', weather_spark_url: 'texto',
      // Doce, porque de los doce salen la lluvia anual, el mes más seco y el
      // balance. Once meses darían un año más seco sin decir que falta uno.
      meses: { cada: MES, largo: 12 },
    },
  },

  // `aplicarCalibracionPrecip` ya se defiende sola de una calibración
  // incompleta —devuelve el clima intacto—, así que acá alcanza con que `modo`
  // sea un texto y con que los números, si están, sean números.
  calibracion_precip: {
    exige: { modo: 'texto' },
    siEsta: { anual_mm: 'numero', mensual_mm: 'lista', fuente: 'texto' },
  },

  topo: {
    exige: {
      puntos: { cada: PUNTO }, centroide: { forma: PUNTO },
      grilla: { cada: PUNTO },
      elev_min: 'numero', elev_max: 'numero', elev_media: 'numero',
      desnivel: 'numero', pendiente_pct: 'numero', pendiente_grados: 'numero',
      orientacion: 'texto', resolucion: 'texto', fuente: 'texto',
      escurrimiento: {
        forma: { exige: { desde: { forma: PUNTO }, hacia: { forma: PUNTO } } },
      },
    },
  },

  extremos: {
    exige: {
      fuente: 'texto', periodo: 'texto', anios: 'numero',
      elevacion_m: 'numero|nulo', heladas: 'objeto',
      tormenta: { forma: TORMENTA }, et0_anual_mm: 'numero',
      sequia: {
        forma: {
          exige: {
            racha_max_dias: 'numero', racha_anual_p50: 'numero',
            racha_anual_p90: 'numero',
          },
        },
      },
      precip_anual: {
        forma: {
          exige: {
            media_mm: 'numero', min_mm: 'numero', max_mm: 'numero',
            cv_pct: 'numero',
          },
        },
      },
      calor: {
        forma: { exige: { dias_ge_35: 'numero', dias_ge_40: 'numero' } },
      },
    },
  },

  captacion: {
    exige: {
      superficies: 'lista', consumoCategorias: 'lista',
      resultado: { forma: RESULTADO_CAPTACION, nulo: true },
    },
  },

  suelo: {
    exige: {
      lat: 'numero', lng: 'numero', ph: 'numero', carbono_org: 'numero',
      arcilla: 'numero', arena: 'numero', limo: 'numero',
      densidad_ap: 'numero', nitrogeno: 'numero', clase_textura: 'texto',
      interp: { forma: INTERP_SUELO }, perfil: 'lista',
      agua_util: 'objeto', grupo_hidro: { forma: GRUPO_HIDRO },
      fuente: 'texto',
    },
    // Las tres capas que se agregaron después: turba, suelo expansivo y roca
    // madre. La interfaz las declara `X | null` y obligatorias, pero el dato
    // guardado antes de que existieran **no las trae**, y exigirlas le borraba
    // el capítulo de suelo a cinco de los doce proyectos que hay en
    // producción. Vale para las tres que el informe las lee con un `&&`: un
    // campo ausente se ve igual que un `null`.
    siEsta: {
      organico: 'objeto|nulo', expansivo: 'objeto|nulo',
      roca: { forma: ROCA, nulo: true },
    },
  },

  red_agua: {
    exige: {
      camino: 'texto', material: 'texto', diametro: 'texto',
      // Un texto si se escribió a mano y un `Aviso` si sale de los artefactos.
      caudal: 'texto|objeto',
      longitud_m: 'numero', presion_final_mca: 'numero',
      presion_min_mca: 'numero', velocidad_ms: 'numero',
      pn_recomendado: 'numero', bomba_kw: 'numero|nulo',
    },
    siEsta: { caudal_ls: 'numero' },
  },

  camellon: {
    exige: {
      pendienteTerreno_pct: 'numero', superficie_ha: 'numero|nulo',
      paso_m: 'numero', grado_pct: 'numero|nulo',
      anchoUnidad_m: 'numero|nulo', camellones: 'numero|nulo',
      surco_m: 'numero|nulo', guia: 'objeto|nulo',
      jornadasYunta: 'objeto|nulo', salidaDesague: 'objeto|nulo',
      salidaCauce: 'objeto|nulo', trazable: 'booleano', avisos: 'lista',
      fuentes: 'lista',
      banda: {
        forma: {
          exige: {
            min_pct: 'numero', max_pct: 'numero', vacia: 'booleano',
            // `nota` es un `Aviso` o un texto suelto, según de dónde venga.
            nota: 'texto|objeto',
          },
        },
      },
    },
  },

  represa: {
    exige: {
      capacidad_m3: 'numero', demanda_m3_mes: 'numero', cuenca_ha: 'numero',
      confiabilidad_pct: 'numero', aguanta: 'booleano',
      volumen_min_m3: 'numero', mes_critico: 'numero',
      aporte_anual_m3: 'numero',
    },
    siEsta: {
      demanda_m3_mes_max: 'numero', mes_demanda_max: 'numero',
      sobre_muro: { forma: {
        exige:  { nivel_m: 'numero', hasta_m: 'numero', nada: 'booleano' },
        siEsta: { grueso: { forma: { exige: { paso_m: 'numero', muro_m: 'numero' } } } },
      } },
    },
  },

  riego: {
    exige: {
      cultivo: 'texto', sistema: 'texto', area_ha: 'numero',
      mes_pico: 'texto', neto_pico_mm_dia: 'numero',
      caudal_continuo_ls: 'numero', volumen_anual_m3: 'numero',
      intervalo_dias: 'numero', lamina_neta_mm: 'numero',
    },
    siEsta: {
      bruto_pico_mm_dia: 'numero',
      caudal_operativo_ls: 'numero', horas_dia: 'numero',
      conduccion: { forma: { exige: {
        como: 'objeto', eficiencia: 'numero', eficiencia_total: 'numero',
        caudal_toma_ls: 'numero', volumen_toma_m3: 'numero',
      } } },
    },
  },

  cobertura: {
    exige: {
      items: { cada: ITEM_COBERTURA }, veg_pct: 'numero',
      arbolado_pct: 'numero', agua_pct: 'numero', artificial_pct: 'numero',
      suelo_pct: 'numero', dominante: 'texto', anio: 'numero',
      fuente: 'texto',
    },
  },

  entorno: {
    exige: {
      ubicacion: 'objeto|nulo', biodiversidad: 'objeto|nulo',
      osm: 'objeto|nulo',
      radio_km: 'numero', fauna: 'numero', flora: 'numero', hongos: 'numero',
      amenazadas: 'numero', resumen_texto: 'lista', fuente: 'texto',
      especies_top: {
        cada: { exige: { nombre: 'texto', obs: 'numero' } },
      },
    },
    // Lo mismo que las tres capas nuevas del suelo: cuatro de los doce
    // proyectos guardaron el entorno antes de que existiera el contexto, y
    // perdían el capítulo entero.
    siEsta: { contexto_actual: 'objeto|nulo' },
  },

  economia: {
    exige: {
      moneda: 'texto', total: 'numero', rubros: { cada: RUBRO },
      ingresoAnual: 'numero', costoOperativoAnual: 'numero',
      margenAnual: 'numero', payback_anios: 'numero|nulo',
      porCategoria: {
        cada: { exige: { categoria: 'texto', subtotal: 'numero' } },
      },
    },
  },

  carbono: {
    exige: {
      area_ha: 'numero', stock_suelo_tCO2e: 'numero|nulo',
      stock_suelo_tCO2e_ha: 'numero|nulo', captura_anual_tCO2e: 'numero',
      captura_10anios_tCO2e: 'numero', practicas: 'lista',
      autos_equiv_anio: 'numero',
    },
    siEsta: {
      pulso_unico_tCO2e: 'numero', cota_superior: 'booleano',
      sin_captura: 'lista', fuentes: 'lista',
    },
  },

} as const satisfies Record<string, Forma>;

export type ClaveSeccion = keyof typeof FORMAS;

/**
 * Las dos listas que no viven en `metadatos` sino en columnas propias. Acá se
 * declara la forma de **un** elemento, no la de la lista.
 */
export const FORMAS_ELEMENTO = {
  zona: {
    exige: {
      id: 'texto', categoria: 'texto', nombre: 'texto', notas: 'texto',
      area_m2: 'numero', area_ha: 'numero', vertices: { cada: VERTICE },
    },
  },

  // Sin `id`: los proyectos viejos guardaron mojones sin ese campo y exigirlo
  // les borraría el polígono, que es lo único que no se puede perder.
  mojon: {
    exige: { numero: 'numero', lat: 'numero', lng: 'numero' },
  },
} as const satisfies Record<string, Forma>;

/**
 * Devuelve la sección si cumple su forma, y `undefined` si no.
 *
 * El tipo que se le pide es una afirmación igual que antes, pero ahora está
 * verificada hasta donde dice `FORMAS`.
 */
export function leerSeccion<T>(
  meta: Record<string, unknown>,
  clave: ClaveSeccion,
): T | undefined {
  const v = meta[clave];
  if (v === undefined || v === null) return undefined;
  return cumpleForma(v, FORMAS[clave]) ? (v as T) : undefined;
}

/**
 * Devuelve la lista si es una lista y **todos** sus elementos cumplen.
 *
 * Entera o nada: filtrar los que no cumplen deja una lista más corta que se
 * imprime como si estuviera completa. Doce mojones menos uno son otro predio.
 */
export function leerLista<T>(valor: unknown, elemento: Forma): T[] | null {
  if (!Array.isArray(valor)) return null;
  return valor.every(x => cumpleForma(x, elemento)) ? (valor as T[]) : null;
}

/** Las secciones que venían con una forma que el informe no puede imprimir. */
export function seccionesDescartadas(
  meta: Record<string, unknown>,
): ClaveSeccion[] {
  return (Object.keys(FORMAS) as ClaveSeccion[]).filter(clave => {
    const v = meta[clave];
    return v !== undefined && v !== null && !cumpleForma(v, FORMAS[clave]);
  });
}
