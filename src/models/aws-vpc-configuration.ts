import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assignPublicIpSchema, type AssignPublicIp } from "./assign-public-ip.js";

export type AwsVpcConfiguration = {
  /**
   * The IDs of the subnets associated with the task or service. There's a limit of 16 subnets that
   * can be specified. All specified subnets must be from the same VPC.
   */
  subnets: string[];
  /**
   * The IDs of the security groups associated with the task or service. If you don't specify a
   * security group, the default security group for the VPC is used. There's a limit of 5 security
   * groups that can be specified. All specified security groups must be from the same VPC.
   */
  securityGroups?: string[];
  /**
   * Whether the task's elastic network interface receives a public IP address. Consider the
   * following when you set this value: When you use create-service or update-service, the default
   * is DISABLED. When the service deploymentController is ECS, the value must be DISABLED.
   */
  assignPublicIp?: AssignPublicIp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsVpcConfigurationSchema: Schema<AwsVpcConfiguration> = s.object<AwsVpcConfiguration>(
  {
    subnets: s.array(s.string()),
    securityGroups: s.optional(s.array(s.string())),
    assignPublicIp: s.optional(s.lazy(() => assignPublicIpSchema)),
  },
  { additionalProperties: s.json() },
);
