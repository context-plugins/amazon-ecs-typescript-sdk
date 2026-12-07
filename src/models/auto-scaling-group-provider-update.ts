import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedDrainingSchema, type ManagedDraining } from "./managed-draining.js";
import { managedScalingSchema, type ManagedScaling } from "./managed-scaling.js";
import {
  managedTerminationProtectionAutoScalingGroupProviderUpdateSchema,
  type ManagedTerminationProtectionAutoScalingGroupProviderUpdate,
} from "./managed-termination-protection-auto-scaling-group-provider-update.js";

export type AutoScalingGroupProviderUpdate = {
  managedScaling?: ManagedScaling;
  /**
   * The managed termination protection setting to use for the Auto Scaling group capacity provider.
   * This determines whether the Auto Scaling group has managed termination protection. When using
   * managed termination protection, managed scaling must also be used otherwise managed termination
   * protection doesn't work. When managed termination protection is on, Amazon ECS prevents the
   * Amazon EC2 instances in an Auto Scaling group that contain tasks from being terminated during a
   * scale-in action. The Auto Scaling group and each instance in the Auto Scaling group must have
   * instance protection from scale-i
   */
  managedTerminationProtection?: ManagedTerminationProtectionAutoScalingGroupProviderUpdate;
  /**
   * The managed draining option for the Auto Scaling group capacity provider. When you enable this,
   * Amazon ECS manages and gracefully drains the EC2 container instances that are in the Auto
   * Scaling group capacity provider.
   */
  managedDraining?: ManagedDraining;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupProviderUpdateSchema: Schema<AutoScalingGroupProviderUpdate> =
  s.object<AutoScalingGroupProviderUpdate>(
    {
      managedScaling: s.optional(s.lazy(() => managedScalingSchema)),
      managedTerminationProtection: s.optional(
        s.lazy(() => managedTerminationProtectionAutoScalingGroupProviderUpdateSchema),
      ),
      managedDraining: s.optional(s.lazy(() => managedDrainingSchema)),
    },
    { additionalProperties: s.json() },
  );
