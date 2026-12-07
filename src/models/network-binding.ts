import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonEc2ContainerServiceOperationsApiSchema,
  type ProtocolAmazonEc2ContainerServiceOperationsApi,
} from "./protocol-amazon-ec2-container-service-operations-api.js";

export type NetworkBinding = {
  /** The IP address that the container is bound to on the container instance. */
  bindIp?: string;
  /** The port number on the container that's used with the network binding. */
  containerPort?: number;
  /** The port number on the host that's used with the network binding. */
  hostPort?: number;
  /** The protocol used for the network binding. */
  protocol?: ProtocolAmazonEc2ContainerServiceOperationsApi;
  /**
   * The port number range on the container that's bound to the dynamically mapped host port range.
   * The following rules apply when you specify a containerPortRange: You must use either the bridge
   * network mode or the awsvpc network mode. This parameter is available for both the EC2 and
   * Fargate launch types. This parameter is available for both the Linux and Windows operating
   * systems. The container instance must have at least version 1.67.0 of the container agent and at
   * least version 1.67.0-1 of the ecs-init package You can specify a maximum of 100 port ranges per
   * container. You do not specify a host
   */
  containerPortRange?: string;
  /**
   * The port number range on the host that's used with the network binding. This is assigned is
   * assigned by Docker and delivered by the Amazon ECS agent.
   */
  hostPortRange?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkBindingSchema: Schema<NetworkBinding> = s.object<NetworkBinding>(
  {
    bindIp: s.optional(s.string()),
    containerPort: s.optional(s.int()),
    hostPort: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolAmazonEc2ContainerServiceOperationsApiSchema)),
    containerPortRange: s.optional(s.string()),
    hostPortRange: s.optional(s.string()),
    _keysMap: {
      bindIp: "bindIP",
    },
  },
  { additionalProperties: s.json() },
);
