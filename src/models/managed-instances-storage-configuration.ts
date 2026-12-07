import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedInstancesStorageConfiguration = {
  /** The size of the data volume. */
  storageSizeGiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedInstancesStorageConfigurationSchema: Schema<ManagedInstancesStorageConfiguration> =
  s.object<ManagedInstancesStorageConfiguration>(
    {
      storageSizeGiB: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
