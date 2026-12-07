import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayElbAccessLogS3DestinationSchema,
  type GatewayElbAccessLogS3Destination,
} from "./gateway-elb-access-log-s3-destination.js";

/** Exactly one member is set. */
export type GatewayElbAccessLogDestination = {
  s3?: GatewayElbAccessLogS3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayElbAccessLogDestinationSchema: Schema<GatewayElbAccessLogDestination> =
  s.object<GatewayElbAccessLogDestination>(
    {
      s3: s.optional(s.lazy(() => gatewayElbAccessLogS3DestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
