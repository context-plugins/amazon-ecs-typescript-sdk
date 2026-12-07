import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate tags from the capacity provider to the Amazon ECS Managed
 * Instances. When enabled, tags applied to the capacity provider are automatically applied to all
 * instances launched by this provider.
 */
export const PropagateTagsCreateManagedInstancesProviderConfiguration = {
  CapacityProvider: "CAPACITY_PROVIDER",
  None: "NONE",
} as const;
export type PropagateTagsCreateManagedInstancesProviderConfiguration =
  | (typeof PropagateTagsCreateManagedInstancesProviderConfiguration)[keyof typeof PropagateTagsCreateManagedInstancesProviderConfiguration]
  | (string & {});

export const propagateTagsCreateManagedInstancesProviderConfigurationSchema: EnumSchema<PropagateTagsCreateManagedInstancesProviderConfiguration> =
  s.enumOf<PropagateTagsCreateManagedInstancesProviderConfiguration>(
    PropagateTagsCreateManagedInstancesProviderConfiguration,
  );
