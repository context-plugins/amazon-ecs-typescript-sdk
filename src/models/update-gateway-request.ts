import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propagateTagsUpdateGatewayRequestSchema,
  type PropagateTagsUpdateGatewayRequest,
} from "./propagate-tags-update-gateway-request.js";
import {
  updateGatewayConfigurationSchema,
  type UpdateGatewayConfiguration,
} from "./update-gateway-configuration.js";

export type UpdateGatewayRequest = {
  /** The name or Amazon Resource Name (ARN) of the gateway to update. */
  gateway: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that the gateway assumes to manage
   * infrastructure on your behalf.
   */
  infrastructureRoleArn?: string;
  /**
   * Specifies whether to enable deletion protection for the gateway. When enabled, the gateway
   * can't be deleted.
   */
  deletionProtection?: boolean;
  /** Exactly one member is set. */
  configuration?: UpdateGatewayConfiguration;
  /**
   * Specifies whether to propagate the tags from the gateway to the infrastructure that the gateway
   * manages. If you don't specify a value, the gateway's existing setting is unchanged.
   */
  propagateTags?: PropagateTagsUpdateGatewayRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayRequestSchema: Schema<UpdateGatewayRequest> = s.object<UpdateGatewayRequest>(
  {
    gateway: s.string(),
    infrastructureRoleArn: s.optional(s.string()),
    deletionProtection: s.optional(s.boolean()),
    configuration: s.optional(s.lazy(() => updateGatewayConfigurationSchema)),
    propagateTags: s.optional(s.lazy(() => propagateTagsUpdateGatewayRequestSchema)),
  },
  { additionalProperties: s.json() },
);
