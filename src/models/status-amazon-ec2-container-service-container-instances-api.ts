import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The container instance health status. */
export const StatusAmazonEc2ContainerServiceContainerInstancesApi = {
  Ok: "OK",
  Impaired: "IMPAIRED",
  InsufficientData: "INSUFFICIENT_DATA",
  Initializing: "INITIALIZING",
} as const;
export type StatusAmazonEc2ContainerServiceContainerInstancesApi =
  | (typeof StatusAmazonEc2ContainerServiceContainerInstancesApi)[keyof typeof StatusAmazonEc2ContainerServiceContainerInstancesApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceContainerInstancesApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceContainerInstancesApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceContainerInstancesApi>(
    StatusAmazonEc2ContainerServiceContainerInstancesApi,
  );
