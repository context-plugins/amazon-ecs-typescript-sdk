import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterDaemonTaskDefinition = {
  AmazonEc2ContainerServiceV20141113RegisterDaemonTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.RegisterDaemonTaskDefinition",
} as const;
export type XAmzTargetRegisterDaemonTaskDefinition =
  | (typeof XAmzTargetRegisterDaemonTaskDefinition)[keyof typeof XAmzTargetRegisterDaemonTaskDefinition]
  | (string & {});

export const xAmzTargetRegisterDaemonTaskDefinitionSchema: EnumSchema<XAmzTargetRegisterDaemonTaskDefinition> =
  s.enumOf<XAmzTargetRegisterDaemonTaskDefinition>(XAmzTargetRegisterDaemonTaskDefinition);
