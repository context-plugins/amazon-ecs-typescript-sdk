import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAmazonEc2ContainerServiceClustersApiSchema,
  type NameAmazonEc2ContainerServiceClustersApi,
} from "./name-amazon-ec2-container-service-clusters-api.js";

export type ClusterSetting = {
  /** The name of the cluster setting. The value is containerInsights. */
  name?: NameAmazonEc2ContainerServiceClustersApi;
  /**
   * The value to set for the cluster setting. The supported values are enhanced, enabled, and
   * disabled. To use Container Insights with enhanced observability, set the containerInsights
   * account setting to enhanced. To use Container Insights, set the containerInsights account
   * setting to enabled. If a cluster value is specified, it will override the containerInsights
   * value set with PutAccountSetting or PutAccountSettingDefault.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterSettingSchema: Schema<ClusterSetting> = s.object<ClusterSetting>(
  {
    name: s.optional(s.lazy(() => nameAmazonEc2ContainerServiceClustersApiSchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
