import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi = {
  AmazonEc2ContainerServiceV20141113DeregisterTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi>(
    XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
