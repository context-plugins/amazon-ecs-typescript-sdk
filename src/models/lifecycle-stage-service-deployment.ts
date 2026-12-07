import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current lifecycle stage of the deployment. Possible values include: RECONCILE_SERVICE The
 * reconciliation stage that only happens when you start a new service deployment with more than 1
 * service revision in an ACTIVE state. PRE_SCALE_UP The green service revision has not started. The
 * blue service revision is handling 100% of the production traffic. There is no test traffic.
 * SCALE_UP The stage when the green service revision scales up to 100% and launches new tasks. The
 * green service revision is not serving any traffic at this point. POST_SCALE_UP The green service
 * revision has started. The
 */
export const LifecycleStageServiceDeployment = {
  ReconcileService: "RECONCILE_SERVICE",
  PreScaleUp: "PRE_SCALE_UP",
  ScaleUp: "SCALE_UP",
  PostScaleUp: "POST_SCALE_UP",
  TestTrafficShift: "TEST_TRAFFIC_SHIFT",
  PostTestTrafficShift: "POST_TEST_TRAFFIC_SHIFT",
  ProductionTrafficShift: "PRODUCTION_TRAFFIC_SHIFT",
  PostProductionTrafficShift: "POST_PRODUCTION_TRAFFIC_SHIFT",
  BakeTime: "BAKE_TIME",
  CleanUp: "CLEAN_UP",
} as const;
export type LifecycleStageServiceDeployment =
  | (typeof LifecycleStageServiceDeployment)[keyof typeof LifecycleStageServiceDeployment]
  | (string & {});

export const lifecycleStageServiceDeploymentSchema: EnumSchema<LifecycleStageServiceDeployment> =
  s.enumOf<LifecycleStageServiceDeployment>(LifecycleStageServiceDeployment);
