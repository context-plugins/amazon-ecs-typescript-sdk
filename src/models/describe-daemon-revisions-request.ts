import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDaemonRevisionsRequest = {
  /** The ARN of the daemon revisions to describe. You can specify up to 20 ARNs. */
  daemonRevisionArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonRevisionsRequestSchema: Schema<DescribeDaemonRevisionsRequest> =
  s.object<DescribeDaemonRevisionsRequest>(
    {
      daemonRevisionArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
