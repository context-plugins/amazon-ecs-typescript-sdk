import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGatewayRouteRequest = {
  /** The Amazon Resource Name (ARN) of the gateway route to describe. */
  gatewayRouteArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayRouteRequestSchema: Schema<DescribeGatewayRouteRequest> =
  s.object<DescribeGatewayRouteRequest>(
    {
      gatewayRouteArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
