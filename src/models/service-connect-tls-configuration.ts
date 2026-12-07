import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConnectTlsCertificateAuthoritySchema,
  type ServiceConnectTlsCertificateAuthority,
} from "./service-connect-tls-certificate-authority.js";

export type ServiceConnectTlsConfiguration = {
  issuerCertificateAuthority: ServiceConnectTlsCertificateAuthority;
  /** The Amazon Web Services Key Management Service key. */
  kmsKey?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that's associated with the Service Connect TLS.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectTlsConfigurationSchema: Schema<ServiceConnectTlsConfiguration> =
  s.object<ServiceConnectTlsConfiguration>(
    {
      issuerCertificateAuthority: serviceConnectTlsCertificateAuthoritySchema,
      kmsKey: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
