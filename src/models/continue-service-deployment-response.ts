import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContinueServiceDeploymentResponse = {
  /** The ARN of the service deployment that was continued or rolled back. */
  serviceDeploymentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const continueServiceDeploymentResponseSchema: Schema<ContinueServiceDeploymentResponse> =
  s.object<ContinueServiceDeploymentResponse>(
    {
      serviceDeploymentArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
