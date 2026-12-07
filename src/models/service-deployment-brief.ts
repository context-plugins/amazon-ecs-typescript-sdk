import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusServiceDeploymentBriefSchema,
  type StatusServiceDeploymentBrief,
} from "./status-service-deployment-brief.js";

export type ServiceDeploymentBrief = {
  /** The ARN of the service deployment. */
  serviceDeploymentArn?: string;
  /** The ARN of the service for this service deployment. */
  serviceArn?: string;
  /** The ARN of the cluster that hosts the service. */
  clusterArn?: string;
  /** The time that the service deployment statred. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  startedAt?: Date;
  /** The time that the service deployment was created. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  createdAt?: Date;
  /** The time that the service deployment completed. The format is yyyy-MM-dd HH:mm:ss.SSSSSS. */
  finishedAt?: Date;
  /** The ARN of the service revision being deplyed. */
  targetServiceRevisionArn?: string;
  /** The status of the service deployment */
  status?: StatusServiceDeploymentBrief;
  /**
   * Information about why the service deployment is in the current status. For example, the circuit
   * breaker detected a deployment failure.
   */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceDeploymentBriefSchema: Schema<ServiceDeploymentBrief> = s.object<ServiceDeploymentBrief>(
  {
    serviceDeploymentArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    finishedAt: s.optional(s.dateTime()),
    targetServiceRevisionArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusServiceDeploymentBriefSchema)),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
