import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteDaemonResponseSchema,
  type StatusDeleteDaemonResponse,
} from "./status-delete-daemon-response.js";

export type DeleteDaemonResponse = {
  /** The Amazon Resource Name (ARN) of the daemon. */
  daemonArn?: string;
  /**
   * The status of the daemon. After you call DeleteDaemon, the status changes to
   * DELETE_IN_PROGRESS.
   */
  status?: StatusDeleteDaemonResponse;
  /** The Unix timestamp for the time when the daemon was created. */
  createdAt?: Date;
  /** The Unix timestamp for the time when the daemon was last updated. */
  updatedAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the daemon deployment that was triggered by the delete
   * operation. This deployment drains existing daemon tasks from the container instances.
   */
  deploymentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDaemonResponseSchema: Schema<DeleteDaemonResponse> = s.object<DeleteDaemonResponse>(
  {
    daemonArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDeleteDaemonResponseSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    deploymentArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
