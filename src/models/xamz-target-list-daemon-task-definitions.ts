import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDaemonTaskDefinitions = {
  AmazonEc2ContainerServiceV20141113ListDaemonTaskDefinitions:
    "AmazonEC2ContainerServiceV20141113.ListDaemonTaskDefinitions",
} as const;
export type XAmzTargetListDaemonTaskDefinitions =
  | (typeof XAmzTargetListDaemonTaskDefinitions)[keyof typeof XAmzTargetListDaemonTaskDefinitions]
  | (string & {});

export const xAmzTargetListDaemonTaskDefinitionsSchema: EnumSchema<XAmzTargetListDaemonTaskDefinitions> =
  s.enumOf<XAmzTargetListDaemonTaskDefinitions>(XAmzTargetListDaemonTaskDefinitions);
