import { NOMBRE_PLAN, type Plan } from './entitlements';

/**
 * La ruta no falló: contestó que esa función va en otro plan.
 *
 * Va aparte de un error porque lo que hay que mostrar es otra cosa: qué plan la
 * trae y el enlace, y no un aviso de falla.
 */
export class FaltaPlan extends Error {
  constructor(readonly plan: Plan) {
    super(`Incluido en el plan ${NOMBRE_PLAN[plan]}`);
    this.name = 'FaltaPlan';
  }
}

/** El error que corresponde a una respuesta que no salió bien. Ver `requierePlan`. */
export async function errorDeRuta(r: Response, sino: string): Promise<Error> {
  const cuerpo = (await r.json().catch(() => null)) as { error?: string; plan_minimo?: string } | null;
  const plan = cuerpo?.plan_minimo;
  if (r.status === 403 && plan && Object.hasOwn(NOMBRE_PLAN, plan)) return new FaltaPlan(plan as Plan);
  return new Error(cuerpo?.error ?? sino);
}
