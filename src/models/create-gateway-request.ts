import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayConfigurationSchema, type GatewayConfiguration } from "./gateway-configuration.js";
import {
  propagateTagsAmazonEc2ContainerServiceGatewayApiSchema,
  type PropagateTagsAmazonEc2ContainerServiceGatewayApi,
} from "./propagate-tags-amazon-ec2-container-service-gateway-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateGatewayRequest = {
  /**
   * The name for the gateway. The name must be unique within your account and can be up to 255
   * characters.
   */
  name: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the gateway assumes to create and manage
   * infrastructure on your behalf.
   */
  infrastructureRoleArn: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If this token matches a previous request, the service ignores the request,
   * but does not return an error.
   */
  clientToken?: string;
  /**
   * Specifies whether to enable deletion protection for the gateway. When enabled, the gateway
   * can't be deleted, and the gateway propagates this setting to the load balancers it manages. The
   * default is true.
   */
  deletionProtection?: boolean;
  /** Exactly one member is set. */
  configuration: GatewayConfiguration;
  /**
   * The metadata that you apply to the gateway to help you categorize and organize it. Each tag
   * consists of a key and an optional value. Depending on propagateTags, these tags can be applied
   * to the infrastructure the gateway manages.
   */
  tags?: Tag[];
  /**
   * Specifies whether to propagate the tags from the gateway to the infrastructure that the gateway
   * manages. The default is GATEWAY.
   */
  propagateTags?: PropagateTagsAmazonEc2ContainerServiceGatewayApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGatewayRequestSchema: Schema<CreateGatewayRequest> = s.object<CreateGatewayRequest>(
  {
    name: s.string(),
    infrastructureRoleArn: s.string(),
    clientToken: s.optional(s.string()),
    deletionProtection: s.optional(s.boolean()),
    configuration: gatewayConfigurationSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    propagateTags: s.optional(s.lazy(() => propagateTagsAmazonEc2ContainerServiceGatewayApiSchema)),
  },
  { additionalProperties: s.json() },
);
