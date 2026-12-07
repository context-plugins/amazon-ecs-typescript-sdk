import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskManagedEbsVolumeConfigurationSchema,
  type TaskManagedEbsVolumeConfiguration,
} from "./task-managed-ebs-volume-configuration.js";

export type TaskVolumeConfiguration = {
  /**
   * The name of the volume. This value must match the volume name from the Volume object in the
   * task definition.
   */
  name: string;
  managedEbsVolume?: TaskManagedEbsVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskVolumeConfigurationSchema: Schema<TaskVolumeConfiguration> =
  s.object<TaskVolumeConfiguration>(
    {
      name: s.string(),
      managedEbsVolume: s.optional(s.lazy(() => taskManagedEbsVolumeConfigurationSchema)),
      _keysMap: {
        managedEbsVolume: "managedEBSVolume",
      },
    },
    { additionalProperties: s.json() },
  );
