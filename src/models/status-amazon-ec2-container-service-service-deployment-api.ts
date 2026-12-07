import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the lifecycle hook. Valid values include AWAITING_ACTION, IN_PROGRESS, SUCCEEDED,
 * FAILED, and TIMED_OUT.
 */
export const StatusAmazonEc2ContainerServiceServiceDeploymentApi = {
  AwaitingAction: "AWAITING_ACTION",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusAmazonEc2ContainerServiceServiceDeploymentApi =
  | (typeof StatusAmazonEc2ContainerServiceServiceDeploymentApi)[keyof typeof StatusAmazonEc2ContainerServiceServiceDeploymentApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceServiceDeploymentApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceServiceDeploymentApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceServiceDeploymentApi>(
    StatusAmazonEc2ContainerServiceServiceDeploymentApi,
  );
