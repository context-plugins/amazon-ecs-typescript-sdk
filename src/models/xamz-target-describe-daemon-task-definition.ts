import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDaemonTaskDefinition = {
  AmazonEc2ContainerServiceV20141113DescribeDaemonTaskDefinition:
    "AmazonEC2ContainerServiceV20141113.DescribeDaemonTaskDefinition",
} as const;
export type XAmzTargetDescribeDaemonTaskDefinition =
  | (typeof XAmzTargetDescribeDaemonTaskDefinition)[keyof typeof XAmzTargetDescribeDaemonTaskDefinition]
  | (string & {});

export const xAmzTargetDescribeDaemonTaskDefinitionSchema: EnumSchema<XAmzTargetDescribeDaemonTaskDefinition> =
  s.enumOf<XAmzTargetDescribeDaemonTaskDefinition>(XAmzTargetDescribeDaemonTaskDefinition);
