import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayRouteSchema, type GatewayRoute } from "./gateway-route.js";

export type DescribeGatewayRouteResponse = {
  gatewayRoute?: GatewayRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayRouteResponseSchema: Schema<DescribeGatewayRouteResponse> =
  s.object<DescribeGatewayRouteResponse>(
    {
      gatewayRoute: s.optional(s.lazy(() => gatewayRouteSchema)),
    },
    { additionalProperties: s.json() },
  );
