import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type PutAttributesResponse = {
  /** The attributes applied to your resource. */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAttributesResponseSchema: Schema<PutAttributesResponse> = s.object<PutAttributesResponse>(
  {
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
  },
  { additionalProperties: s.json() },
);
