import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the target to attach the attribute with. This parameter is required if you use the
 * short form ID for a resource instead of the full ARN.
 */
export const TargetTypeAmazonEc2ContainerServiceAttributeApi = {
  ContainerInstance: "container-instance",
} as const;
export type TargetTypeAmazonEc2ContainerServiceAttributeApi =
  | (typeof TargetTypeAmazonEc2ContainerServiceAttributeApi)[keyof typeof TargetTypeAmazonEc2ContainerServiceAttributeApi]
  | (string & {});

export const targetTypeAmazonEc2ContainerServiceAttributeApiSchema: EnumSchema<TargetTypeAmazonEc2ContainerServiceAttributeApi> =
  s.enumOf<TargetTypeAmazonEc2ContainerServiceAttributeApi>(TargetTypeAmazonEc2ContainerServiceAttributeApi);
