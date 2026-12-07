import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated tag propagation setting. When changed, this affects only new instances launched after
 * the update.
 */
export const PropagateTagsUpdateManagedInstancesProviderConfiguration = {
  CapacityProvider: "CAPACITY_PROVIDER",
  None: "NONE",
} as const;
export type PropagateTagsUpdateManagedInstancesProviderConfiguration =
  | (typeof PropagateTagsUpdateManagedInstancesProviderConfiguration)[keyof typeof PropagateTagsUpdateManagedInstancesProviderConfiguration]
  | (string & {});

export const propagateTagsUpdateManagedInstancesProviderConfigurationSchema: EnumSchema<PropagateTagsUpdateManagedInstancesProviderConfiguration> =
  s.enumOf<PropagateTagsUpdateManagedInstancesProviderConfiguration>(
    PropagateTagsUpdateManagedInstancesProviderConfiguration,
  );
