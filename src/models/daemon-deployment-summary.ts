import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusPendingSchema, type StatusPending } from "./status-pending.js";

export type DaemonDeploymentSummary = {
  /** The Amazon Resource Name (ARN) of the daemon deployment. */
  daemonDeploymentArn?: string;
  /** The Amazon Resource Name (ARN) of the daemon. */
  daemonArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster that hosts the daemon. */
  clusterArn?: string;
  /** The status of the daemon deployment. */
  status?: StatusPending;
  /** Information about why the daemon deployment is in the current status. */
  statusReason?: string;
  /** The ARN of the daemon revision being deployed. */
  targetDaemonRevisionArn?: string;
  /** The time the daemon deployment was created. */
  createdAt?: Date;
  /** The time the daemon deployment started. */
  startedAt?: Date;
  /** The time the daemon deployment stopped. */
  stoppedAt?: Date;
  /** The time the daemon deployment finished. */
  finishedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentSummarySchema: Schema<DaemonDeploymentSummary> =
  s.object<DaemonDeploymentSummary>(
    {
      daemonDeploymentArn: s.optional(s.string()),
      daemonArn: s.optional(s.string()),
      clusterArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusPendingSchema)),
      statusReason: s.optional(s.string()),
      targetDaemonRevisionArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      startedAt: s.optional(s.dateTime()),
      stoppedAt: s.optional(s.dateTime()),
      finishedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
