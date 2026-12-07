import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";
import { failureSchema, type Failure } from "./failure.js";

export type DescribeClustersResponse = {
  /** The list of clusters. */
  clusters?: Cluster[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClustersResponseSchema: Schema<DescribeClustersResponse> =
  s.object<DescribeClustersResponse>(
    {
      clusters: s.optional(s.array(s.lazy(() => clusterSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
