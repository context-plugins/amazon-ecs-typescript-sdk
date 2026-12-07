import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attestationPolicyStatusSchema, type AttestationPolicyStatus } from "./attestation-policy-status.js";
import {
  isolationModeAmazonEc2ContainerServiceTasksApiSchema,
  type IsolationModeAmazonEc2ContainerServiceTasksApi,
} from "./isolation-mode-amazon-ec2-container-service-tasks-api.js";

export type TrustedExecutionSummary = {
  /**
   * The isolation mode that the task runs in. This value mirrors the isolationMode that was set in
   * the task definition's TrustedExecutionConfiguration. SHARED: The task shares the underlying
   * Amazon EC2 instance with other tasks. This is the default isolation mode. ISOLATED_SANDBOX: The
   * task runs in its own Nitro Sandbox, which is a lightweight virtual machine that is isolated by
   * the Amazon Web Services Nitro System. Each task's sandbox is isolated from every other task's
   * sandbox on the same Amazon EC2 instance, so one task can't access another task's memory or
   * storage. For more information, see Is
   */
  isolationMode: IsolationModeAmazonEc2ContainerServiceTasksApi;
  /**
   * The status of the attestation policy for the task. This value is present only for tasks that
   * use the CONFIDENTIAL_SANDBOX isolation mode.
   */
  attestationPolicyStatus?: AttestationPolicyStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustedExecutionSummarySchema: Schema<TrustedExecutionSummary> =
  s.object<TrustedExecutionSummary>(
    {
      isolationMode: isolationModeAmazonEc2ContainerServiceTasksApiSchema,
      attestationPolicyStatus: s.optional(s.lazy(() => attestationPolicyStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
