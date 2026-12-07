import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether tags from the capacity provider are automatically applied to Amazon ECS
 * Managed Instances. This helps with cost allocation and resource management by ensuring consistent
 * tagging across your infrastructure.
 */
export const PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi = {
  CapacityProvider: "CAPACITY_PROVIDER",
  None: "NONE",
} as const;
export type PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi =
  | (typeof PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi)[keyof typeof PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi]
  | (string & {});

export const propagateTagsAmazonEc2ContainerServiceCapacityProvidersApiSchema: EnumSchema<PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi> =
  s.enumOf<PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi>(
    PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi,
  );
