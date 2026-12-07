import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostVolumePropertiesSchema, type HostVolumeProperties } from "./host-volume-properties.js";
import {
  logDriverVolumeConfigurationSchema,
  type LogDriverVolumeConfiguration,
} from "./log-driver-volume-configuration.js";

export type DaemonVolume = {
  /**
   * The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and
   * hyphens are allowed.
   */
  name?: string;
  host?: HostVolumeProperties;
  logDriverVolumeConfiguration?: LogDriverVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonVolumeSchema: Schema<DaemonVolume> = s.object<DaemonVolume>(
  {
    name: s.optional(s.string()),
    host: s.optional(s.lazy(() => hostVolumePropertiesSchema)),
    logDriverVolumeConfiguration: s.optional(s.lazy(() => logDriverVolumeConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
