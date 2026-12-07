import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonTaskDefinitionSummarySchema,
  type DaemonTaskDefinitionSummary,
} from "./daemon-task-definition-summary.js";

export type ListDaemonTaskDefinitionsResponse = {
  /** The list of daemon task definition summaries. */
  daemonTaskDefinitions?: DaemonTaskDefinitionSummary[];
  /**
   * The nextToken value to include in a future ListDaemonTaskDefinitions request. When the results
   * of a ListDaemonTaskDefinitions request exceed maxResults, this value can be used to retrieve
   * the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonTaskDefinitionsResponseSchema: Schema<ListDaemonTaskDefinitionsResponse> =
  s.object<ListDaemonTaskDefinitionsResponse>(
    {
      daemonTaskDefinitions: s.optional(s.array(s.lazy(() => daemonTaskDefinitionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
