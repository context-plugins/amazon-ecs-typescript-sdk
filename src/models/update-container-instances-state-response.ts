import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerInstanceSchema, type ContainerInstance } from "./container-instance.js";
import { failureSchema, type Failure } from "./failure.js";

export type UpdateContainerInstancesStateResponse = {
  /** The list of container instances. */
  containerInstances?: ContainerInstance[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerInstancesStateResponseSchema: Schema<UpdateContainerInstancesStateResponse> =
  s.object<UpdateContainerInstancesStateResponse>(
    {
      containerInstances: s.optional(s.array(s.lazy(() => containerInstanceSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
