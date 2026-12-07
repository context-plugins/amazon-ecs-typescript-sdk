import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to use Availability Zone rebalancing for the service. For more information, see
 * Balancing an Amazon ECS service across Availability Zones in the Amazon Elastic Container Service
 * Developer Guide . The default behavior of AvailabilityZoneRebalancing differs between create and
 * update requests: For create service requests, when no value is specified for
 * AvailabilityZoneRebalancing, Amazon ECS defaults the value to ENABLED. For update service
 * requests, when no value is specified for AvailabilityZoneRebalancing, Amazon ECS defaults to the
 * existing service’s AvailabilityZoneRebalanc
 */
export const AvailabilityZoneRebalancing = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AvailabilityZoneRebalancing =
  | (typeof AvailabilityZoneRebalancing)[keyof typeof AvailabilityZoneRebalancing]
  | (string & {});

export const availabilityZoneRebalancingSchema: EnumSchema<AvailabilityZoneRebalancing> =
  s.enumOf<AvailabilityZoneRebalancing>(AvailabilityZoneRebalancing);
