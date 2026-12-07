import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteCommandRequest = {
  /**
   * The Amazon Resource Name (ARN) or short name of the cluster the task is running in. If you do
   * not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The name of the container to execute the command on. A container name only needs to be
   * specified for tasks containing multiple containers.
   */
  container?: string;
  /** The command to run on the container. */
  command: string;
  /** Use this flag to run your command in interactive mode. */
  interactive: boolean;
  /** The Amazon Resource Name (ARN) or ID of the task the container is part of. */
  task: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeCommandRequestSchema: Schema<ExecuteCommandRequest> = s.object<ExecuteCommandRequest>(
  {
    cluster: s.optional(s.string()),
    container: s.optional(s.string()),
    command: s.string(),
    interactive: s.boolean(),
    task: s.string(),
  },
  { additionalProperties: s.json() },
);
