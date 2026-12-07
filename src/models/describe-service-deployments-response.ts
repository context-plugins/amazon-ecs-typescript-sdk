import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { serviceDeploymentSchema, type ServiceDeployment } from "./service-deployment.js";

export type DescribeServiceDeploymentsResponse = {
  /** The list of service deployments described. */
  serviceDeployments?: ServiceDeployment[];
  /**
   * Any failures associated with the call. If you decsribe a deployment with a service revision
   * created before October 25, 2024, the call fails. The failure includes the service revision ARN
   * and the reason set to MISSING.
   */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceDeploymentsResponseSchema: Schema<DescribeServiceDeploymentsResponse> =
  s.object<DescribeServiceDeploymentsResponse>(
    {
      serviceDeployments: s.optional(s.array(s.lazy(() => serviceDeploymentSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
