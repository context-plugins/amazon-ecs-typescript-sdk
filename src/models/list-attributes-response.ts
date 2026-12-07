import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type ListAttributesResponse = {
  /** A list of attribute objects that meet the criteria of the request. */
  attributes?: Attribute[];
  /**
   * The nextToken value to include in a future ListAttributes request. When the results of a
   * ListAttributes request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttributesResponseSchema: Schema<ListAttributesResponse> = s.object<ListAttributesResponse>(
  {
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
