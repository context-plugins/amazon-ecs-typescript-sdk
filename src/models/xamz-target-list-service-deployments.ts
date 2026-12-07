import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListServiceDeployments = {
  AmazonEc2ContainerServiceV20141113ListServiceDeployments:
    "AmazonEC2ContainerServiceV20141113.ListServiceDeployments",
} as const;
export type XAmzTargetListServiceDeployments =
  | (typeof XAmzTargetListServiceDeployments)[keyof typeof XAmzTargetListServiceDeployments]
  | (string & {});

export const xAmzTargetListServiceDeploymentsSchema: EnumSchema<XAmzTargetListServiceDeployments> =
  s.enumOf<XAmzTargetListServiceDeployments>(XAmzTargetListServiceDeployments);
