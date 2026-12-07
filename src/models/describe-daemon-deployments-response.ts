import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonDeploymentSchema, type DaemonDeployment } from "./daemon-deployment.js";
import { failureSchema, type Failure } from "./failure.js";

export type DescribeDaemonDeploymentsResponse = {
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** The list of daemon deployments. */
  daemonDeployments?: DaemonDeployment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonDeploymentsResponseSchema: Schema<DescribeDaemonDeploymentsResponse> =
  s.object<DescribeDaemonDeploymentsResponse>(
    {
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
      daemonDeployments: s.optional(s.array(s.lazy(() => daemonDeploymentSchema))),
    },
    { additionalProperties: s.json() },
  );
