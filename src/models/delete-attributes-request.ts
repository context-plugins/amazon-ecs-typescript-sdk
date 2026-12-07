import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type DeleteAttributesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to
   * delete attributes. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The attributes to delete from your resource. You can specify up to 10 attributes for each
   * request. For custom attributes, specify the attribute name and target ID, but don't specify the
   * value. If you specify the target ID using the short form, you must also specify the target
   * type.
   */
  attributes: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAttributesRequestSchema: Schema<DeleteAttributesRequest> =
  s.object<DeleteAttributesRequest>(
    {
      cluster: s.optional(s.string()),
      attributes: s.array(s.lazy(() => attributeSchema)),
    },
    { additionalProperties: s.json() },
  );
