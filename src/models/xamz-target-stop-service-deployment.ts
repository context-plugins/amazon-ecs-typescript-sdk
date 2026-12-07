import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopServiceDeployment = {
  AmazonEc2ContainerServiceV20141113StopServiceDeployment:
    "AmazonEC2ContainerServiceV20141113.StopServiceDeployment",
} as const;
export type XAmzTargetStopServiceDeployment =
  | (typeof XAmzTargetStopServiceDeployment)[keyof typeof XAmzTargetStopServiceDeployment]
  | (string & {});

export const xAmzTargetStopServiceDeploymentSchema: EnumSchema<XAmzTargetStopServiceDeployment> =
  s.enumOf<XAmzTargetStopServiceDeployment>(XAmzTargetStopServiceDeployment);
