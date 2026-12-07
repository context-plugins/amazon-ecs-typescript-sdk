import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateContainerInstancesStateRequestSchema,
  type StatusUpdateContainerInstancesStateRequest,
} from "./status-update-container-instances-state-request.js";

export type UpdateContainerInstancesStateRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container
   * instance to update. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /** A list of up to 10 container instance IDs or full ARN entries. */
  containerInstances: string[];
  /**
   * The container instance state to update the container instance with. The only valid values for
   * this action are ACTIVE and DRAINING. A container instance can only be updated to DRAINING
   * status once it has reached an ACTIVE state. If a container instance is in REGISTERING,
   * DEREGISTERING, or REGISTRATION_FAILED state you can describe the container instance but can't
   * update the container instance state.
   */
  status: StatusUpdateContainerInstancesStateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerInstancesStateRequestSchema: Schema<UpdateContainerInstancesStateRequest> =
  s.object<UpdateContainerInstancesStateRequest>(
    {
      cluster: s.optional(s.string()),
      containerInstances: s.array(s.string()),
      status: statusUpdateContainerInstancesStateRequestSchema,
    },
    { additionalProperties: s.json() },
  );
