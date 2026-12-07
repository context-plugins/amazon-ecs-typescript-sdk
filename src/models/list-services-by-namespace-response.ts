import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListServicesByNamespaceResponse = {
  /**
   * The list of full ARN entries for each service that's associated with the specified namespace.
   */
  serviceArns?: string[];
  /**
   * The nextToken value to include in a future ListServicesByNamespace request. When the results of
   * a ListServicesByNamespace request exceed maxResults, this value can be used to retrieve the
   * next page of results. When there are no more results to return, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesByNamespaceResponseSchema: Schema<ListServicesByNamespaceResponse> =
  s.object<ListServicesByNamespaceResponse>(
    {
      serviceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
