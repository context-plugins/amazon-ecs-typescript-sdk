import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedInstancesLocalStorageConfiguration = {
  /**
   * Use instance store volumes for data storage when available. EBS volumes are not provisioned for
   * data storage. If the container instance has multiple instance store volumes, a single data
   * volume is created. Consider defining instance store requirements using the localStorage,
   * localStorageTypes and totalLocalStorageGB properties.
   */
  useLocalStorage?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedInstancesLocalStorageConfigurationSchema: Schema<ManagedInstancesLocalStorageConfiguration> =
  s.object<ManagedInstancesLocalStorageConfiguration>(
    {
      useLocalStorage: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
