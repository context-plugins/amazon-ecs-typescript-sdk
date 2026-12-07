import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCluster = {
  AmazonEc2ContainerServiceV20141113DeleteCluster: "AmazonEC2ContainerServiceV20141113.DeleteCluster",
} as const;
export type XAmzTargetDeleteCluster =
  | (typeof XAmzTargetDeleteCluster)[keyof typeof XAmzTargetDeleteCluster]
  | (string & {});

export const xAmzTargetDeleteClusterSchema: EnumSchema<XAmzTargetDeleteCluster> =
  s.enumOf<XAmzTargetDeleteCluster>(XAmzTargetDeleteCluster);
