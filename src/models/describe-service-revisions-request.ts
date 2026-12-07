import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeServiceRevisionsRequest = {
  /**
   * The ARN of the service revision. You can specify a maximum of 20 ARNs. You can call
   * ListServiceDeployments to get the ARNs.
   */
  serviceRevisionArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceRevisionsRequestSchema: Schema<DescribeServiceRevisionsRequest> =
  s.object<DescribeServiceRevisionsRequest>(
    {
      serviceRevisionArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
