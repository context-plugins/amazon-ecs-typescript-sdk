import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The capacity option type. This determines whether Amazon ECS launches On-Demand, Spot or Capacity
 * Reservation Instances for your managed instance capacity provider. Valid values are: ON_DEMAND -
 * Launches standard On-Demand Instances. On-Demand Instances provide predictable pricing and
 * availability. SPOT - Launches Spot Instances that use spare Amazon EC2 capacity at reduced cost.
 * Spot Instances can be interrupted by Amazon EC2 with a two-minute notification when the capacity
 * is needed back. RESERVED - Launches Instances using Amazon EC2 Capacity Reservations. Capacity
 * Reservations allow you to
 */
export const CapacityOptionType = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
  Reserved: "RESERVED",
} as const;
export type CapacityOptionType = (typeof CapacityOptionType)[keyof typeof CapacityOptionType] | (string & {});

export const capacityOptionTypeSchema: EnumSchema<CapacityOptionType> =
  s.enumOf<CapacityOptionType>(CapacityOptionType);
