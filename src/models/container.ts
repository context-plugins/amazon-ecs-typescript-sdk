import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthStatusSchema, type HealthStatus } from "./health-status.js";
import { managedAgentSchema, type ManagedAgent } from "./managed-agent.js";
import { networkBindingSchema, type NetworkBinding } from "./network-binding.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { sharingStrategySchema, type SharingStrategy } from "./sharing-strategy.js";

export type Container = {
  /** The Amazon Resource Name (ARN) of the container. */
  containerArn?: string;
  /** The ARN of the task. */
  taskArn?: string;
  /** The name of the container. */
  name?: string;
  /** The image used for the container. */
  image?: string;
  /** The container image manifest digest. */
  imageDigest?: string;
  /** The ID of the Docker container. */
  runtimeId?: string;
  /** The last known status of the container. */
  lastStatus?: string;
  /** The exit code returned from the container. */
  exitCode?: number;
  /**
   * A short (1024 max characters) human-readable string to provide additional details about a
   * running or stopped container.
   */
  reason?: string;
  /** The network bindings associated with the container. */
  networkBindings?: NetworkBinding[];
  /** The network interfaces associated with the container. */
  networkInterfaces?: NetworkInterface[];
  /**
   * The health status of the container. If health checks aren't configured for this container in
   * its task definition, then it reports the health status as UNKNOWN.
   */
  healthStatus?: HealthStatus;
  /** The details of any Amazon ECS managed agents associated with the container. */
  managedAgents?: ManagedAgent[];
  /**
   * The number of CPU units set for the container. The value is 0 if no value was specified in the
   * container definition when the task definition was registered.
   */
  cpu?: string;
  /** The hard limit (in MiB) of memory set for the container. */
  memory?: string;
  /** The soft limit (in MiB) of memory set for the container. */
  memoryReservation?: string;
  /** The IDs of each GPU assigned to the container. */
  gpuIds?: string[];
  /** The IDs of each Neuron device assigned to the container. */
  neuronDeviceIds?: string[];
  /** Exactly one member is set. */
  gpuSharingStrategy?: SharingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerSchema: Schema<Container> = s.object<Container>(
  {
    containerArn: s.optional(s.string()),
    taskArn: s.optional(s.string()),
    name: s.optional(s.string()),
    image: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
    runtimeId: s.optional(s.string()),
    lastStatus: s.optional(s.string()),
    exitCode: s.optional(s.int()),
    reason: s.optional(s.string()),
    networkBindings: s.optional(s.array(s.lazy(() => networkBindingSchema))),
    networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
    healthStatus: s.optional(s.lazy(() => healthStatusSchema)),
    managedAgents: s.optional(s.array(s.lazy(() => managedAgentSchema))),
    cpu: s.optional(s.string()),
    memory: s.optional(s.string()),
    memoryReservation: s.optional(s.string()),
    gpuIds: s.optional(s.array(s.string())),
    neuronDeviceIds: s.optional(s.array(s.string())),
    gpuSharingStrategy: s.optional(s.lazy(() => sharingStrategySchema)),
  },
  { additionalProperties: s.json() },
);
