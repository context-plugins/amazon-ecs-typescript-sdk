import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGatewayRequest = {
  /** The name or Amazon Resource Name (ARN) of the gateway to delete. */
  gateway: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGatewayRequestSchema: Schema<DeleteGatewayRequest> = s.object<DeleteGatewayRequest>(
  {
    gateway: s.string(),
  },
  { additionalProperties: s.json() },
);
