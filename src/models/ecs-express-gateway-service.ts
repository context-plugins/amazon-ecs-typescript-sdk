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
import { tagSchema, type Tag } from "./tag.js";

export type EcsExpressGatewayService = {
  /** The short name or full ARN of the cluster that hosts the Express service. */
  cluster?: string;
  /** The name of the Express service. */
  serviceName?: string;
  /** The ARN that identifies the Express service. */
  serviceArn?: string;
  /**
   * The ARN of the infrastructure role that manages Amazon Web Services resources for the Express
   * service.
   */
  infrastructureRoleArn?: string;
  status?: ExpressGatewayServiceStatus;
  /** The current deployment configuration for the Express service. */
  currentDeployment?: string;
  /** The list of active service configurations for the Express service. */
  activeConfigurations?: ExpressGatewayServiceConfiguration[];
  /** The metadata applied to the Express service. */
  tags?: Tag[];
  /** The Unix timestamp for when the Express service was created. */
  createdAt?: Date;
  /** The Unix timestamp for when the Express service was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsExpressGatewayServiceSchema: Schema<EcsExpressGatewayService> =
  s.object<EcsExpressGatewayService>(
    {
      cluster: s.optional(s.string()),
      serviceName: s.optional(s.string()),
      serviceArn: s.optional(s.string()),
      infrastructureRoleArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => expressGatewayServiceStatusSchema)),
      currentDeployment: s.optional(s.string()),
      activeConfigurations: s.optional(s.array(s.lazy(() => expressGatewayServiceConfigurationSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
