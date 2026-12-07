import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the gateway to the infrastructure that the gateway
 * manages. If you don't specify a value, the gateway's existing setting is unchanged.
 */
export const PropagateTagsUpdateGatewayRequest = {
  None: "NONE",
  Gateway: "GATEWAY",
} as const;
export type PropagateTagsUpdateGatewayRequest =
  | (typeof PropagateTagsUpdateGatewayRequest)[keyof typeof PropagateTagsUpdateGatewayRequest]
  | (string & {});

export const propagateTagsUpdateGatewayRequestSchema: EnumSchema<PropagateTagsUpdateGatewayRequest> =
  s.enumOf<PropagateTagsUpdateGatewayRequest>(PropagateTagsUpdateGatewayRequest);
