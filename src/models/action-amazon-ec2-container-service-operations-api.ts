import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to take on the paused lifecycle hook. Valid values are: CONTINUE - Proceeds the
 * deployment to the next lifecycle stage. ROLLBACK - Rolls back the deployment to the previous
 * service revision. If no value is specified, the default action is CONTINUE.
 */
export const ActionAmazonEc2ContainerServiceOperationsApi = {
  Rollback: "ROLLBACK",
  Continue: "CONTINUE",
} as const;
export type ActionAmazonEc2ContainerServiceOperationsApi =
  | (typeof ActionAmazonEc2ContainerServiceOperationsApi)[keyof typeof ActionAmazonEc2ContainerServiceOperationsApi]
  | (string & {});

export const actionAmazonEc2ContainerServiceOperationsApiSchema: EnumSchema<ActionAmazonEc2ContainerServiceOperationsApi> =
  s.enumOf<ActionAmazonEc2ContainerServiceOperationsApi>(ActionAmazonEc2ContainerServiceOperationsApi);
