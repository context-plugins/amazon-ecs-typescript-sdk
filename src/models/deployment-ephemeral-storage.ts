import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentEphemeralStorage = {
  /** Specify an Key Management Service key ID to encrypt the ephemeral storage for deployment. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentEphemeralStorageSchema: Schema<DeploymentEphemeralStorage> =
  s.object<DeploymentEphemeralStorage>(
    {
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
