import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDaemonTaskDefinitionSummarySchema,
  type StatusDaemonTaskDefinitionSummary,
} from "./status-daemon-task-definition-summary.js";

export type DaemonTaskDefinitionSummary = {
  /** The Amazon Resource Name (ARN) of the daemon task definition. */
  arn?: string;
  /** The Unix timestamp for the time when the daemon task definition was registered. */
  registeredAt?: Date;
  /** The principal that registered the daemon task definition. */
  registeredBy?: string;
  /** The Unix timestamp for the time when the daemon task definition delete was requested. */
  deleteRequestedAt?: Date;
  /** The status of the daemon task definition. */
  status?: StatusDaemonTaskDefinitionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonTaskDefinitionSummarySchema: Schema<DaemonTaskDefinitionSummary> =
  s.object<DaemonTaskDefinitionSummary>(
    {
      arn: s.optional(s.string()),
      registeredAt: s.optional(s.dateTime()),
      registeredBy: s.optional(s.string()),
      deleteRequestedAt: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusDaemonTaskDefinitionSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
