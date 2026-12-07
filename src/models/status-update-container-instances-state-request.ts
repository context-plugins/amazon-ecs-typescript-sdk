import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The container instance state to update the container instance with. The only valid values for
 * this action are ACTIVE and DRAINING. A container instance can only be updated to DRAINING status
 * once it has reached an ACTIVE state. If a container instance is in REGISTERING, DEREGISTERING, or
 * REGISTRATION_FAILED state you can describe the container instance but can't update the container
 * instance state.
 */
export const StatusUpdateContainerInstancesStateRequest = {
  Active: "ACTIVE",
  Draining: "DRAINING",
  Registering: "REGISTERING",
  Deregistering: "DEREGISTERING",
  RegistrationFailed: "REGISTRATION_FAILED",
} as const;
export type StatusUpdateContainerInstancesStateRequest =
  | (typeof StatusUpdateContainerInstancesStateRequest)[keyof typeof StatusUpdateContainerInstancesStateRequest]
  | (string & {});

export const statusUpdateContainerInstancesStateRequestSchema: EnumSchema<StatusUpdateContainerInstancesStateRequest> =
  s.enumOf<StatusUpdateContainerInstancesStateRequest>(StatusUpdateContainerInstancesStateRequest);
