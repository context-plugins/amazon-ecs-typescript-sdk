import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkBindingSchema, type NetworkBinding } from "./network-binding.js";

export type ContainerStateChange = {
  /** The name of the container. */
  containerName?: string;
  /** The container image SHA 256 digest. */
  imageDigest?: string;
  /** The ID of the Docker container. */
  runtimeId?: string;
  /** The exit code for the container, if the state change is a result of the container exiting. */
  exitCode?: number;
  /** Any network bindings that are associated with the container. */
  networkBindings?: NetworkBinding[];
  /** The reason for the state change. */
  reason?: string;
  /** The status of the container. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerStateChangeSchema: Schema<ContainerStateChange> = s.object<ContainerStateChange>(
  {
    containerName: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
    runtimeId: s.optional(s.string()),
    exitCode: s.optional(s.int()),
    networkBindings: s.optional(s.array(s.lazy(() => networkBindingSchema))),
    reason: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
