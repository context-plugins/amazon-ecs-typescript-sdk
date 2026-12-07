import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceRegistry = {
  /**
   * The Amazon Resource Name (ARN) of the service registry. The currently supported service
   * registry is Cloud Map. For more information, see CreateService.
   */
  registryArn?: string;
  /**
   * The port value used if your service discovery service specified an SRV record. This field might
   * be used if both the awsvpc network mode and SRV records are used.
   */
  port?: number;
  /**
   * The container name value to be used for your service discovery service. It's already specified
   * in the task definition. If the task definition that your service task specifies uses the bridge
   * or host network mode, you must specify a containerName and containerPort combination from the
   * task definition. If the task definition that your service task specifies uses the awsvpc
   * network mode and a type SRV DNS record is used, you must specify either a containerName and
   * containerPort combination or a port value. However, you can't specify both.
   */
  containerName?: string;
  /**
   * The port value to be used for your service discovery service. It's already specified in the
   * task definition. If the task definition your service task specifies uses the bridge or host
   * network mode, you must specify a containerName and containerPort combination from the task
   * definition. If the task definition your service task specifies uses the awsvpc network mode and
   * a type SRV DNS record is used, you must specify either a containerName and containerPort
   * combination or a port value. However, you can't specify both.
   */
  containerPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceRegistrySchema: Schema<ServiceRegistry> = s.object<ServiceRegistry>(
  {
    registryArn: s.optional(s.string()),
    port: s.optional(s.int()),
    containerName: s.optional(s.string()),
    containerPort: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
