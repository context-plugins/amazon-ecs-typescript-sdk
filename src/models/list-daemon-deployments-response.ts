import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonDeploymentSummarySchema, type DaemonDeploymentSummary } from "./daemon-deployment-summary.js";

export type ListDaemonDeploymentsResponse = {
  /**
   * The nextToken value to include in a future ListDaemonDeployments request. When the results of a
   * ListDaemonDeployments request exceed maxResults, this value can be used to retrieve the next
   * page of results.
   */
  nextToken?: string;
  /** The list of daemon deployment summaries. */
  daemonDeployments?: DaemonDeploymentSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonDeploymentsResponseSchema: Schema<ListDaemonDeploymentsResponse> =
  s.object<ListDaemonDeploymentsResponse>(
    {
      nextToken: s.optional(s.string()),
      daemonDeployments: s.optional(s.array(s.lazy(() => daemonDeploymentSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
