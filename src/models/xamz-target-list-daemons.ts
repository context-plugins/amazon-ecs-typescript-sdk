import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDaemons = {
  AmazonEc2ContainerServiceV20141113ListDaemons: "AmazonEC2ContainerServiceV20141113.ListDaemons",
} as const;
export type XAmzTargetListDaemons =
  | (typeof XAmzTargetListDaemons)[keyof typeof XAmzTargetListDaemons]
  | (string & {});

export const xAmzTargetListDaemonsSchema: EnumSchema<XAmzTargetListDaemons> =
  s.enumOf<XAmzTargetListDaemons>(XAmzTargetListDaemons);
