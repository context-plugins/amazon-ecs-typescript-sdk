import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the ACM; certificate. */
export const StatusManagedCertificate = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Deprovisioning: "DEPROVISIONING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type StatusManagedCertificate =
  | (typeof StatusManagedCertificate)[keyof typeof StatusManagedCertificate]
  | (string & {});

export const statusManagedCertificateSchema: EnumSchema<StatusManagedCertificate> =
  s.enumOf<StatusManagedCertificate>(StatusManagedCertificate);
