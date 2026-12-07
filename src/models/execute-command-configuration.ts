import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executeCommandLogConfigurationSchema,
  type ExecuteCommandLogConfiguration,
} from "./execute-command-log-configuration.js";
import { loggingSchema, type Logging } from "./logging.js";

export type ExecuteCommandConfiguration = {
  /**
   * Specify an Key Management Service key ID to encrypt the data between the local client and the
   * container.
   */
  kmsKeyId?: string;
  /**
   * The log setting to use for redirecting logs for your execute command results. The following log
   * settings are available. NONE: The execute command session is not logged. DEFAULT: The awslogs
   * configuration in the task definition is used. If no logging parameter is specified, it defaults
   * to this value. If no awslogs log driver is configured in the task definition, the output won't
   * be logged. OVERRIDE: Specify the logging details as a part of logConfiguration. If the OVERRIDE
   * logging option is specified, the logConfiguration is required.
   */
  logging?: Logging;
  logConfiguration?: ExecuteCommandLogConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeCommandConfigurationSchema: Schema<ExecuteCommandConfiguration> =
  s.object<ExecuteCommandConfiguration>(
    {
      kmsKeyId: s.optional(s.string()),
      logging: s.optional(s.lazy(() => loggingSchema)),
      logConfiguration: s.optional(s.lazy(() => executeCommandLogConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
