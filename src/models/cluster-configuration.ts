import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executeCommandConfigurationSchema,
  type ExecuteCommandConfiguration,
} from "./execute-command-configuration.js";
import {
  managedStorageConfigurationSchema,
  type ManagedStorageConfiguration,
} from "./managed-storage-configuration.js";

export type ClusterConfiguration = {
  executeCommandConfiguration?: ExecuteCommandConfiguration;
  managedStorageConfiguration?: ManagedStorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterConfigurationSchema: Schema<ClusterConfiguration> = s.object<ClusterConfiguration>(
  {
    executeCommandConfiguration: s.optional(s.lazy(() => executeCommandConfigurationSchema)),
    managedStorageConfiguration: s.optional(s.lazy(() => managedStorageConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
