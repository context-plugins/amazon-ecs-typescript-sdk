import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceRevisionLoadBalancerSchema,
  type ServiceRevisionLoadBalancer,
} from "./service-revision-load-balancer.js";
import {
  serviceRevisionVpcLatticeConfigurationSchema,
  type ServiceRevisionVpcLatticeConfiguration,
} from "./service-revision-vpc-lattice-configuration.js";

export type ResolvedConfiguration = {
  /**
   * The resolved load balancer configuration for the service revision. This includes information
   * about which target groups serve traffic and which listener rules direct traffic to them.
   */
  loadBalancers?: ServiceRevisionLoadBalancer[];
  /**
   * The resolved VPC Lattice configuration for the service revision. This includes information
   * about which target groups serve traffic and which listener rules direct traffic to them.
   */
  vpcLatticeConfigurations?: ServiceRevisionVpcLatticeConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolvedConfigurationSchema: Schema<ResolvedConfiguration> = s.object<ResolvedConfiguration>(
  {
    loadBalancers: s.optional(s.array(s.lazy(() => serviceRevisionLoadBalancerSchema))),
    vpcLatticeConfigurations: s.optional(s.array(s.lazy(() => serviceRevisionVpcLatticeConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
