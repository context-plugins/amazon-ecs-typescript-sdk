import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusManagedListenerSchema, type StatusManagedListener } from "./status-managed-listener.js";

export type ManagedListener = {
  /** The Amazon Resource Name (ARN) of the load balancer listener. */
  arn?: string;
  /** The status of the load balancer listener. */
  status: StatusManagedListener;
  /** Informaion about why the load balancer listener is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when this listener was most recently updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedListenerSchema: Schema<ManagedListener> = s.object<ManagedListener>(
  {
    arn: s.optional(s.string()),
    status: statusManagedListenerSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
