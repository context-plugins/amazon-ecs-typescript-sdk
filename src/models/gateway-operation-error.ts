import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayOperationError = {
  /**
   * The IAM-style action identifier of the operation that failed, such as
   * elasticloadbalancing:ModifyLoadBalancerAttributes.
   */
  operation?: string;
  /**
   * The error code returned by the failed operation, passed through from the downstream service,
   * such as AccessDenied.
   */
  code?: string;
  /** The detailed error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayOperationErrorSchema: Schema<GatewayOperationError> = s.object<GatewayOperationError>(
  {
    operation: s.optional(s.string()),
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
