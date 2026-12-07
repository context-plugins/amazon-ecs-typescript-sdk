import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcLatticeAdvancedConfigurationSchema,
  type VpcLatticeAdvancedConfiguration,
} from "./vpc-lattice-advanced-configuration.js";

export type VpcLatticeConfiguration = {
  /**
   * The ARN of the IAM role to associate with this VPC Lattice configuration. This is the Amazon
   * ECS infrastructure IAM role that is used to manage your VPC Lattice infrastructure.
   */
  roleArn: string;
  /**
   * The full Amazon Resource Name (ARN) of the target group or groups associated with the VPC
   * Lattice configuration that the Amazon ECS tasks will be registered to.
   */
  targetGroupArn: string;
  /**
   * The name of the port mapping to register in the VPC Lattice target group. This is the name of
   * the portMapping you defined in your task definition.
   */
  portName: string;
  advancedConfiguration?: VpcLatticeAdvancedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcLatticeConfigurationSchema: Schema<VpcLatticeConfiguration> =
  s.object<VpcLatticeConfiguration>(
    {
      roleArn: s.string(),
      targetGroupArn: s.string(),
      portName: s.string(),
      advancedConfiguration: s.optional(s.lazy(() => vpcLatticeAdvancedConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
