import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpressGatewayRepositoryCredentials = {
  /** The Amazon Resource Name (ARN) of the secret containing the private repository credentials. */
  credentialsParameter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayRepositoryCredentialsSchema: Schema<ExpressGatewayRepositoryCredentials> =
  s.object<ExpressGatewayRepositoryCredentials>(
    {
      credentialsParameter: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
