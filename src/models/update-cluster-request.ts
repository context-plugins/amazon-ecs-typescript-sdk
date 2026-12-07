import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterConfigurationSchema, type ClusterConfiguration } from "./cluster-configuration.js";
import {
  clusterServiceConnectDefaultsRequestSchema,
  type ClusterServiceConnectDefaultsRequest,
} from "./cluster-service-connect-defaults-request.js";
import { clusterSettingSchema, type ClusterSetting } from "./cluster-setting.js";

export type UpdateClusterRequest = {
  /** The name of the cluster to modify the settings for. */
  cluster: string;
  /** The cluster settings for your cluster. */
  settings?: ClusterSetting[];
  configuration?: ClusterConfiguration;
  serviceConnectDefaults?: ClusterServiceConnectDefaultsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateClusterRequestSchema: Schema<UpdateClusterRequest> = s.object<UpdateClusterRequest>(
  {
    cluster: s.string(),
    settings: s.optional(s.array(s.lazy(() => clusterSettingSchema))),
    configuration: s.optional(s.lazy(() => clusterConfigurationSchema)),
    serviceConnectDefaults: s.optional(s.lazy(() => clusterServiceConnectDefaultsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
