import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedApplicationAutoScalingPolicySchema,
  type ManagedApplicationAutoScalingPolicy,
} from "./managed-application-auto-scaling-policy.js";
import { managedScalableTargetSchema, type ManagedScalableTarget } from "./managed-scalable-target.js";

export type ManagedAutoScaling = {
  scalableTarget?: ManagedScalableTarget;
  /** The policy used for auto scaling. */
  applicationAutoScalingPolicies?: ManagedApplicationAutoScalingPolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedAutoScalingSchema: Schema<ManagedAutoScaling> = s.object<ManagedAutoScaling>(
  {
    scalableTarget: s.optional(s.lazy(() => managedScalableTargetSchema)),
    applicationAutoScalingPolicies: s.optional(
      s.array(s.lazy(() => managedApplicationAutoScalingPolicySchema)),
    ),
  },
  { additionalProperties: s.json() },
);
