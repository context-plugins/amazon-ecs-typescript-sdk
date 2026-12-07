import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateServicePrimaryTaskSetRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service that
   * the task set exists in.
   */
  cluster: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the service that the task set exists in.
   */
  service: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the task set to set as the primary task
   * set in the deployment.
   */
  primaryTaskSet: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServicePrimaryTaskSetRequestSchema: Schema<UpdateServicePrimaryTaskSetRequest> =
  s.object<UpdateServicePrimaryTaskSetRequest>(
    {
      cluster: s.string(),
      service: s.string(),
      primaryTaskSet: s.string(),
    },
    { additionalProperties: s.json() },
  );
