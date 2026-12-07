import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedSecurityGroupSchema,
  type StatusManagedSecurityGroup,
} from "./status-managed-security-group.js";

export type ManagedSecurityGroup = {
  /** The ARN of the security group. */
  arn?: string;
  /** The status of the security group. */
  status: StatusManagedSecurityGroup;
  /** Information about why the security group is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the security group was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedSecurityGroupSchema: Schema<ManagedSecurityGroup> = s.object<ManagedSecurityGroup>(
  {
    arn: s.optional(s.string()),
    status: statusManagedSecurityGroupSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
