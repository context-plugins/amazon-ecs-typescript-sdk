import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonEc2ContainerServiceDaemonApiSchema,
  type StatusAmazonEc2ContainerServiceDaemonApi,
} from "./status-amazon-ec2-container-service-daemon-api.js";

export type DaemonSummary = {
  /** The Amazon Resource Name (ARN) of the daemon. */
  daemonArn?: string;
  /** The status of the daemon. */
  status?: StatusAmazonEc2ContainerServiceDaemonApi;
  /** The Unix timestamp for the time when the daemon was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the daemon was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonSummarySchema: Schema<DaemonSummary> = s.object<DaemonSummary>(
  {
    daemonArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceDaemonApiSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
