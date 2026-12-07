import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteGatewayResponseSchema,
  type StatusDeleteGatewayResponse,
} from "./status-delete-gateway-response.js";

export type DeleteGatewayResponse = {
  /** The Amazon Resource Name (ARN) of the deleted gateway. */
  gatewayArn?: string;
  /** The name of the deleted gateway. */
  name?: string;
  /** The status of the gateway. After a successful delete, the status is DELETED. */
  status?: StatusDeleteGatewayResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayResponseSchema: Schema<DeleteGatewayResponse> = s.object<DeleteGatewayResponse>(
  {
    gatewayArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDeleteGatewayResponseSchema)),
  },
  { additionalProperties: s.json() },
);
