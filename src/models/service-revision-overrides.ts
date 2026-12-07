import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimePlatformOverrideSchema, type RuntimePlatformOverride } from "./runtime-platform-override.js";

export type ServiceRevisionOverrides = {
  runtimePlatform?: RuntimePlatformOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceRevisionOverridesSchema: Schema<ServiceRevisionOverrides> =
  s.object<ServiceRevisionOverrides>(
    {
      runtimePlatform: s.optional(s.lazy(() => runtimePlatformOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
