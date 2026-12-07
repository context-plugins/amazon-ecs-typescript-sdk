import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusUpdateinprogressSchema, type StatusUpdateinprogress } from "./status-updateinprogress.js";

export type GatewaySummary = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn?: string;
  /** The name of the gateway. */
  name?: string;
  /** The status of the gateway. */
  status?: StatusUpdateinprogress;
  /** The Unix timestamp for the time when the gateway was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaySummarySchema: Schema<GatewaySummary> = s.object<GatewaySummary>(
  {
    gatewayArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUpdateinprogressSchema)),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
