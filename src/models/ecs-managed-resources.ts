import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayConnectionSchema, type GatewayConnection } from "./gateway-connection.js";
import { managedAutoScalingSchema, type ManagedAutoScaling } from "./managed-auto-scaling.js";
import { managedIngressPathSchema, type ManagedIngressPath } from "./managed-ingress-path.js";
import { managedLogGroupSchema, type ManagedLogGroup } from "./managed-log-group.js";
import { managedMetricAlarmSchema, type ManagedMetricAlarm } from "./managed-metric-alarm.js";
import { managedSecurityGroupSchema, type ManagedSecurityGroup } from "./managed-security-group.js";

export type EcsManagedResources = {
  /** The ingress paths and endpoints for the Express service. */
  ingressPaths?: ManagedIngressPath[];
  autoScaling?: ManagedAutoScaling;
  /** The CloudWatch metric alarms associated with the Express service. */
  metricAlarms?: ManagedMetricAlarm[];
  /** The security groups managed by the Express service. */
  serviceSecurityGroups?: ManagedSecurityGroup[];
  /** The log groups managed by the Express service. */
  logGroups?: ManagedLogGroup[];
  /**
   * The gateway-managed connections for the service revision, including the gateway routes and
   * infrastructure that a gateway created for the service's connector.
   */
  gatewayConnections?: GatewayConnection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsManagedResourcesSchema: Schema<EcsManagedResources> = s.object<EcsManagedResources>(
  {
    ingressPaths: s.optional(s.array(s.lazy(() => managedIngressPathSchema))),
    autoScaling: s.optional(s.lazy(() => managedAutoScalingSchema)),
    metricAlarms: s.optional(s.array(s.lazy(() => managedMetricAlarmSchema))),
    serviceSecurityGroups: s.optional(s.array(s.lazy(() => managedSecurityGroupSchema))),
    logGroups: s.optional(s.array(s.lazy(() => managedLogGroupSchema))),
    gatewayConnections: s.optional(s.array(s.lazy(() => gatewayConnectionSchema))),
  },
  { additionalProperties: s.json() },
);
