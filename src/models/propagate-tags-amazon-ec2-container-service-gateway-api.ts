import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the gateway to the infrastructure that the gateway
 * manages. The default is GATEWAY.
 */
export const PropagateTagsAmazonEc2ContainerServiceGatewayApi = {
  None: "NONE",
  Gateway: "GATEWAY",
} as const;
export type PropagateTagsAmazonEc2ContainerServiceGatewayApi =
  | (typeof PropagateTagsAmazonEc2ContainerServiceGatewayApi)[keyof typeof PropagateTagsAmazonEc2ContainerServiceGatewayApi]
  | (string & {});

export const propagateTagsAmazonEc2ContainerServiceGatewayApiSchema: EnumSchema<PropagateTagsAmazonEc2ContainerServiceGatewayApi> =
  s.enumOf<PropagateTagsAmazonEc2ContainerServiceGatewayApi>(
    PropagateTagsAmazonEc2ContainerServiceGatewayApi,
  );
