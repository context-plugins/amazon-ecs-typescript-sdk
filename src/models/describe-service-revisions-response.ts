import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { serviceRevisionSchema, type ServiceRevision } from "./service-revision.js";

export type DescribeServiceRevisionsResponse = {
  /** The list of service revisions described. */
  serviceRevisions?: ServiceRevision[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceRevisionsResponseSchema: Schema<DescribeServiceRevisionsResponse> =
  s.object<DescribeServiceRevisionsResponse>(
    {
      serviceRevisions: s.optional(s.array(s.lazy(() => serviceRevisionSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
