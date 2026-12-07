import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the load balancer. */
export const StatusManagedLoadBalancer = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedLoadBalancer =
  | (typeof StatusManagedLoadBalancer)[keyof typeof StatusManagedLoadBalancer]
  | (string & {});

export const statusManagedLoadBalancerSchema: EnumSchema<StatusManagedLoadBalancer> =
  s.enumOf<StatusManagedLoadBalancer>(StatusManagedLoadBalancer);
