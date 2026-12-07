import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedTargetGroupSchema,
  type StatusManagedTargetGroup,
} from "./status-managed-target-group.js";

export type ManagedTargetGroup = {
  /** The Amazon Resource Name (ARN) of the target group. */
  arn?: string;
  /** The status of the target group. */
  status: StatusManagedTargetGroup;
  /** Information about why the target group is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the target group was last updated. */
  updatedAt: Date;
  /** The destination for health checks on the targets. */
  healthCheckPath: string;
  /** The port the load balancer uses when performing health checks on targets. */
  healthCheckPort: number;
  /** The port on which the targets receive traffic. */
  port: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedTargetGroupSchema: Schema<ManagedTargetGroup> = s.object<ManagedTargetGroup>(
  {
    arn: s.optional(s.string()),
    status: statusManagedTargetGroupSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
    healthCheckPath: s.string(),
    healthCheckPort: s.int(),
    port: s.int(),
  },
  { additionalProperties: s.json() },
);
