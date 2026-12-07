import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonEc2ContainerServiceDaemonApiSchema,
  type StatusAmazonEc2ContainerServiceDaemonApi,
} from "./status-amazon-ec2-container-service-daemon-api.js";

export type CreateDaemonResponse = {
  /** The Amazon Resource Name (ARN) of the daemon. */
  daemonArn?: string;
  /** The status of the daemon. */
  status?: StatusAmazonEc2ContainerServiceDaemonApi;
  /** The Unix timestamp for the time when the daemon was created. */
  createdAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the initial daemon deployment. This deployment places daemon
   * tasks on each container instance of the specified capacity providers.
   */
  deploymentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDaemonResponseSchema: Schema<CreateDaemonResponse> = s.object<CreateDaemonResponse>(
  {
    daemonArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceDaemonApiSchema)),
    createdAt: s.optional(s.dateTime()),
    deploymentArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
