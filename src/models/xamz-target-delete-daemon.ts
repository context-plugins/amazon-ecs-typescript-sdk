import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDaemon = {
  AmazonEc2ContainerServiceV20141113DeleteDaemon: "AmazonEC2ContainerServiceV20141113.DeleteDaemon",
} as const;
export type XAmzTargetDeleteDaemon =
  | (typeof XAmzTargetDeleteDaemon)[keyof typeof XAmzTargetDeleteDaemon]
  | (string & {});

export const xAmzTargetDeleteDaemonSchema: EnumSchema<XAmzTargetDeleteDaemon> =
  s.enumOf<XAmzTargetDeleteDaemon>(XAmzTargetDeleteDaemon);
