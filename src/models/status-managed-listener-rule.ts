import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the load balancer listener rule. */
export const StatusManagedListenerRule = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedListenerRule =
  | (typeof StatusManagedListenerRule)[keyof typeof StatusManagedListenerRule]
  | (string & {});

export const statusManagedListenerRuleSchema: EnumSchema<StatusManagedListenerRule> =
  s.enumOf<StatusManagedListenerRule>(StatusManagedListenerRule);
