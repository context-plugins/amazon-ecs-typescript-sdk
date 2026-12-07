import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayOperationErrorSchema, type GatewayOperationError } from "./gateway-operation-error.js";

export type GatewayResourceFailure = {
  /**
   * The Amazon Resource Name (ARN) of the resource that failed to update, such as a load balancer
   * ARN.
   */
  arn?: string;
  /** The errors that were encountered while operating on the resource. */
  errors?: GatewayOperationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayResourceFailureSchema: Schema<GatewayResourceFailure> = s.object<GatewayResourceFailure>(
  {
    arn: s.optional(s.string()),
    errors: s.optional(s.array(s.lazy(() => gatewayOperationErrorSchema))),
  },
  { additionalProperties: s.json() },
);
