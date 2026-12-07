import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the daemon task definition. The valid values are ACTIVE, DELETE_IN_PROGRESS, and
 * DELETED.
 */
export const StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi = {
  Active: "ACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Deleted: "DELETED",
} as const;
export type StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi =
  | (typeof StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi)[keyof typeof StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi>(
    StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
  );
