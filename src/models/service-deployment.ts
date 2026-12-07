import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentConfigurationSchema, type DeploymentConfiguration } from "./deployment-configuration.js";
import {
  deploymentLifecycleHookDetailSchema,
  type DeploymentLifecycleHookDetail,
} from "./deployment-lifecycle-hook-detail.js";
import {
  lifecycleStageServiceDeploymentSchema,
  type LifecycleStageServiceDeployment,
} from "./lifecycle-stage-service-deployment.js";
import { rollbackSchema, type Rollback } from "./rollback.js";
import { serviceDeploymentAlarmsSchema, type ServiceDeploymentAlarms } from "./service-deployment-alarms.js";
import {
  serviceDeploymentCircuitBreakerSchema,
  type ServiceDeploymentCircuitBreaker,
} from "./service-deployment-circuit-breaker.js";
import { serviceRevisionSummarySchema, type ServiceRevisionSummary } from "./service-revision-summary.js";
import { statusServiceDeploymentSchema, type StatusServiceDeployment } from "./status-service-deployment.js";

export type ServiceDeployment = {
  /** The ARN of the service deployment. */
  serviceDeploymentArn?: string;
  /** The ARN of the service for this service deployment. */
  serviceArn?: string;
  /** The ARN of the cluster that hosts the service. */
  clusterArn?: string;
  /** The time the service deployment was created. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  createdAt?: Date;
  /** The time the service deployment statred. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  startedAt?: Date;
  /** The time the service deployment finished. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  finishedAt?: Date;
  /**
   * The time the service deployment stopped. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. The service
   * deployment stops when any of the following actions happen: A user manually stops the deployment
   * The rollback option is not in use for the failure detection mechanism (the circuit breaker or
   * alarm-based) and the service fails.
   */
  stoppedAt?: Date;
  /**
   * The time that the service deployment was last updated. The format is yyyy-MM-dd
   * HH:mm:ss.SSSSSS.
   */
  updatedAt?: Date;
  /** The currently deployed workload configuration. */
  sourceServiceRevisions?: ServiceRevisionSummary[];
  targetServiceRevision?: ServiceRevisionSummary;
  /** The service deployment state. */
  status?: StatusServiceDeployment;
  /**
   * Information about why the service deployment is in the current status. For example, the circuit
   * breaker detected a failure.
   */
  statusReason?: string;
  /**
   * The current lifecycle stage of the deployment. Possible values include: RECONCILE_SERVICE The
   * reconciliation stage that only happens when you start a new service deployment with more than 1
   * service revision in an ACTIVE state. PRE_SCALE_UP The green service revision has not started.
   * The blue service revision is handling 100% of the production traffic. There is no test traffic.
   * SCALE_UP The stage when the green service revision scales up to 100% and launches new tasks.
   * The green service revision is not serving any traffic at this point. POST_SCALE_UP The green
   * service revision has started. The
   */
  lifecycleStage?: LifecycleStageServiceDeployment;
  /** The details of the lifecycle hooks for the current service deployment. */
  lifecycleHookDetails?: DeploymentLifecycleHookDetail[];
  deploymentConfiguration?: DeploymentConfiguration;
  rollback?: Rollback;
  deploymentCircuitBreaker?: ServiceDeploymentCircuitBreaker;
  alarms?: ServiceDeploymentAlarms;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDeploymentSchema: Schema<ServiceDeployment> = s.object<ServiceDeployment>(
  {
    serviceDeploymentArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    finishedAt: s.optional(s.dateTime()),
    stoppedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    sourceServiceRevisions: s.optional(s.array(s.lazy(() => serviceRevisionSummarySchema))),
    targetServiceRevision: s.optional(s.lazy(() => serviceRevisionSummarySchema)),
    status: s.optional(s.lazy(() => statusServiceDeploymentSchema)),
    statusReason: s.optional(s.string()),
    lifecycleStage: s.optional(s.lazy(() => lifecycleStageServiceDeploymentSchema)),
    lifecycleHookDetails: s.optional(s.array(s.lazy(() => deploymentLifecycleHookDetailSchema))),
    deploymentConfiguration: s.optional(s.lazy(() => deploymentConfigurationSchema)),
    rollback: s.optional(s.lazy(() => rollbackSchema)),
    deploymentCircuitBreaker: s.optional(s.lazy(() => serviceDeploymentCircuitBreakerSchema)),
    alarms: s.optional(s.lazy(() => serviceDeploymentAlarmsSchema)),
  },
  { additionalProperties: s.json() },
);
