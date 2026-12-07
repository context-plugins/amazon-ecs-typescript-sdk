import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDiscoverPollEndpoint = {
  AmazonEc2ContainerServiceV20141113DiscoverPollEndpoint:
    "AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint",
} as const;
export type XAmzTargetDiscoverPollEndpoint =
  | (typeof XAmzTargetDiscoverPollEndpoint)[keyof typeof XAmzTargetDiscoverPollEndpoint]
  | (string & {});

export const xAmzTargetDiscoverPollEndpointSchema: EnumSchema<XAmzTargetDiscoverPollEndpoint> =
  s.enumOf<XAmzTargetDiscoverPollEndpoint>(XAmzTargetDiscoverPollEndpoint);
