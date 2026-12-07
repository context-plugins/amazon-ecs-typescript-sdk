import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedScalableTargetSchema,
  type StatusManagedScalableTarget,
} from "./status-managed-scalable-target.js";

export type ManagedScalableTarget = {
  /** The ARN of the scalable target. */
  arn?: string;
  /** The status of the scalable target. */
  status: StatusManagedScalableTarget;
  /** Information about why the scalable target is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the target was most recently updated. */
  updatedAt: Date;
  /** The minimum value to scale to in response to a scale-in activity. */
  minCapacity: number;
  /** The maximum value to scale to in response to a scale-out activity. */
  maxCapacity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedScalableTargetSchema: Schema<ManagedScalableTarget> = s.object<ManagedScalableTarget>(
  {
    arn: s.optional(s.string()),
    status: statusManagedScalableTargetSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
    minCapacity: s.int(),
    maxCapacity: s.int(),
  },
  { additionalProperties: s.json() },
);
