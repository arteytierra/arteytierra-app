'use client';

import { useCallback } from 'react';
import { type InformeData } from '@/lib/informe';
import { can, type Plan } from '@/lib/entitlements';
import { leerPerfil } from '@/lib/profesional';
import type { Mojon } from '@/lib/types';
import type { MetricasPoligono } from '@/lib/geometria';
import type { DatosClima } from '@/lib/clima';
import type { DatosTopografia } from '@/lib/topografia';
import type { NivelDeclarado } from '@/lib/nivelRelieve';
import type { Extremos } from '@/lib/climaExtremos';
import type { CaptacionSnapshot } from '@/lib/captacion';
import type { DatosSuelo } from '@/lib/suelos';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { RepresaResumen } from '@/lib/represa';
import type { CamellonResumen } from '@/lib/camellon';
import type { RiegoResumen } from '@/lib/riego';
import type { CoberturaResumen } from '@/lib/cobertura';
import type { EntornoResumen } from '@/lib/entorno';
import type { EconomiaResumen } from '@/lib/economia';
import type { CarbonoResumen } from '@/lib/carbono';
import type { Zona } from '@/lib/zonificacion';
import type { Traductor } from '@arteytierra/i18n/catalogo';

/**
 * Arma el análisis del proyecto: lo que acequia calculó de este predio.
 *
 * Vivía adentro de `handleVerInforme`, en `MapaTerrenoApp`, que lo construía y
 * lo guardaba en el mismo movimiento. Salió de ahí cuando apareció el segundo
 * consumidor —el asistente del agua, que necesita exactamente este objeto y
 * ninguna otra cosa—, porque dos versiones del mismo resumen es cómo el
 * asistente termina contestando sobre un análisis que no es el que está en
 * pantalla. Y salió a `hooks/` y no a una función suelta del archivo grande
 * porque ese archivo tiene un techo de líneas con un test que lo cuida.
 *
 * La captura del mapa entra por parámetro y no por las partes: tarda hasta diez
 * segundos en componerse y es lo único que el asistente no necesita.
 */
export interface PartesDelInforme {
  proyecto: { nombre: string } | null;
  mojones: Mojon[];
  metricas: MetricasPoligono | null;
  clima: DatosClima | null;
  topo: DatosTopografia | null;
  nivelRelieve: NivelDeclarado | null;
  extremos: Extremos | null;
  captacion: CaptacionSnapshot | null;
  suelo: DatosSuelo | null;
  redAgua: RedAguaResumen | null;
  represa: RepresaResumen | null;
  camellon: CamellonResumen | null;
  riego: RiegoResumen | null;
  cobertura: CoberturaResumen | null;
  entorno: EntornoResumen | null;
  economia: EconomiaResumen | null;
  carbono: CarbonoResumen | null;
  zonas: Zona[];
  plan: Plan;
  /** Sólo para nombrar un terreno que todavía no se guardó. */
  t: Traductor;
}

export function useArmarInforme(p: PartesDelInforme) {
  const {
    proyecto, mojones, metricas, clima, topo, nivelRelieve, extremos, captacion, suelo,
    redAgua, represa, camellon, riego, cobertura, entorno, economia, carbono,
    zonas, plan, t,
  } = p;

  return useCallback((mapaDataUrl?: string): InformeData => ({
    nombre: proyecto?.nombre ?? t('Terreno sin nombre'),
    fecha:  new Date().toISOString(),
    mojones,
    metricas:  metricas  ?? undefined,
    clima:     clima     ?? undefined,
    topo:      topo      ?? undefined,
    nivelRelieve: nivelRelieve ?? undefined,
    extremos:  extremos  ?? undefined,
    captacion: captacion ?? undefined,
    suelo:     suelo     ?? undefined,
    redAgua:   redAgua   ?? undefined,
    represa:   represa   ?? undefined,
    camellon:  camellon  ?? undefined,
    riego:     riego     ?? undefined,
    cobertura: cobertura ?? undefined,
    entorno:   entorno   ?? undefined,
    economia:  economia  ?? undefined,
    carbono:   carbono   ?? undefined,
    zonas: zonas.length ? zonas : undefined,
    mapaDataUrl,
    profesional: leerPerfil() ?? undefined,
    conMarca: plan === 'semilla',
    sinRumbos: !can(plan, 'catastro.rumbos'),
    // Semilla puede ABRIR el informe y compartirlo por link; lo que no puede
    // es bajarlo. Por eso el candado no corta acá: cortar la apertura dejaría
    // a Semilla publicando un informe que nunca pudo mirar.
    sinDescarga: !can(plan, 'informe.descarga'),
  }), [
    proyecto, mojones, metricas, clima, topo, nivelRelieve, extremos, captacion, suelo,
    redAgua, represa, camellon, riego, cobertura, entorno, economia, carbono,
    zonas, plan, t,
  ]);
}
