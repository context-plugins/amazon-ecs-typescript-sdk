import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type PutAttributesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that contains the resource to
   * apply attributes. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The attributes to apply to your resource. You can specify up to 10 custom attributes for each
   * resource. You can specify up to 10 attributes in a single call.
   */
  attributes: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAttributesRequestSchema: Schema<PutAttributesRequest> = s.object<PutAttributesRequest>(
  {
    cluster: s.optional(s.string()),
    attributes: s.array(s.lazy(() => attributeSchema)),
  },
  { additionalProperties: s.json() },
);
