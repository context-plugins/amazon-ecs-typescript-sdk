import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceClustersApi = {
  AmazonEc2ContainerServiceV20141113CreateCluster: "AmazonEC2ContainerServiceV20141113.CreateCluster",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceClustersApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceClustersApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceClustersApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceClustersApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceClustersApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceClustersApi>(XAmzTargetAmazonEc2ContainerServiceClustersApi);
