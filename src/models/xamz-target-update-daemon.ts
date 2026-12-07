import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDaemon = {
  AmazonEc2ContainerServiceV20141113UpdateDaemon: "AmazonEC2ContainerServiceV20141113.UpdateDaemon",
} as const;
export type XAmzTargetUpdateDaemon =
  | (typeof XAmzTargetUpdateDaemon)[keyof typeof XAmzTargetUpdateDaemon]
  | (string & {});

export const xAmzTargetUpdateDaemonSchema: EnumSchema<XAmzTargetUpdateDaemon> =
  s.enumOf<XAmzTargetUpdateDaemon>(XAmzTargetUpdateDaemon);
