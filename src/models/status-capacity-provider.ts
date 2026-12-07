import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the capacity provider. Only capacity providers in an ACTIVE state can be
 * used in a cluster. When a capacity provider is successfully deleted, it has an INACTIVE status.
 */
export const StatusCapacityProvider = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Inactive: "INACTIVE",
} as const;
export type StatusCapacityProvider =
  | (typeof StatusCapacityProvider)[keyof typeof StatusCapacityProvider]
  | (string & {});

export const statusCapacityProviderSchema: EnumSchema<StatusCapacityProvider> =
  s.enumOf<StatusCapacityProvider>(StatusCapacityProvider);
