import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the load balancer listener. */
export const StatusManagedListener = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedListener =
  | (typeof StatusManagedListener)[keyof typeof StatusManagedListener]
  | (string & {});

export const statusManagedListenerSchema: EnumSchema<StatusManagedListener> =
  s.enumOf<StatusManagedListener>(StatusManagedListener);
