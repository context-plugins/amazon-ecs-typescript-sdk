import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updatedExpressGatewayServiceSchema,
  type UpdatedExpressGatewayService,
} from "./updated-express-gateway-service.js";

export type UpdateExpressGatewayServiceResponse = {
  service?: UpdatedExpressGatewayService;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExpressGatewayServiceResponseSchema: Schema<UpdateExpressGatewayServiceResponse> =
  s.object<UpdateExpressGatewayServiceResponse>(
    {
      service: s.optional(s.lazy(() => updatedExpressGatewayServiceSchema)),
    },
    { additionalProperties: s.json() },
  );
