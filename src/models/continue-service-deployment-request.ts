import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonEc2ContainerServiceOperationsApiSchema,
  type ActionAmazonEc2ContainerServiceOperationsApi,
} from "./action-amazon-ec2-container-service-operations-api.js";

export type ContinueServiceDeploymentRequest = {
  /** The ARN of the service deployment to continue or roll back. */
  serviceDeploymentArn: string;
  /**
   * The ID of the paused lifecycle hook to act on. You can find the hookId by calling
   * DescribeServiceDeployments and inspecting the lifecycleHookDetails field of the service
   * deployment.
   */
  hookId: string;
  /**
   * The action to take on the paused lifecycle hook. Valid values are: CONTINUE - Proceeds the
   * deployment to the next lifecycle stage. ROLLBACK - Rolls back the deployment to the previous
   * service revision. If no value is specified, the default action is CONTINUE.
   */
  action?: ActionAmazonEc2ContainerServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const continueServiceDeploymentRequestSchema: Schema<ContinueServiceDeploymentRequest> =
  s.object<ContinueServiceDeploymentRequest>(
    {
      serviceDeploymentArn: s.string(),
      hookId: s.string(),
      action: s.optional(s.lazy(() => actionAmazonEc2ContainerServiceOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
