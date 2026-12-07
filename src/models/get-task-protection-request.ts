import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTaskProtectionRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task sets exist in.
   */
  cluster: string;
  /** A list of up to 100 task IDs or full ARN entries. */
  tasks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaskProtectionRequestSchema: Schema<GetTaskProtectionRequest> =
  s.object<GetTaskProtectionRequest>(
    {
      cluster: s.string(),
      tasks: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
