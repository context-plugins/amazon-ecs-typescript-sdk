import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logDriverSchema, type LogDriver } from "./log-driver.js";
import { secretSchema, type Secret } from "./secret.js";

export type LogConfiguration = {
  /**
   * The log driver to use for the container. For tasks on Fargate, the supported log drivers are
   * awslogs, splunk, and awsfirelens. For tasks hosted on Amazon EC2 instances, the supported log
   * drivers are awslogs, fluentd, gelf, json-file, journald, syslog, splunk, and awsfirelens. For
   * tasks on Amazon ECS Managed Instances, the supported log drivers are awslogs, splunk,
   * awsfirelens, and json-file. For more information about using the awslogs log driver, see Send
   * Amazon ECS logs to CloudWatch in the Amazon Elastic Container Service Developer Guide. For more
   * information about using the awsfirelens log
   */
  logDriver: LogDriver;
  /**
   * The configuration options to send to the log driver. The options you can specify depend on the
   * log driver. Some of the options you can specify when you use the awslogs log driver to route
   * logs to Amazon CloudWatch include the following: awslogs-create-group Required: No Specify
   * whether you want the log group to be created automatically. If this option isn't specified, it
   * defaults to false. Your IAM policy must include the logs:CreateLogGroup permission before you
   * attempt to use awslogs-create-group. awslogs-region Required: Yes Specify the Amazon Web
   * Services Region that the awslogs log driver
   */
  options?: Record<string, string>;
  /**
   * The secrets to pass to the log configuration. For more information, see Specifying sensitive
   * data in the Amazon Elastic Container Service Developer Guide.
   */
  secretOptions?: Secret[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigurationSchema: Schema<LogConfiguration> = s.object<LogConfiguration>(
  {
    logDriver: logDriverSchema,
    options: s.optional(s.record(s.string(), s.string())),
    secretOptions: s.optional(s.array(s.lazy(() => secretSchema))),
  },
  { additionalProperties: s.json() },
);
