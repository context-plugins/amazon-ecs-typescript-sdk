import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedApplicationAutoScalingPolicySchema,
  type StatusManagedApplicationAutoScalingPolicy,
} from "./status-managed-application-auto-scaling-policy.js";

export type ManagedApplicationAutoScalingPolicy = {
  /**
   * The Amazon Resource Name (ARN) of the Application Auto Scaling policy associated with the
   * Express service.
   */
  arn?: string;
  /** The status of Application Auto Scaling policy creation. */
  status: StatusManagedApplicationAutoScalingPolicy;
  /** Information about why the Application Auto Scaling policy is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the Application Auto Scaling policy was last updated. */
  updatedAt: Date;
  /**
   * The type of Application Auto Scaling policy associated with the Express service. Valid values
   * are TargetTrackingScaling, StepScaling, and PredictiveScaling.
   */
  policyType: string;
  /** The target value for the auto scaling metric. */
  targetValue: number;
  /**
   * The metric used for auto scaling decisions. The available metrics are
   * ECSServiceAverageCPUUtilization, ECSServiceAverageMemoryUtilization, and
   * ALBRequestCOuntPerTarget.
   */
  metric: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedApplicationAutoScalingPolicySchema: Schema<ManagedApplicationAutoScalingPolicy> =
  s.object<ManagedApplicationAutoScalingPolicy>(
    {
      arn: s.optional(s.string()),
      status: statusManagedApplicationAutoScalingPolicySchema,
      statusReason: s.optional(s.string()),
      updatedAt: s.dateTime(),
      policyType: s.string(),
      targetValue: s.float64(),
      metric: s.string(),
    },
    { additionalProperties: s.json() },
  );
