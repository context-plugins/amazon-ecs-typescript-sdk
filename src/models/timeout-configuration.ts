import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeoutConfiguration = {
  /**
   * The amount of time in seconds a connection will stay active while idle. A value of 0 can be set
   * to disable idleTimeout. The idleTimeout default for HTTP/HTTP2/GRPC is 5 minutes. The
   * idleTimeout default for TCP is 1 hour.
   */
  idleTimeoutSeconds?: number;
  /**
   * The amount of time waiting for the upstream to respond with a complete response per request. A
   * value of 0 can be set to disable perRequestTimeout. perRequestTimeout can only be set if
   * Service Connect appProtocol isn't TCP. Only idleTimeout is allowed for TCP appProtocol.
   */
  perRequestTimeoutSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeoutConfigurationSchema: Schema<TimeoutConfiguration> = s.object<TimeoutConfiguration>(
  {
    idleTimeoutSeconds: s.optional(s.int()),
    perRequestTimeoutSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
