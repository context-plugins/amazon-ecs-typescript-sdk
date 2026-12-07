import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the service to
   * delete. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /** The name of the service to delete. */
  service: string;
  /**
   * If true, allows you to delete a service even if it wasn't scaled down to zero tasks. It's only
   * necessary to use this if the service uses the REPLICA scheduling strategy.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceRequestSchema: Schema<DeleteServiceRequest> = s.object<DeleteServiceRequest>(
  {
    cluster: s.optional(s.string()),
    service: s.string(),
    force: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
