import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonCapacityProviderSchema, type DaemonCapacityProvider } from "./daemon-capacity-provider.js";

export type DaemonRevisionDetail = {
  /** The Amazon Resource Name (ARN) of the daemon revision. */
  arn?: string;
  /** The capacity providers associated with this daemon revision. */
  capacityProviders?: DaemonCapacityProvider[];
  /** The total number of daemon tasks running for this revision. */
  totalRunningCount?: number;
  /**
   * The total number of instances running without the daemon task for this revision, across all
   * capacity providers. These instances aren't included in totalRunningCount.
   */
  totalWithoutDaemonCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonRevisionDetailSchema: Schema<DaemonRevisionDetail> = s.object<DaemonRevisionDetail>(
  {
    arn: s.optional(s.string()),
    capacityProviders: s.optional(s.array(s.lazy(() => daemonCapacityProviderSchema))),
    totalRunningCount: s.optional(s.int()),
    totalWithoutDaemonCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
