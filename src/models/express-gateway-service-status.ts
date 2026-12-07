import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type ExpressGatewayServiceStatus = {
  /** The status of the Express service. */
  statusCode?: StatusCode;
  /** Information about why the Express service is in the current status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayServiceStatusSchema: Schema<ExpressGatewayServiceStatus> =
  s.object<ExpressGatewayServiceStatus>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeSchema)),
      statusReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
