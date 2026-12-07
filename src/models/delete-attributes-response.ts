import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type DeleteAttributesResponse = {
  /** A list of attribute objects that were successfully deleted from your resource. */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAttributesResponseSchema: Schema<DeleteAttributesResponse> =
  s.object<DeleteAttributesResponse>(
    {
      attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    },
    { additionalProperties: s.json() },
  );
