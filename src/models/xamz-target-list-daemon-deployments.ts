import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDaemonDeployments = {
  AmazonEc2ContainerServiceV20141113ListDaemonDeployments:
    "AmazonEC2ContainerServiceV20141113.ListDaemonDeployments",
} as const;
export type XAmzTargetListDaemonDeployments =
  | (typeof XAmzTargetListDaemonDeployments)[keyof typeof XAmzTargetListDaemonDeployments]
  | (string & {});

export const xAmzTargetListDaemonDeploymentsSchema: EnumSchema<XAmzTargetListDaemonDeployments> =
  s.enumOf<XAmzTargetListDaemonDeployments>(XAmzTargetListDaemonDeployments);
