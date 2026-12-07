import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedConfigurationSchema, type AdvancedConfiguration } from "./advanced-configuration.js";

export type LoadBalancer = {
  /**
   * The full Amazon Resource Name (ARN) of the Elastic Load Balancing target group or groups
   * associated with a service or task set. A target group ARN is only specified when using an
   * Application Load Balancer or Network Load Balancer. For services using the ECS deployment
   * controller, you can specify one or multiple target groups. For more information, see
   * Registering multiple target groups with a service in the Amazon Elastic Container Service
   * Developer Guide. For services using the CODE_DEPLOY deployment controller, you're required to
   * define two target groups for the load balancer. For more infor
   */
  targetGroupArn?: string;
  /**
   * The name of the load balancer to associate with the Amazon ECS service or task set. If you are
   * using an Application Load Balancer or a Network Load Balancer the load balancer name parameter
   * should be omitted.
   */
  loadBalancerName?: string;
  /**
   * The name of the container (as it appears in a container definition) to associate with the load
   * balancer. You need to specify the container name when configuring the target group for an
   * Amazon ECS load balancer.
   */
  containerName?: string;
  /**
   * The port on the container to associate with the load balancer. This port must correspond to a
   * containerPort in the task definition the tasks in the service are using. For tasks that use the
   * EC2 launch type, the container instance they're launched on must allow ingress traffic on the
   * hostPort of the port mapping.
   */
  containerPort?: number;
  advancedConfiguration?: AdvancedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerSchema: Schema<LoadBalancer> = s.object<LoadBalancer>(
  {
    targetGroupArn: s.optional(s.string()),
    loadBalancerName: s.optional(s.string()),
    containerName: s.optional(s.string()),
    containerPort: s.optional(s.int()),
    advancedConfiguration: s.optional(s.lazy(() => advancedConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
