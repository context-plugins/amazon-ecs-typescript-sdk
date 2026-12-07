import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonRevisionSchema, type DaemonRevision } from "./daemon-revision.js";
import { failureSchema, type Failure } from "./failure.js";

export type DescribeDaemonRevisionsResponse = {
  /** The list of daemon revisions. */
  daemonRevisions?: DaemonRevision[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonRevisionsResponseSchema: Schema<DescribeDaemonRevisionsResponse> =
  s.object<DescribeDaemonRevisionsResponse>(
    {
      daemonRevisions: s.optional(s.array(s.lazy(() => daemonRevisionSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
