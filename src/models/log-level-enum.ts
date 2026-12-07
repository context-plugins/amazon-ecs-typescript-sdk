import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The log level of the Service Connect proxy container. Set the log level to debug to collect more
 * detailed proxy logs when you troubleshoot connectivity issues between services, and set it back
 * to info when you finish. Debug logging increases the volume of logs that the proxy container
 * writes. If you don't specify a log level, the default is info.
 */
export const LogLevelEnum = {
  Debug: "debug",
  Info: "info",
} as const;
export type LogLevelEnum = (typeof LogLevelEnum)[keyof typeof LogLevelEnum] | (string & {});

export const logLevelEnumSchema: EnumSchema<LogLevelEnum> = s.enumOf<LogLevelEnum>(LogLevelEnum);
