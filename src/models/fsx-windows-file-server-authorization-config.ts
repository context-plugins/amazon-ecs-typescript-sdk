import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FSxWindowsFileServerAuthorizationConfig = {
  /**
   * The authorization credential option to use. The authorization credential options can be
   * provided using either the Amazon Resource Name (ARN) of an Secrets Manager secret or SSM
   * Parameter Store parameter. The ARN refers to the stored credentials.
   */
  credentialsParameter: string;
  /**
   * A fully qualified domain name hosted by an Directory Service Managed Microsoft AD (Active
   * Directory) or self-hosted AD on Amazon EC2.
   */
  domain: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fSxWindowsFileServerAuthorizationConfigSchema: Schema<FSxWindowsFileServerAuthorizationConfig> =
  s.object<FSxWindowsFileServerAuthorizationConfig>(
    {
      credentialsParameter: s.string(),
      domain: s.string(),
    },
    { additionalProperties: s.json() },
  );
