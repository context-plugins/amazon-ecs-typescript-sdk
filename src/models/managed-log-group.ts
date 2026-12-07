import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusManagedLogGroupSchema, type StatusManagedLogGroup } from "./status-managed-log-group.js";

export type ManagedLogGroup = {
  /**
   * The Amazon Resource Name (ARN) of the Cloudwatch Log Group associated with the Express service.
   */
  arn?: string;
  /** The status of the Cloudwatch LogGroup. */
  status: StatusManagedLogGroup;
  /** Information about why the Cloudwatch LogGroup is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the Cloudwatch LogGroup was last updated */
  updatedAt: Date;
  /** The name of the Cloudwatch Log Group associated with the Express service. */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedLogGroupSchema: Schema<ManagedLogGroup> = s.object<ManagedLogGroup>(
  {
    arn: s.optional(s.string()),
    status: statusManagedLogGroupSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
    logGroupName: s.string(),
  },
  { additionalProperties: s.json() },
);
