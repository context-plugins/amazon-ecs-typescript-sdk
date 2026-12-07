import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resourceManagementType type to use when filtering the ListServices results. */
export const ResourceManagementTypeListServicesRequest = {
  Customer: "CUSTOMER",
  Ecs: "ECS",
} as const;
export type ResourceManagementTypeListServicesRequest =
  | (typeof ResourceManagementTypeListServicesRequest)[keyof typeof ResourceManagementTypeListServicesRequest]
  | (string & {});

export const resourceManagementTypeListServicesRequestSchema: EnumSchema<ResourceManagementTypeListServicesRequest> =
  s.enumOf<ResourceManagementTypeListServicesRequest>(ResourceManagementTypeListServicesRequest);
