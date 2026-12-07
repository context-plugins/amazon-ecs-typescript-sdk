import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceOperationsApi = {
  AmazonEc2ContainerServiceV20141113ContinueServiceDeployment:
    "AmazonEC2ContainerServiceV20141113.ContinueServiceDeployment",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceOperationsApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceOperationsApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceOperationsApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceOperationsApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceOperationsApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceOperationsApi>(
    XAmzTargetAmazonEc2ContainerServiceOperationsApi,
  );
