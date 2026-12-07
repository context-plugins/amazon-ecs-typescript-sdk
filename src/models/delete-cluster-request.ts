import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteClusterRequest = {
  /** The short name or full Amazon Resource Name (ARN) of the cluster to delete. */
  cluster: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClusterRequestSchema: Schema<DeleteClusterRequest> = s.object<DeleteClusterRequest>(
  {
    cluster: s.string(),
  },
  { additionalProperties: s.json() },
);
