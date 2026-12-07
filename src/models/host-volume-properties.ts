import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostVolumeProperties = {
  /**
   * When the host parameter is used, specify a sourcePath to declare the path on the host container
   * instance that's presented to the container. If this parameter is empty, then the Docker daemon
   * has assigned a host path for you. If the host parameter contains a sourcePath file location,
   * then the data volume persists at the specified location on the host container instance until
   * you delete it manually. If the sourcePath value doesn't exist on the host container instance,
   * the Docker daemon creates it. If the location does exist, the contents of the source path
   * folder are exported. If you're using th
   */
  sourcePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostVolumePropertiesSchema: Schema<HostVolumeProperties> = s.object<HostVolumeProperties>(
  {
    sourcePath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
