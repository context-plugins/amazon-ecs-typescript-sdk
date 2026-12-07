import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterServiceConnectDefaults = {
  /**
   * The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace. When you
   * create a service and don't specify a Service Connect configuration, this namespace is used.
   */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterServiceConnectDefaultsSchema: Schema<ClusterServiceConnectDefaults> =
  s.object<ClusterServiceConnectDefaults>(
    {
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
