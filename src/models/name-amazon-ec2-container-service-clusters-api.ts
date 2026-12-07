import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the cluster setting. The value is containerInsights. */
export const NameAmazonEc2ContainerServiceClustersApi = {
  ContainerInsights: "containerInsights",
} as const;
export type NameAmazonEc2ContainerServiceClustersApi =
  | (typeof NameAmazonEc2ContainerServiceClustersApi)[keyof typeof NameAmazonEc2ContainerServiceClustersApi]
  | (string & {});

export const nameAmazonEc2ContainerServiceClustersApiSchema: EnumSchema<NameAmazonEc2ContainerServiceClustersApi> =
  s.enumOf<NameAmazonEc2ContainerServiceClustersApi>(NameAmazonEc2ContainerServiceClustersApi);
