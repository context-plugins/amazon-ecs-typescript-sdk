import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Secret = {
  /** The name of the secret. */
  name: string;
  /**
   * The secret to expose to the container. The supported values are either the full ARN of the
   * Secrets Manager secret or the full ARN of the parameter in the SSM Parameter Store. For
   * information about the require Identity and Access Management permissions, see Required IAM
   * permissions for Amazon ECS secrets (for Secrets Manager) or Required IAM permissions for Amazon
   * ECS secrets (for Systems Manager Parameter store) in the Amazon Elastic Container Service
   * Developer Guide. If the SSM Parameter Store parameter exists in the same Region as the task
   * you're launching, then you can use either the full A
   */
  valueFrom: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretSchema: Schema<Secret> = s.object<Secret>(
  {
    name: s.string(),
    valueFrom: s.string(),
  },
  { additionalProperties: s.json() },
);
