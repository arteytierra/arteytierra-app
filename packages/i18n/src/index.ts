/**
 * `@arteytierra/i18n` — los idiomas, compartidos por el sitio y por acequia.
 *
 * Nada de acá importa `next/headers`, `react` ni nada de servidor: es
 * configuración, funciones puras y diccionarios. El pedazo que necesita la
 * request —`getLocale()`— vive en cada app, porque cada una lo arma distinto:
 * el sitio tiene prefijo de ruta y acequia tiene el `locale` del perfil.
 */

export * from './catalogo';
export * from './config';
export * from './deteccion';
export * from './fechas';
export * from './diccionarios';
export * from './localize';
export * from './numeros';
export * from './texto';

export { es, type Dict } from './dictionaries/es';
export { en } from './dictionaries/en';
export { fr } from './dictionaries/fr';
export { pt } from './dictionaries/pt';
