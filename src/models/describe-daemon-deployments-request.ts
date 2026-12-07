import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDaemonDeploymentsRequest = {
  /** The ARN of the daemon deployments to describe. You can specify up to 20 ARNs. */
  daemonDeploymentArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonDeploymentsRequestSchema: Schema<DescribeDaemonDeploymentsRequest> =
  s.object<DescribeDaemonDeploymentsRequest>(
    {
      daemonDeploymentArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
