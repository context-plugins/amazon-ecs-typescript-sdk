import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the task definition. */
export const StatusAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StatusAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof StatusAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof StatusAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceTaskDefinitionsApi>(
    StatusAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
