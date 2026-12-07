import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stopTypeSchema, type StopType } from "./stop-type.js";

export type StopServiceDeploymentRequest = {
  /** The ARN of the service deployment that you want to stop. */
  serviceDeploymentArn: string;
  /** How you want Amazon ECS to stop the service. The valid values are ROLLBACK. */
  stopType?: StopType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopServiceDeploymentRequestSchema: Schema<StopServiceDeploymentRequest> =
  s.object<StopServiceDeploymentRequest>(
    {
      serviceDeploymentArn: s.string(),
      stopType: s.optional(s.lazy(() => stopTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
