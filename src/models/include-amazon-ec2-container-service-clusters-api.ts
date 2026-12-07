import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludeAmazonEc2ContainerServiceClustersApi = {
  Attachments: "ATTACHMENTS",
  Configurations: "CONFIGURATIONS",
  Settings: "SETTINGS",
  Statistics: "STATISTICS",
  Tags: "TAGS",
} as const;
export type IncludeAmazonEc2ContainerServiceClustersApi =
  | (typeof IncludeAmazonEc2ContainerServiceClustersApi)[keyof typeof IncludeAmazonEc2ContainerServiceClustersApi]
  | (string & {});

export const includeAmazonEc2ContainerServiceClustersApiSchema: EnumSchema<IncludeAmazonEc2ContainerServiceClustersApi> =
  s.enumOf<IncludeAmazonEc2ContainerServiceClustersApi>(IncludeAmazonEc2ContainerServiceClustersApi);
