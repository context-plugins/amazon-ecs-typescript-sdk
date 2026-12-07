import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsExpressGatewayServiceSchema,
  type EcsExpressGatewayService,
} from "./ecs-express-gateway-service.js";

export type DeleteExpressGatewayServiceResponse = {
  service?: EcsExpressGatewayService;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteExpressGatewayServiceResponseSchema: Schema<DeleteExpressGatewayServiceResponse> =
  s.object<DeleteExpressGatewayServiceResponse>(
    {
      service: s.optional(s.lazy(() => ecsExpressGatewayServiceSchema)),
    },
    { additionalProperties: s.json() },
  );
