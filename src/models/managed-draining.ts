import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The managed draining option for the Auto Scaling group capacity provider. When you enable this,
 * Amazon ECS manages and gracefully drains the EC2 container instances that are in the Auto Scaling
 * group capacity provider.
 */
export const ManagedDraining = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ManagedDraining = (typeof ManagedDraining)[keyof typeof ManagedDraining] | (string & {});

export const managedDrainingSchema: EnumSchema<ManagedDraining> = s.enumOf<ManagedDraining>(ManagedDraining);
