import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi = {
  AmazonEc2ContainerServiceV20141113DescribeServiceDeployments:
    "AmazonEC2ContainerServiceV20141113.DescribeServiceDeployments",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceServiceDeploymentApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi>(
    XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi,
  );
