import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpressGatewayServiceAwsLogsConfiguration = {
  /** The name of the CloudWatch Logs log group to send container logs to. */
  logGroup: string;
  /**
   * The prefix for the CloudWatch Logs log stream names. The default for an Express service is ecs.
   */
  logStreamPrefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayServiceAwsLogsConfigurationSchema: Schema<ExpressGatewayServiceAwsLogsConfiguration> =
  s.object<ExpressGatewayServiceAwsLogsConfiguration>(
    {
      logGroup: s.string(),
      logStreamPrefix: s.string(),
    },
    { additionalProperties: s.json() },
  );
