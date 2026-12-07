import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopServiceDeploymentResponse = {
  /** The ARN of the stopped service deployment. */
  serviceDeploymentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopServiceDeploymentResponseSchema: Schema<StopServiceDeploymentResponse> =
  s.object<StopServiceDeploymentResponse>(
    {
      serviceDeploymentArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
