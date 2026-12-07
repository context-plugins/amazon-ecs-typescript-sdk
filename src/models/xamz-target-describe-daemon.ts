import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDaemon = {
  AmazonEc2ContainerServiceV20141113DescribeDaemon: "AmazonEC2ContainerServiceV20141113.DescribeDaemon",
} as const;
export type XAmzTargetDescribeDaemon =
  | (typeof XAmzTargetDescribeDaemon)[keyof typeof XAmzTargetDescribeDaemon]
  | (string & {});

export const xAmzTargetDescribeDaemonSchema: EnumSchema<XAmzTargetDescribeDaemon> =
  s.enumOf<XAmzTargetDescribeDaemon>(XAmzTargetDescribeDaemon);
