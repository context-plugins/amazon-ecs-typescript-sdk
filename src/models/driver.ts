import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log driver whose log files the volume contains. The only supported value is json-file. */
export const Driver = {
  JsonFile: "json-file",
  Syslog: "syslog",
  Journald: "journald",
  Gelf: "gelf",
  Fluentd: "fluentd",
  Awslogs: "awslogs",
  Splunk: "splunk",
  Awsfirelens: "awsfirelens",
} as const;
export type Driver = (typeof Driver)[keyof typeof Driver] | (string & {});

export const driverSchema: EnumSchema<Driver> = s.enumOf<Driver>(Driver);
