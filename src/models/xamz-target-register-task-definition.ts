import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterTaskDefinition = {
  AmazonEc2ContainerServiceV20141113RegisterTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition",
} as const;
export type XAmzTargetRegisterTaskDefinition =
  | (typeof XAmzTargetRegisterTaskDefinition)[keyof typeof XAmzTargetRegisterTaskDefinition]
  | (string & {});

export const xAmzTargetRegisterTaskDefinitionSchema: EnumSchema<XAmzTargetRegisterTaskDefinition> =
  s.enumOf<XAmzTargetRegisterTaskDefinition>(XAmzTargetRegisterTaskDefinition);
