import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeServiceDeploymentsRequest = {
  /** The ARN of the service deployment. You can specify a maximum of 20 ARNs. */
  serviceDeploymentArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceDeploymentsRequestSchema: Schema<DescribeServiceDeploymentsRequest> =
  s.object<DescribeServiceDeploymentsRequest>(
    {
      serviceDeploymentArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
