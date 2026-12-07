import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDaemonRequest = {
  /** The Amazon Resource Name (ARN) of the daemon to describe. */
  daemonArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonRequestSchema: Schema<DescribeDaemonRequest> = s.object<DescribeDaemonRequest>(
  {
    daemonArn: s.string(),
  },
  { additionalProperties: s.json() },
);
