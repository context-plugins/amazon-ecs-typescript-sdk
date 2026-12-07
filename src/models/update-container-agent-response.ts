import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerInstanceSchema, type ContainerInstance } from "./container-instance.js";

export type UpdateContainerAgentResponse = {
  containerInstance?: ContainerInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerAgentResponseSchema: Schema<UpdateContainerAgentResponse> =
  s.object<UpdateContainerAgentResponse>(
    {
      containerInstance: s.optional(s.lazy(() => containerInstanceSchema)),
    },
    { additionalProperties: s.json() },
  );
