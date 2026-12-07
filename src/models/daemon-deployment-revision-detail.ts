import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonDeploymentCapacityProviderSchema,
  type DaemonDeploymentCapacityProvider,
} from "./daemon-deployment-capacity-provider.js";

export type DaemonDeploymentRevisionDetail = {
  /** The Amazon Resource Name (ARN) of the daemon revision. */
  arn?: string;
  /** The capacity providers associated with this daemon revision during the deployment. */
  capacityProviders?: DaemonDeploymentCapacityProvider[];
  /** The total number of instances running daemon tasks for this revision. */
  totalRunningInstanceCount?: number;
  /**
   * The total number of instances running without the daemon task for this revision, across all
   * capacity providers. These instances aren't included in totalRunningInstanceCount.
   */
  totalWithoutDaemonInstanceCount?: number;
  /** The total number of instances being drained for this revision during the deployment. */
  totalDrainingInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentRevisionDetailSchema: Schema<DaemonDeploymentRevisionDetail> =
  s.object<DaemonDeploymentRevisionDetail>(
    {
      arn: s.optional(s.string()),
      capacityProviders: s.optional(s.array(s.lazy(() => daemonDeploymentCapacityProviderSchema))),
      totalRunningInstanceCount: s.optional(s.int()),
      totalWithoutDaemonInstanceCount: s.optional(s.int()),
      totalDrainingInstanceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
