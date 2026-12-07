import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeAmazonEc2ContainerServiceGatewayApiSchema,
  type AccessTypeAmazonEc2ContainerServiceGatewayApi,
} from "./access-type-amazon-ec2-container-service-gateway-api.js";
import {
  describeGatewayConfigurationSchema,
  type DescribeGatewayConfiguration,
} from "./describe-gateway-configuration.js";
import { gatewayResourceFailureSchema, type GatewayResourceFailure } from "./gateway-resource-failure.js";
import { propagateTagsGatewaySchema, type PropagateTagsGateway } from "./propagate-tags-gateway.js";
import { statusUpdateinprogressSchema, type StatusUpdateinprogress } from "./status-updateinprogress.js";
import { tagSchema, type Tag } from "./tag.js";

export type Gateway = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The name of the gateway. */
  name?: string;
  /** The status of the gateway. */
  status?: StatusUpdateinprogress;
  /**
   * A human-readable explanation of the current status. This value is populated when the gateway is
   * in a failure state, such as UPDATE_FAILED.
   */
  statusReason?: string;
  /**
   * The per-resource failure details for asynchronous gateway processes, such as an UpdateGateway
   * operation that couldn't update every load balancer.
   */
  failures?: GatewayResourceFailure[];
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the gateway uses to manage infrastructure
   * on your behalf.
   */
  infrastructureRoleArn?: string;
  /** Specifies whether deletion protection is enabled for the gateway. */
  deletionProtection?: boolean;
  /** Exactly one member is set. */
  configuration?: DescribeGatewayConfiguration;
  /**
   * Specifies whether the gateway is publicly accessible (PUBLIC) or private (PRIVATE). The gateway
   * derives this value from its scheme when you create the gateway, and the value is immutable.
   */
  accessType?: AccessTypeAmazonEc2ContainerServiceGatewayApi;
  /** Specifies whether the gateway propagates its tags to the infrastructure it manages. */
  propagateTags?: PropagateTagsGateway;
  /** The metadata applied to the gateway. Each tag consists of a key and an optional value. */
  tags?: Tag[];
  /** The Unix timestamp for the time when the gateway was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the gateway was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaySchema: Schema<Gateway> = s.object<Gateway>(
  {
    gatewayArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUpdateinprogressSchema)),
    statusReason: s.optional(s.string()),
    failures: s.optional(s.array(s.lazy(() => gatewayResourceFailureSchema))),
    infrastructureRoleArn: s.optional(s.string()),
    deletionProtection: s.optional(s.boolean()),
    configuration: s.optional(s.lazy(() => describeGatewayConfigurationSchema)),
    accessType: s.optional(s.lazy(() => accessTypeAmazonEc2ContainerServiceGatewayApiSchema)),
    propagateTags: s.optional(s.lazy(() => propagateTagsGatewaySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
