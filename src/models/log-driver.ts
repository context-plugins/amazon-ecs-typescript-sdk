import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The log driver to use for the container. For tasks on Fargate, the supported log drivers are
 * awslogs, splunk, and awsfirelens. For tasks hosted on Amazon EC2 instances, the supported log
 * drivers are awslogs, fluentd, gelf, json-file, journald, syslog, splunk, and awsfirelens. For
 * tasks on Amazon ECS Managed Instances, the supported log drivers are awslogs, splunk,
 * awsfirelens, and json-file. For more information about using the awslogs log driver, see Send
 * Amazon ECS logs to CloudWatch in the Amazon Elastic Container Service Developer Guide. For more
 * information about using the awsfirelens log
 */
export const LogDriver = {
  JsonFile: "json-file",
  Syslog: "syslog",
  Journald: "journald",
  Gelf: "gelf",
  Fluentd: "fluentd",
  Awslogs: "awslogs",
  Splunk: "splunk",
  Awsfirelens: "awsfirelens",
} as const;
export type LogDriver = (typeof LogDriver)[keyof typeof LogDriver] | (string & {});

export const logDriverSchema: EnumSchema<LogDriver> = s.enumOf<LogDriver>(LogDriver);
