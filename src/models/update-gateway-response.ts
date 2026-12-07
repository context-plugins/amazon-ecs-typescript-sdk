import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateGatewayResponseSchema,
  type StatusUpdateGatewayResponse,
} from "./status-update-gateway-response.js";

export type UpdateGatewayResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The name of the gateway. */
  name?: string;
  /**
   * The status of the gateway. After a successful update request, the status is UPDATE_IN_PROGRESS.
   */
  status?: StatusUpdateGatewayResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayResponseSchema: Schema<UpdateGatewayResponse> = s.object<UpdateGatewayResponse>(
  {
    gatewayArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUpdateGatewayResponseSchema)),
  },
  { additionalProperties: s.json() },
);
