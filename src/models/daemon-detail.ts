import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonRevisionDetailSchema, type DaemonRevisionDetail } from "./daemon-revision-detail.js";
import {
  statusAmazonEc2ContainerServiceDaemonApiSchema,
  type StatusAmazonEc2ContainerServiceDaemonApi,
} from "./status-amazon-ec2-container-service-daemon-api.js";

export type DaemonDetail = {
  /** The Amazon Resource Name (ARN) of the daemon. */
  daemonArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster that the daemon is running in. */
  clusterArn?: string;
  /** The status of the daemon. */
  status?: StatusAmazonEc2ContainerServiceDaemonApi;
  /**
   * The current daemon revision details, including the running task counts per capacity provider.
   */
  currentRevisions?: DaemonRevisionDetail[];
  /** The Amazon Resource Name (ARN) of the most recent daemon deployment. */
  deploymentArn?: string;
  /** The Unix timestamp for the time when the daemon was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the daemon was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonDetailSchema: Schema<DaemonDetail> = s.object<DaemonDetail>(
  {
    daemonArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceDaemonApiSchema)),
    currentRevisions: s.optional(s.array(s.lazy(() => daemonRevisionDetailSchema))),
    deploymentArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
