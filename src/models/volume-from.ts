import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeFrom = {
  /** The name of another container within the same task definition to mount volumes from. */
  sourceContainer?: string;
  /**
   * If this value is true, the container has read-only access to the volume. If this value is
   * false, then the container can write to the volume. The default value is false.
   */
  readOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeFromSchema: Schema<VolumeFrom> = s.object<VolumeFrom>(
  {
    sourceContainer: s.optional(s.string()),
    readOnly: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
