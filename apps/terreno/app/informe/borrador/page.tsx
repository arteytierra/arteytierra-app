import { ScriptIdioma } from '@/components/ScriptIdioma';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { metadatosDelInforme } from '../metadatosDeLaPagina';
import { InformeBorrador } from './InformeBorrador';

export async function generateMetadata() {
  return metadatosDelInforme(textos(await idiomaDeRenderizado()));
}

/**
 * El idioma se resuelve acá porque es la última capa de servidor: abajo
 * empieza el árbol cliente, que no puede consultar el perfil. Los datos del
 * borrador van por el otro camino —el almacenamiento del navegador— y por eso
 * el cuerpo es un componente cliente aparte.
 */
export default async function InformeBorradorPage() {
  const locale = await idiomaDeRenderizado();

  return (
    <>
      <ScriptIdioma locale={locale} />
      <InformeBorrador locale={locale} />
    </>
  );
}
