import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentLifecycleHookTimeoutConfigurationSchema,
  type DeploymentLifecycleHookTimeoutConfiguration,
} from "./deployment-lifecycle-hook-timeout-configuration.js";
import { lifecycleStageSchema, type LifecycleStage } from "./lifecycle-stage.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type DeploymentLifecycleHook = {
  /**
   * The type of action the lifecycle hook performs. Valid values are: AWS_LAMBDA - Invokes a Lambda
   * function at the specified lifecycle stage. This is the default value. PAUSE - Pauses the
   * deployment at the specified lifecycle stage until you call ContinueServiceDeployment to
   * continue or roll back. This field is optional. If not specified, the default value is
   * AWS_LAMBDA.
   */
  targetType?: TargetType;
  /**
   * The Amazon Resource Name (ARN) of the hook target. For AWS_LAMBDA hooks, this is the Lambda
   * function ARN. This field is not applicable for PAUSE hooks. You must provide this parameter
   * when configuring an AWS_LAMBDA lifecycle hook.
   */
  hookTargetArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants Amazon ECS permission to call Lambda
   * functions on your behalf. For more information, see Permissions required for Lambda functions
   * in Amazon ECS blue/green deployments in the Amazon Elastic Container Service Developer Guide.
   */
  roleArn?: string;
  /**
   * The lifecycle stages at which to run the hook. Choose from these valid values:
   * RECONCILE_SERVICE The reconciliation stage that only happens when you start a new service
   * deployment with more than 1 service revision in an ACTIVE state. You can use a lifecycle hook
   * for this stage. PRE_SCALE_UP The green service revision has not started. The blue service
   * revision is handling 100% of the production traffic. There is no test traffic. You can use a
   * lifecycle hook for this stage. POST_SCALE_UP The green service revision has started. The blue
   * service revision is handling 100% of the production traffic.
   */
  lifecycleStages?: LifecycleStage[];
  /**
   * Use this field to specify custom parameters that Amazon ECS passes to your Lambda function on
   * each invocation. This field is not used for PAUSE hooks.
   */
  hookDetails?: Record<string, unknown>;
  timeoutConfiguration?: DeploymentLifecycleHookTimeoutConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentLifecycleHookSchema: Schema<DeploymentLifecycleHook> =
  s.object<DeploymentLifecycleHook>(
    {
      targetType: s.optional(s.lazy(() => targetTypeSchema)),
      hookTargetArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      lifecycleStages: s.optional(s.array(s.lazy(() => lifecycleStageSchema))),
      hookDetails: s.optional(s.record(s.string(), s.unknown())),
      timeoutConfiguration: s.optional(s.lazy(() => deploymentLifecycleHookTimeoutConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
