import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MountPoint = {
  /**
   * The name of the volume to mount. Must be a volume name referenced in the name parameter of task
   * definition volume.
   */
  sourceVolume?: string;
  /** The path on the container to mount the host volume at. */
  containerPath?: string;
  /**
   * If this value is true, the container has read-only access to the volume. If this value is
   * false, then the container can write to the volume. The default value is false.
   */
  readOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountPointSchema: Schema<MountPoint> = s.object<MountPoint>(
  {
    sourceVolume: s.optional(s.string()),
    containerPath: s.optional(s.string()),
    readOnly: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
