import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludeAmazonEc2ContainerServiceContainerInstancesApi = {
  Tags: "TAGS",
  ContainerInstanceHealth: "CONTAINER_INSTANCE_HEALTH",
} as const;
export type IncludeAmazonEc2ContainerServiceContainerInstancesApi =
  | (typeof IncludeAmazonEc2ContainerServiceContainerInstancesApi)[keyof typeof IncludeAmazonEc2ContainerServiceContainerInstancesApi]
  | (string & {});

export const includeAmazonEc2ContainerServiceContainerInstancesApiSchema: EnumSchema<IncludeAmazonEc2ContainerServiceContainerInstancesApi> =
  s.enumOf<IncludeAmazonEc2ContainerServiceContainerInstancesApi>(
    IncludeAmazonEc2ContainerServiceContainerInstancesApi,
  );
