import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSettingSchema, type ClusterSetting } from "./cluster-setting.js";

export type UpdateClusterSettingsRequest = {
  /** The name of the cluster to modify the settings for. */
  cluster: string;
  /**
   * The setting to use by default for a cluster. This parameter is used to turn on CloudWatch
   * Container Insights for a cluster. If this value is specified, it overrides the
   * containerInsights value set with PutAccountSetting or PutAccountSettingDefault. Currently, if
   * you delete an existing cluster that does not have Container Insights turned on, and then create
   * a new cluster with the same name with Container Insights tuned on, Container Insights will not
   * actually be turned on. If you want to preserve the same name for your existing cluster and turn
   * on Container Insights, you must wait 7 days before
   */
  settings: ClusterSetting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateClusterSettingsRequestSchema: Schema<UpdateClusterSettingsRequest> =
  s.object<UpdateClusterSettingsRequest>(
    {
      cluster: s.string(),
      settings: s.array(s.lazy(() => clusterSettingSchema)),
    },
    { additionalProperties: s.json() },
  );
