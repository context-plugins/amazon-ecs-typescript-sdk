import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of action the lifecycle hook performs. Valid values are: AWS_LAMBDA - Invokes a Lambda
 * function at the specified lifecycle stage. This is the default value. PAUSE - Pauses the
 * deployment at the specified lifecycle stage until you call ContinueServiceDeployment to continue
 * or roll back. This field is optional. If not specified, the default value is AWS_LAMBDA.
 */
export const TargetType = {
  AwsLambda: "AWS_LAMBDA",
  Pause: "PAUSE",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
