import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGatewayRequest = {
  /** The name or Amazon Resource Name (ARN) of the gateway to describe. */
  gateway: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayRequestSchema: Schema<DescribeGatewayRequest> = s.object<DescribeGatewayRequest>(
  {
    gateway: s.string(),
  },
  { additionalProperties: s.json() },
);
