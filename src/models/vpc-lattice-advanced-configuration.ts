import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcLatticeAdvancedConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the alternate target group associated with the VPC Lattice
   * Configuration for Amazon ECS blue/green deployments.
   */
  alternateTargetGroupArn?: string;
  /**
   * The Amazon Resource Name (ARN) that identifies the production listener rule or listener for
   * routing production traffic.
   */
  productionListenerRule?: string;
  /**
   * The Amazon Resource Name (ARN) that identifies the test listener rule or listener for routing
   * test traffic.
   */
  testListenerRule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcLatticeAdvancedConfigurationSchema: Schema<VpcLatticeAdvancedConfiguration> =
  s.object<VpcLatticeAdvancedConfiguration>(
    {
      alternateTargetGroupArn: s.optional(s.string()),
      productionListenerRule: s.optional(s.string()),
      testListenerRule: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
