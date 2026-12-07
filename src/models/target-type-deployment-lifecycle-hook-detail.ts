import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action the lifecycle hook performs, such as AWS_LAMBDA or PAUSE. */
export const TargetTypeDeploymentLifecycleHookDetail = {
  AwsLambda: "AWS_LAMBDA",
  Pause: "PAUSE",
} as const;
export type TargetTypeDeploymentLifecycleHookDetail =
  | (typeof TargetTypeDeploymentLifecycleHookDetail)[keyof typeof TargetTypeDeploymentLifecycleHookDetail]
  | (string & {});

export const targetTypeDeploymentLifecycleHookDetailSchema: EnumSchema<TargetTypeDeploymentLifecycleHookDetail> =
  s.enumOf<TargetTypeDeploymentLifecycleHookDetail>(TargetTypeDeploymentLifecycleHookDetail);
