import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCapacityProviderRequest = {
  /** The short name or full Amazon Resource Name (ARN) of the capacity provider to delete. */
  capacityProvider: string;
  /**
   * The name of the cluster that contains the capacity provider to delete. Managed instances
   * capacity providers are cluster-scoped and can only be deleted from their associated cluster.
   */
  cluster?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapacityProviderRequestSchema: Schema<DeleteCapacityProviderRequest> =
  s.object<DeleteCapacityProviderRequest>(
    {
      capacityProvider: s.string(),
      cluster: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
