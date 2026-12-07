import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonCircuitBreakerSchema, type DaemonCircuitBreaker } from "./daemon-circuit-breaker.js";
import { daemonDeploymentAlarmsSchema, type DaemonDeploymentAlarms } from "./daemon-deployment-alarms.js";
import {
  daemonDeploymentConfigurationSchema,
  type DaemonDeploymentConfiguration,
} from "./daemon-deployment-configuration.js";
import {
  daemonDeploymentRevisionDetailSchema,
  type DaemonDeploymentRevisionDetail,
} from "./daemon-deployment-revision-detail.js";
import { daemonRollbackSchema, type DaemonRollback } from "./daemon-rollback.js";
import { statusPendingSchema, type StatusPending } from "./status-pending.js";

export type DaemonDeployment = {
  /** The Amazon Resource Name (ARN) of the daemon deployment. */
  daemonDeploymentArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster that hosts the daemon. */
  clusterArn?: string;
  /** The status of the daemon deployment. */
  status?: StatusPending;
  /** Information about why the daemon deployment is in the current status. */
  statusReason?: string;
  targetDaemonRevision?: DaemonDeploymentRevisionDetail;
  /** The currently deployed daemon revisions that are being replaced. */
  sourceDaemonRevisions?: DaemonDeploymentRevisionDetail[];
  circuitBreaker?: DaemonCircuitBreaker;
  alarms?: DaemonDeploymentAlarms;
  rollback?: DaemonRollback;
  deploymentConfiguration?: DaemonDeploymentConfiguration;
  /** The time the daemon deployment was created. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  createdAt?: Date;
  /** The time the daemon deployment started. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  startedAt?: Date;
  /** The time the daemon deployment stopped. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  stoppedAt?: Date;
  /** The time the daemon deployment finished. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  finishedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDeploymentSchema: Schema<DaemonDeployment> = s.object<DaemonDeployment>(
  {
    daemonDeploymentArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusPendingSchema)),
    statusReason: s.optional(s.string()),
    targetDaemonRevision: s.optional(s.lazy(() => daemonDeploymentRevisionDetailSchema)),
    sourceDaemonRevisions: s.optional(s.array(s.lazy(() => daemonDeploymentRevisionDetailSchema))),
    circuitBreaker: s.optional(s.lazy(() => daemonCircuitBreakerSchema)),
    alarms: s.optional(s.lazy(() => daemonDeploymentAlarmsSchema)),
    rollback: s.optional(s.lazy(() => daemonRollbackSchema)),
    deploymentConfiguration: s.optional(s.lazy(() => daemonDeploymentConfigurationSchema)),
    createdAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    stoppedAt: s.optional(s.dateTime()),
    finishedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
