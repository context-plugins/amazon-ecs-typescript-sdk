import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the daemon. */
export const StatusAmazonEc2ContainerServiceDaemonApi = {
  Active: "ACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StatusAmazonEc2ContainerServiceDaemonApi =
  | (typeof StatusAmazonEc2ContainerServiceDaemonApi)[keyof typeof StatusAmazonEc2ContainerServiceDaemonApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceDaemonApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceDaemonApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceDaemonApi>(StatusAmazonEc2ContainerServiceDaemonApi);
