import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The managed termination protection setting to use for the Auto Scaling group capacity provider.
 * This determines whether the Auto Scaling group has managed termination protection. When using
 * managed termination protection, managed scaling must also be used otherwise managed termination
 * protection doesn't work. When managed termination protection is on, Amazon ECS prevents the
 * Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a
 * scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have
 * instance protection from scale-i
 */
export const ManagedTerminationProtectionAutoScalingGroupProviderUpdate = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ManagedTerminationProtectionAutoScalingGroupProviderUpdate =
  | (typeof ManagedTerminationProtectionAutoScalingGroupProviderUpdate)[keyof typeof ManagedTerminationProtectionAutoScalingGroupProviderUpdate]
  | (string & {});

export const managedTerminationProtectionAutoScalingGroupProviderUpdateSchema: EnumSchema<ManagedTerminationProtectionAutoScalingGroupProviderUpdate> =
  s.enumOf<ManagedTerminationProtectionAutoScalingGroupProviderUpdate>(
    ManagedTerminationProtectionAutoScalingGroupProviderUpdate,
  );
