import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceConnectTlsCertificateAuthority = {
  /** The ARN of the Amazon Web Services Private Certificate Authority certificate. */
  awsPcaAuthorityArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectTlsCertificateAuthoritySchema: Schema<ServiceConnectTlsCertificateAuthority> =
  s.object<ServiceConnectTlsCertificateAuthority>(
    {
      awsPcaAuthorityArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
