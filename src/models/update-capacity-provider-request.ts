import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupProviderUpdateSchema,
  type AutoScalingGroupProviderUpdate,
} from "./auto-scaling-group-provider-update.js";
import {
  updateManagedInstancesProviderConfigurationSchema,
  type UpdateManagedInstancesProviderConfiguration,
} from "./update-managed-instances-provider-configuration.js";

export type UpdateCapacityProviderRequest = {
  /** The name of the capacity provider to update. */
  name: string;
  /**
   * The name of the cluster that contains the capacity provider to update. Managed instances
   * capacity providers are cluster-scoped and can only be updated within their associated cluster.
   */
  cluster?: string;
  autoScalingGroupProvider?: AutoScalingGroupProviderUpdate;
  managedInstancesProvider?: UpdateManagedInstancesProviderConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityProviderRequestSchema: Schema<UpdateCapacityProviderRequest> =
  s.object<UpdateCapacityProviderRequest>(
    {
      name: s.string(),
      cluster: s.optional(s.string()),
      autoScalingGroupProvider: s.optional(s.lazy(() => autoScalingGroupProviderUpdateSchema)),
      managedInstancesProvider: s.optional(s.lazy(() => updateManagedInstancesProviderConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
