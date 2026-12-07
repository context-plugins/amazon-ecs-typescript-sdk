import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driverSchema, type Driver } from "./driver.js";

export type LogDriverVolumeConfiguration = {
  /** The log driver whose log files the volume contains. The only supported value is json-file. */
  driver: Driver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logDriverVolumeConfigurationSchema: Schema<LogDriverVolumeConfiguration> =
  s.object<LogDriverVolumeConfiguration>(
    {
      driver: driverSchema,
    },
    { additionalProperties: s.json() },
  );
