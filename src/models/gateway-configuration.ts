import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostSharedAlbConfigurationSchema,
  type HostSharedAlbConfiguration,
} from "./host-shared-alb-configuration.js";

/** Exactly one member is set. */
export type GatewayConfiguration = {
  hostSharedAlb?: HostSharedAlbConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayConfigurationSchema: Schema<GatewayConfiguration> = s.object<GatewayConfiguration>(
  {
    hostSharedAlb: s.optional(s.lazy(() => hostSharedAlbConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
