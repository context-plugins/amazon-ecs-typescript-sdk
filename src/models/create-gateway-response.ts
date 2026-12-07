import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCreateGatewayResponseSchema,
  type StatusCreateGatewayResponse,
} from "./status-create-gateway-response.js";

export type CreateGatewayResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The name of the gateway. */
  name?: string;
  /** The status of the gateway. A newly created gateway is always ACTIVE. */
  status?: StatusCreateGatewayResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGatewayResponseSchema: Schema<CreateGatewayResponse> = s.object<CreateGatewayResponse>(
  {
    gatewayArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusCreateGatewayResponseSchema)),
  },
  { additionalProperties: s.json() },
);
