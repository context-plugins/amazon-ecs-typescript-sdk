import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteExpressGatewayServiceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the Express service to delete. The ARN uniquely identifies
   * the service within your Amazon Web Services account and region.
   */
  serviceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteExpressGatewayServiceRequestSchema: Schema<DeleteExpressGatewayServiceRequest> =
  s.object<DeleteExpressGatewayServiceRequest>(
    {
      serviceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
