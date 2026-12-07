import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appProtocolSchema, type AppProtocol } from "./app-protocol.js";
import {
  protocolAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./protocol-amazon-ec2-container-service-task-definitions-api.js";

export type PortMapping = {
  /**
   * The port number on the container that's bound to the user-specified or automatically assigned
   * host port. If you use containers in a task with the awsvpc or host network mode, specify the
   * exposed ports using containerPort. If you use containers in a task with the bridge network mode
   * and you specify a container port and not a host port, your container automatically receives a
   * host port in the ephemeral port range. For more information, see hostPort. Port mappings that
   * are automatically assigned in this way do not count toward the 100 reserved ports limit of a
   * container instance.
   */
  containerPort?: number;
  /**
   * The port number on the container instance to reserve for your container. If you specify a
   * containerPortRange, leave this field empty and the value of the hostPort is set as follows: For
   * containers in a task with the awsvpc network mode, the hostPort is set to the same value as the
   * containerPort. This is a static mapping strategy. For containers in a task with the bridge
   * network mode, the Amazon ECS agent finds open ports on the host and automatically binds them to
   * the container ports. This is a dynamic mapping strategy. If you use containers in a task with
   * the awsvpc or host network mode, the
   */
  hostPort?: number;
  /**
   * The protocol that's used for the port mapping. Valid values are tcp and udp (case-sensitive).
   * The default is tcp. Amazon ECS treats any other specified value as tcp. protocol is immutable
   * in a Service Connect service. To update this field, you must delete and redeploy the service.
   */
  protocol?: ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi;
  /**
   * The name that's used for the port mapping. This parameter is the name that you use in the
   * serviceConnectConfiguration and the vpcLatticeConfigurations of a service. The name can include
   * up to 64 characters. The characters can include lowercase letters, numbers, underscores (_),
   * and hyphens (-). The name can't start with a hyphen.
   */
  name?: string;
  /**
   * The application protocol that's used for the port mapping. This parameter only applies to
   * Service Connect. We recommend that you set this parameter to be consistent with the protocol
   * that your application uses. If you set this parameter, Amazon ECS adds protocol-specific
   * connection handling to the Service Connect proxy. If you set this parameter, Amazon ECS adds
   * protocol-specific telemetry in the Amazon ECS console and CloudWatch. If you don't set a value
   * for this parameter, then TCP is used. However, Amazon ECS doesn't add protocol-specific
   * telemetry for TCP. appProtocol is immutable in a Ser
   */
  appProtocol?: AppProtocol;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portMappingSchema: Schema<PortMapping> = s.object<PortMapping>(
  {
    containerPort: s.optional(s.int()),
    hostPort: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolAmazonEc2ContainerServiceTaskDefinitionsApiSchema)),
    name: s.optional(s.string()),
    appProtocol: s.optional(s.lazy(() => appProtocolSchema)),
    containerPortRange: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
