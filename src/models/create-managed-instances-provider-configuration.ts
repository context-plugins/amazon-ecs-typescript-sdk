import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRepairConfigurationSchema, type AutoRepairConfiguration } from "./auto-repair-configuration.js";
import {
  infrastructureOptimizationSchema,
  type InfrastructureOptimization,
} from "./infrastructure-optimization.js";
import { instanceLaunchTemplateSchema, type InstanceLaunchTemplate } from "./instance-launch-template.js";
import {
  propagateTagsCreateManagedInstancesProviderConfigurationSchema,
  type PropagateTagsCreateManagedInstancesProviderConfiguration,
} from "./propagate-tags-create-managed-instances-provider-configuration.js";

export type CreateManagedInstancesProviderConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the infrastructure role that Amazon ECS uses to manage
   * instances on your behalf. This role must have permissions to launch, terminate, and manage
   * Amazon EC2 instances, as well as access to other Amazon Web Services services required for
   * Amazon ECS Managed Instances functionality. For more information, see Amazon ECS infrastructure
   * IAM role in the Amazon ECS Developer Guide.
   */
  infrastructureRoleArn: string;
  instanceLaunchTemplate: InstanceLaunchTemplate;
  /**
   * Specifies whether to propagate tags from the capacity provider to the Amazon ECS Managed
   * Instances. When enabled, tags applied to the capacity provider are automatically applied to all
   * instances launched by this provider.
   */
  propagateTags?: PropagateTagsCreateManagedInstancesProviderConfiguration;
  infrastructureOptimization?: InfrastructureOptimization;
  autoRepairConfiguration?: AutoRepairConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createManagedInstancesProviderConfigurationSchema: Schema<CreateManagedInstancesProviderConfiguration> =
  s.object<CreateManagedInstancesProviderConfiguration>(
    {
      infrastructureRoleArn: s.string(),
      instanceLaunchTemplate: instanceLaunchTemplateSchema,
      propagateTags: s.optional(s.lazy(() => propagateTagsCreateManagedInstancesProviderConfigurationSchema)),
      infrastructureOptimization: s.optional(s.lazy(() => infrastructureOptimizationSchema)),
      autoRepairConfiguration: s.optional(s.lazy(() => autoRepairConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
