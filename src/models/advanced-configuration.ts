import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdvancedConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the alternate target group for Amazon ECS blue/green
   * deployments.
   */
  alternateTargetGroupArn?: string;
  /**
   * The Amazon Resource Name (ARN) that that identifies the production listener rule (in the case
   * of an Application Load Balancer) or listener (in the case for an Network Load Balancer) for
   * routing production traffic.
   */
  productionListenerRule?: string;
  /**
   * The Amazon Resource Name (ARN) that identifies ) that identifies the test listener rule (in the
   * case of an Application Load Balancer) or listener (in the case for an Network Load Balancer)
   * for routing test traffic.
   */
  testListenerRule?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants Amazon ECS permission to call the
   * Elastic Load Balancing APIs for you.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedConfigurationSchema: Schema<AdvancedConfiguration> = s.object<AdvancedConfiguration>(
  {
    alternateTargetGroupArn: s.optional(s.string()),
    productionListenerRule: s.optional(s.string()),
    testListenerRule: s.optional(s.string()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
