import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type GatewayRouteSummary = {
  /** The Amazon Resource Name (ARN) of the gateway route. */
  gatewayRouteArn?: string;
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the service. */
  serviceArn?: string;
  /** The task definition container port name that the route targets on the service. */
  serviceContainerPortName?: string;
  /** The status of the gateway route. */
  status?: StatusActive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayRouteSummarySchema: Schema<GatewayRouteSummary> = s.object<GatewayRouteSummary>(
  {
    gatewayRouteArn: s.optional(s.string()),
    gatewayArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    serviceContainerPortName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusActiveSchema)),
  },
  { additionalProperties: s.json() },
);
