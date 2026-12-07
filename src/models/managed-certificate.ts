import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusManagedCertificateSchema,
  type StatusManagedCertificate,
} from "./status-managed-certificate.js";

export type ManagedCertificate = {
  /** The Amazon Resource Name (ARN) of the ACM certificate. */
  arn?: string;
  /** The status of the ACM; certificate. */
  status: StatusManagedCertificate;
  /** Information about why the ACM certificate is in the current status. */
  statusReason?: string;
  /** The Unix timestamp for when the ACM certificate was last updated */
  updatedAt: Date;
  /** The fully qualified domain name (FQDN) that is secured with this ACM certificate. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedCertificateSchema: Schema<ManagedCertificate> = s.object<ManagedCertificate>(
  {
    arn: s.optional(s.string()),
    status: statusManagedCertificateSchema,
    statusReason: s.optional(s.string()),
    updatedAt: s.dateTime(),
    domainName: s.string(),
  },
  { additionalProperties: s.json() },
);
