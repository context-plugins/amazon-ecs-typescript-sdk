import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedInstancesNetworkConfiguration = {
  /**
   * The list of subnet IDs where Amazon ECS can launch Amazon ECS Managed Instances. Instances are
   * distributed across the specified subnets for high availability. All subnets must be in the same
   * VPC.
   */
  subnets?: string[];
  /**
   * The list of security group IDs to apply to Amazon ECS Managed Instances. These security groups
   * control the network traffic allowed to and from the instances.
   */
  securityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedInstancesNetworkConfigurationSchema: Schema<ManagedInstancesNetworkConfiguration> =
  s.object<ManagedInstancesNetworkConfiguration>(
    {
      subnets: s.optional(s.array(s.string())),
      securityGroups: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
