import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRepairConfigurationSchema, type AutoRepairConfiguration } from "./auto-repair-configuration.js";
import {
  infrastructureOptimizationSchema,
  type InfrastructureOptimization,
} from "./infrastructure-optimization.js";
import { instanceLaunchTemplateSchema, type InstanceLaunchTemplate } from "./instance-launch-template.js";
import {
  propagateTagsAmazonEc2ContainerServiceCapacityProvidersApiSchema,
  type PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi,
} from "./propagate-tags-amazon-ec2-container-service-capacity-providers-api.js";

export type ManagedInstancesProvider = {
  /**
   * The Amazon Resource Name (ARN) of the infrastructure role that Amazon ECS assumes to manage
   * instances. This role must include permissions for Amazon EC2 instance lifecycle management,
   * networking, and any additional Amazon Web Services services required for your workloads. For
   * more information, see Amazon ECS infrastructure IAM role in the Amazon ECS Developer Guide.
   */
  infrastructureRoleArn?: string;
  instanceLaunchTemplate?: InstanceLaunchTemplate;
  /**
   * Determines whether tags from the capacity provider are automatically applied to Amazon ECS
   * Managed Instances. This helps with cost allocation and resource management by ensuring
   * consistent tagging across your infrastructure.
   */
  propagateTags?: PropagateTagsAmazonEc2ContainerServiceCapacityProvidersApi;
  infrastructureOptimization?: InfrastructureOptimization;
  autoRepairConfiguration?: AutoRepairConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedInstancesProviderSchema: Schema<ManagedInstancesProvider> =
  s.object<ManagedInstancesProvider>(
    {
      infrastructureRoleArn: s.optional(s.string()),
      instanceLaunchTemplate: s.optional(s.lazy(() => instanceLaunchTemplateSchema)),
      propagateTags: s.optional(
        s.lazy(() => propagateTagsAmazonEc2ContainerServiceCapacityProvidersApiSchema),
      ),
      infrastructureOptimization: s.optional(s.lazy(() => infrastructureOptimizationSchema)),
      autoRepairConfiguration: s.optional(s.lazy(() => autoRepairConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
