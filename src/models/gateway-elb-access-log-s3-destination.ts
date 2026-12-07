import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayElbAccessLogS3Destination = {
  /** The name of the Amazon S3 bucket where access logs are delivered. */
  bucket: string;
  /** The object key prefix for the access logs in the Amazon S3 bucket. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayElbAccessLogS3DestinationSchema: Schema<GatewayElbAccessLogS3Destination> =
  s.object<GatewayElbAccessLogS3Destination>(
    {
      bucket: s.string(),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
