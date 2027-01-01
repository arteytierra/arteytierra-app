import { requireUser } from '@/lib/auth/session';
import { getPlan, esCuentaInterna } from '@/lib/auth/plan';
import { MapaTerrenoApp } from '@/components/MapaTerrenoApp';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { idiomasHabilitados } from '@/lib/idiomas';
import { leerEstadoPagos } from '@/lib/estadoPagos';
import { textos } from '@/lib/textos/servidor';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Mapa') };
}

export default async function MapaPage() {
  const user = await requireUser('/mapa');
  // El dólar de arranque del presupuesto: el mismo con el que se cobra, que lo
  // sabe la web. Se pide antes para que no sume espera, y nunca rechaza.
  const estadoPagos = leerEstadoPagos();
  const plan = await getPlan(user.id);
  // Las cuentas internas del estudio no chocan con el tope del plan (ver 0063).
  const sinTope = await esCuentaInterna(user.id);
  // El idioma se resuelve aca porque es la ultima capa de servidor: abajo
  // empieza el arbol cliente, que no puede consultar el perfil. Viaja un prop
  // y de ahi en adelante va por contexto (ver lib/contextoIdioma.tsx).
  const locale = await idiomaDeRenderizado();
  const { arsPorUsd } = await estadoPagos;

  return (
    <>
      <ScriptIdioma locale={locale} />
      <MapaTerrenoApp
        userName={user.fullName ?? user.email}
        plan={plan}
        sinTope={sinTope}
        locale={locale}
        idiomas={idiomasHabilitados()}
        arsPorUsd={arsPorUsd}
        guiaVista={user.guiaVista}
      />
    </>
  );
}
