import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scaleSchema, type Scale } from "./scale.js";

export type UpdateTaskSetRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task set is found in.
   */
  cluster: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the service that the task set is found in.
   */
  service: string;
  /** The short name or full Amazon Resource Name (ARN) of the task set to update. */
  taskSet: string;
  scale: Scale;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTaskSetRequestSchema: Schema<UpdateTaskSetRequest> = s.object<UpdateTaskSetRequest>(
  {
    cluster: s.string(),
    service: s.string(),
    taskSet: s.string(),
    scale: scaleSchema,
  },
  { additionalProperties: s.json() },
);
