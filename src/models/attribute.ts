import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTypeAmazonEc2ContainerServiceAttributeApiSchema,
  type TargetTypeAmazonEc2ContainerServiceAttributeApi,
} from "./target-type-amazon-ec2-container-service-attribute-api.js";

export type Attribute = {
  /**
   * The name of the attribute. The name must contain between 1 and 128 characters. The name may
   * contain letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), forward
   * slashes (/), back slashes (\), or periods (.).
   */
  name: string;
  /**
   * The value of the attribute. The value must contain between 1 and 128 characters. It can contain
   * letters (uppercase and lowercase), numbers, hyphens (-), underscores (_), periods (.), at signs
   * (@), forward slashes (/), back slashes (\), colons (:), or spaces. The value can't start or end
   * with a space.
   */
  value?: string;
  /**
   * The type of the target to attach the attribute with. This parameter is required if you use the
   * short form ID for a resource instead of the full ARN.
   */
  targetType?: TargetTypeAmazonEc2ContainerServiceAttributeApi;
  /**
   * The ID of the target. You can specify the short form ID for a resource or the full Amazon
   * Resource Name (ARN).
   */
  targetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSchema: Schema<Attribute> = s.object<Attribute>(
  {
    name: s.string(),
    value: s.optional(s.string()),
    targetType: s.optional(s.lazy(() => targetTypeAmazonEc2ContainerServiceAttributeApiSchema)),
    targetId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
