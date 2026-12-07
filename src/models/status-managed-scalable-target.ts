import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the scalable target. */
export const StatusManagedScalableTarget = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedScalableTarget =
  | (typeof StatusManagedScalableTarget)[keyof typeof StatusManagedScalableTarget]
  | (string & {});

export const statusManagedScalableTargetSchema: EnumSchema<StatusManagedScalableTarget> =
  s.enumOf<StatusManagedScalableTarget>(StatusManagedScalableTarget);
