import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logLevelEnumSchema, type LogLevelEnum } from "./log-level-enum.js";

/** Exactly one member is set. */
export type ServiceConnectContainerConfiguration = {
  /**
   * The log level of the Service Connect proxy container. Set the log level to debug to collect
   * more detailed proxy logs when you troubleshoot connectivity issues between services, and set it
   * back to info when you finish. Debug logging increases the volume of logs that the proxy
   * container writes. If you don't specify a log level, the default is info.
   */
  logLevel?: LogLevelEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectContainerConfigurationSchema: Schema<ServiceConnectContainerConfiguration> =
  s.object<ServiceConnectContainerConfiguration>(
    {
      logLevel: s.optional(s.lazy(() => logLevelEnumSchema)),
    },
    { additionalProperties: s.json() },
  );
