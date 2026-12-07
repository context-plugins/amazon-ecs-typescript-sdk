import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type PutClusterCapacityProvidersResponse = {
  cluster?: Cluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putClusterCapacityProvidersResponseSchema: Schema<PutClusterCapacityProvidersResponse> =
  s.object<PutClusterCapacityProvidersResponse>(
    {
      cluster: s.optional(s.lazy(() => clusterSchema)),
    },
    { additionalProperties: s.json() },
  );
