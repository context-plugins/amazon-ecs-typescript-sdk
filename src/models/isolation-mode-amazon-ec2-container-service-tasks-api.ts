import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The isolation mode that the task runs in. This value mirrors the isolationMode that was set in
 * the task definition's TrustedExecutionConfiguration. SHARED: The task shares the underlying
 * Amazon EC2 instance with other tasks. This is the default isolation mode. ISOLATED_SANDBOX: The
 * task runs in its own Nitro Sandbox, which is a lightweight virtual machine that is isolated by
 * the Amazon Web Services Nitro System. Each task's sandbox is isolated from every other task's
 * sandbox on the same Amazon EC2 instance, so one task can't access another task's memory or
 * storage. For more information, see Is
 */
export const IsolationModeAmazonEc2ContainerServiceTasksApi = {
  Shared: "SHARED",
  IsolatedSandbox: "ISOLATED_SANDBOX",
  ConfidentialSandbox: "CONFIDENTIAL_SANDBOX",
} as const;
export type IsolationModeAmazonEc2ContainerServiceTasksApi =
  | (typeof IsolationModeAmazonEc2ContainerServiceTasksApi)[keyof typeof IsolationModeAmazonEc2ContainerServiceTasksApi]
  | (string & {});

export const isolationModeAmazonEc2ContainerServiceTasksApiSchema: EnumSchema<IsolationModeAmazonEc2ContainerServiceTasksApi> =
  s.enumOf<IsolationModeAmazonEc2ContainerServiceTasksApi>(IsolationModeAmazonEc2ContainerServiceTasksApi);
