import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListClusters = {
  AmazonEc2ContainerServiceV20141113ListClusters: "AmazonEC2ContainerServiceV20141113.ListClusters",
} as const;
export type XAmzTargetListClusters =
  | (typeof XAmzTargetListClusters)[keyof typeof XAmzTargetListClusters]
  | (string & {});

export const xAmzTargetListClustersSchema: EnumSchema<XAmzTargetListClusters> =
  s.enumOf<XAmzTargetListClusters>(XAmzTargetListClusters);
