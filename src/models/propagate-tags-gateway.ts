import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the gateway propagates its tags to the infrastructure it manages. */
export const PropagateTagsGateway = {
  None: "NONE",
  Gateway: "GATEWAY",
} as const;
export type PropagateTagsGateway =
  | (typeof PropagateTagsGateway)[keyof typeof PropagateTagsGateway]
  | (string & {});

export const propagateTagsGatewaySchema: EnumSchema<PropagateTagsGateway> =
  s.enumOf<PropagateTagsGateway>(PropagateTagsGateway);
