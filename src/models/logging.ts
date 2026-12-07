import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The log setting to use for redirecting logs for your execute command results. The following log
 * settings are available. NONE: The execute command session is not logged. DEFAULT: The awslogs
 * configuration in the task definition is used. If no logging parameter is specified, it defaults
 * to this value. If no awslogs log driver is configured in the task definition, the output won't be
 * logged. OVERRIDE: Specify the logging details as a part of logConfiguration. If the OVERRIDE
 * logging option is specified, the logConfiguration is required.
 */
export const Logging = {
  None: "NONE",
  Default: "DEFAULT",
  Override: "OVERRIDE",
} as const;
export type Logging = (typeof Logging)[keyof typeof Logging] | (string & {});

export const loggingSchema: EnumSchema<Logging> = s.enumOf<Logging>(Logging);
