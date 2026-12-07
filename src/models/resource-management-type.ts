import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies whether an ECS Service is an Express Service managed by ECS, or managed by the
 * customer. The valid values are ECS and CUSTOMER
 */
export const ResourceManagementType = {
  Customer: "CUSTOMER",
  Ecs: "ECS",
} as const;
export type ResourceManagementType =
  | (typeof ResourceManagementType)[keyof typeof ResourceManagementType]
  | (string & {});

export const resourceManagementTypeSchema: EnumSchema<ResourceManagementType> =
  s.enumOf<ResourceManagementType>(ResourceManagementType);
