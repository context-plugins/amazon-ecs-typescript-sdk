import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerAgent = {
  AmazonEc2ContainerServiceV20141113UpdateContainerAgent:
    "AmazonEC2ContainerServiceV20141113.UpdateContainerAgent",
} as const;
export type XAmzTargetUpdateContainerAgent =
  | (typeof XAmzTargetUpdateContainerAgent)[keyof typeof XAmzTargetUpdateContainerAgent]
  | (string & {});

export const xAmzTargetUpdateContainerAgentSchema: EnumSchema<XAmzTargetUpdateContainerAgent> =
  s.enumOf<XAmzTargetUpdateContainerAgent>(XAmzTargetUpdateContainerAgent);
