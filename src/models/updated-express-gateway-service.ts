import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expressGatewayServiceConfigurationSchema,
  type ExpressGatewayServiceConfiguration,
} from "./express-gateway-service-configuration.js";
import {
  expressGatewayServiceStatusSchema,
  type ExpressGatewayServiceStatus,
} from "./express-gateway-service-status.js";

export type UpdatedExpressGatewayService = {
  /** The ARN of the Express service that is being updated. */
  serviceArn?: string;
  /** The cluster associated with the Express service that is being updated. */
  cluster?: string;
  /** The name of the Express service that is being updated. */
  serviceName?: string;
  status?: ExpressGatewayServiceStatus;
  targetConfiguration?: ExpressGatewayServiceConfiguration;
  /** The Unix timestamp for when the Express service that is being updated was created. */
  createdAt?: Date;
  /**
   * The Unix timestamp for when the Express service that is being updated was most recently
   * updated.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedExpressGatewayServiceSchema: Schema<UpdatedExpressGatewayService> =
  s.object<UpdatedExpressGatewayService>(
    {
      serviceArn: s.optional(s.string()),
      cluster: s.optional(s.string()),
      serviceName: s.optional(s.string()),
      status: s.optional(s.lazy(() => expressGatewayServiceStatusSchema)),
      targetConfiguration: s.optional(s.lazy(() => expressGatewayServiceConfigurationSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
