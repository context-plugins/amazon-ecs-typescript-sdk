import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LifecycleStage = {
  ReconcileService: "RECONCILE_SERVICE",
  PreScaleUp: "PRE_SCALE_UP",
  PostScaleUp: "POST_SCALE_UP",
  TestTrafficShift: "TEST_TRAFFIC_SHIFT",
  PostTestTrafficShift: "POST_TEST_TRAFFIC_SHIFT",
  PreProductionTrafficShift: "PRE_PRODUCTION_TRAFFIC_SHIFT",
  ProductionTrafficShift: "PRODUCTION_TRAFFIC_SHIFT",
  PostProductionTrafficShift: "POST_PRODUCTION_TRAFFIC_SHIFT",
} as const;
export type LifecycleStage = (typeof LifecycleStage)[keyof typeof LifecycleStage] | (string & {});

export const lifecycleStageSchema: EnumSchema<LifecycleStage> = s.enumOf<LifecycleStage>(LifecycleStage);
