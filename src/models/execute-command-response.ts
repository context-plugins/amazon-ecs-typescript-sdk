import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type ExecuteCommandResponse = {
  /** The Amazon Resource Name (ARN) of the cluster. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the container. */
  containerArn?: string;
  /** The name of the container. */
  containerName?: string;
  /**
   * Determines whether the execute command session is running in interactive mode. Amazon ECS only
   * supports initiating interactive sessions, so you must specify true for this value.
   */
  interactive?: boolean;
  session?: Session;
  /** The Amazon Resource Name (ARN) of the task. */
  taskArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeCommandResponseSchema: Schema<ExecuteCommandResponse> = s.object<ExecuteCommandResponse>(
  {
    clusterArn: s.optional(s.string()),
    containerArn: s.optional(s.string()),
    containerName: s.optional(s.string()),
    interactive: s.optional(s.boolean()),
    session: s.optional(s.lazy(() => sessionSchema)),
    taskArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
