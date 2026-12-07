import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi = {
  AmazonEc2ContainerServiceV20141113DeleteDaemonTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.DeleteDaemonTaskDefinition",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi>(
    XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
  );
