import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedListenerRuleSchema,
  type StatusManagedListenerRule,
} from "./status-managed-listener-rule.js";

export type ManagedListenerRule = {
  /** The Amazon Resource Name (ARN) of the load balancer listener rule. */
  arn?: string;
  /** The status of the load balancer listener rule. */
  status: StatusManagedListenerRule;
  /** Information about why the load balancer listener rule is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when this listener rule was most recently updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedListenerRuleSchema: Schema<ManagedListenerRule> = s.object<ManagedListenerRule>(
  {
    arn: s.optional(s.string()),
    status: statusManagedListenerRuleSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
