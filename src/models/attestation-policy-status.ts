import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the attestation policy for the task. This value is present only for tasks that use
 * the CONFIDENTIAL_SANDBOX isolation mode.
 */
export const AttestationPolicyStatus = {
  Configured: "CONFIGURED",
} as const;
export type AttestationPolicyStatus =
  | (typeof AttestationPolicyStatus)[keyof typeof AttestationPolicyStatus]
  | (string & {});

export const attestationPolicyStatusSchema: EnumSchema<AttestationPolicyStatus> =
  s.enumOf<AttestationPolicyStatus>(AttestationPolicyStatus);
