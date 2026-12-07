import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonSummarySchema, type DaemonSummary } from "./daemon-summary.js";

export type ListDaemonsResponse = {
  /** The list of daemon summaries. */
  daemonSummariesList?: DaemonSummary[];
  /**
   * The nextToken value to include in a future ListDaemons request. When the results of a
   * ListDaemons request exceed maxResults, this value can be used to retrieve the next page of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonsResponseSchema: Schema<ListDaemonsResponse> = s.object<ListDaemonsResponse>(
  {
    daemonSummariesList: s.optional(s.array(s.lazy(() => daemonSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
