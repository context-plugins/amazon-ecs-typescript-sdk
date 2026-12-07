import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceDeploymentBriefSchema, type ServiceDeploymentBrief } from "./service-deployment-brief.js";

export type ListServiceDeploymentsResponse = {
  /**
   * An overview of the service deployment, including the following properties: The ARN of the
   * service deployment. The ARN of the service being deployed. The ARN of the cluster that hosts
   * the service in the service deployment. The time that the service deployment started. The time
   * that the service deployment completed. The service deployment status. Information about why the
   * service deployment is in the current state. The ARN of the service revision that is being
   * deployed.
   */
  serviceDeployments?: ServiceDeploymentBrief[];
  /**
   * The nextToken value to include in a future ListServiceDeployments request. When the results of
   * a ListServiceDeployments request exceed maxResults, this value can be used to retrieve the next
   * page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceDeploymentsResponseSchema: Schema<ListServiceDeploymentsResponse> =
  s.object<ListServiceDeploymentsResponse>(
    {
      serviceDeployments: s.optional(s.array(s.lazy(() => serviceDeploymentBriefSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
