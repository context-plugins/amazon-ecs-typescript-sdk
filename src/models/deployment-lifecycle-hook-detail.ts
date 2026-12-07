import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonEc2ContainerServiceServiceDeploymentApiSchema,
  type StatusAmazonEc2ContainerServiceServiceDeploymentApi,
} from "./status-amazon-ec2-container-service-service-deployment-api.js";
import {
  targetTypeDeploymentLifecycleHookDetailSchema,
  type TargetTypeDeploymentLifecycleHookDetail,
} from "./target-type-deployment-lifecycle-hook-detail.js";
import { timeoutActionSchema, type TimeoutAction } from "./timeout-action.js";

export type DeploymentLifecycleHookDetail = {
  /**
   * The ID of the lifecycle hook. Use this value when calling ContinueServiceDeployment to continue
   * or roll back a paused deployment.
   */
  hookId?: string;
  /** The type of action the lifecycle hook performs, such as AWS_LAMBDA or PAUSE. */
  targetType?: TargetTypeDeploymentLifecycleHookDetail;
  /**
   * The Amazon Resource Name (ARN) of the hook target. For AWS_LAMBDA hooks, this is the Lambda
   * function ARN. For PAUSE hooks, this field is not set.
   */
  targetArn?: string;
  /**
   * The status of the lifecycle hook. Valid values include AWAITING_ACTION, IN_PROGRESS, SUCCEEDED,
   * FAILED, and TIMED_OUT.
   */
  status?: StatusAmazonEc2ContainerServiceServiceDeploymentApi;
  /**
   * The time when the lifecycle hook times out. If the hook has not been completed by this time,
   * Amazon ECS takes the timeout action.
   */
  expiresAt?: Date;
  /**
   * The action Amazon ECS takes when the lifecycle hook times out. Valid values are CONTINUE and
   * ROLLBACK.
   */
  timeoutAction?: TimeoutAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentLifecycleHookDetailSchema: Schema<DeploymentLifecycleHookDetail> =
  s.object<DeploymentLifecycleHookDetail>(
    {
      hookId: s.optional(s.string()),
      targetType: s.optional(s.lazy(() => targetTypeDeploymentLifecycleHookDetailSchema)),
      targetArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceServiceDeploymentApiSchema)),
      expiresAt: s.optional(s.dateTime()),
      timeoutAction: s.optional(s.lazy(() => timeoutActionSchema)),
    },
    { additionalProperties: s.json() },
  );
