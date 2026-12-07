import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDaemonDeployments = {
  AmazonEc2ContainerServiceV20141113DescribeDaemonDeployments:
    "AmazonEC2ContainerServiceV20141113.DescribeDaemonDeployments",
} as const;
export type XAmzTargetDescribeDaemonDeployments =
  | (typeof XAmzTargetDescribeDaemonDeployments)[keyof typeof XAmzTargetDescribeDaemonDeployments]
  | (string & {});

export const xAmzTargetDescribeDaemonDeploymentsSchema: EnumSchema<XAmzTargetDescribeDaemonDeployments> =
  s.enumOf<XAmzTargetDescribeDaemonDeployments>(XAmzTargetDescribeDaemonDeployments);
