import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryCredentials = {
  /**
   * The Amazon Resource Name (ARN) of the secret containing the private repository credentials.
   * When you use the Amazon ECS API, CLI, or Amazon Web Services SDK, if the secret exists in the
   * same Region as the task that you're launching then you can use either the full ARN or the name
   * of the secret. When you use the Amazon Web Services Management Console, you must specify the
   * full ARN of the secret.
   */
  credentialsParameter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryCredentialsSchema: Schema<RepositoryCredentials> = s.object<RepositoryCredentials>(
  {
    credentialsParameter: s.string(),
  },
  { additionalProperties: s.json() },
);
