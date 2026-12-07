import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceManagedEbsVolumeConfigurationSchema,
  type ServiceManagedEbsVolumeConfiguration,
} from "./service-managed-ebs-volume-configuration.js";

export type ServiceVolumeConfiguration = {
  /**
   * The name of the volume. This value must match the volume name from the Volume object in the
   * task definition.
   */
  name: string;
  managedEbsVolume?: ServiceManagedEbsVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceVolumeConfigurationSchema: Schema<ServiceVolumeConfiguration> =
  s.object<ServiceVolumeConfiguration>(
    {
      name: s.string(),
      managedEbsVolume: s.optional(s.lazy(() => serviceManagedEbsVolumeConfigurationSchema)),
      _keysMap: {
        managedEbsVolume: "managedEBSVolume",
      },
    },
    { additionalProperties: s.json() },
  );
