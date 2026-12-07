import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDaemonRequest = {
  /** The Amazon Resource Name (ARN) of the daemon to delete. */
  daemonArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDaemonRequestSchema: Schema<DeleteDaemonRequest> = s.object<DeleteDaemonRequest>(
  {
    daemonArn: s.string(),
  },
  { additionalProperties: s.json() },
);
