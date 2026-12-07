import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricConfigurationSchema, type MetricConfiguration } from "./metric-configuration.js";

export type MonitoringConfiguration = {
  /** The list of metric configurations for the service monitoring. */
  metricConfigurations?: MetricConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoringConfigurationSchema: Schema<MonitoringConfiguration> =
  s.object<MonitoringConfiguration>(
    {
      metricConfigurations: s.optional(s.array(s.lazy(() => metricConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
