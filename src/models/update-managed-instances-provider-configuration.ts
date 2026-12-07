import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRepairConfigurationSchema, type AutoRepairConfiguration } from "./auto-repair-configuration.js";
import {
  infrastructureOptimizationSchema,
  type InfrastructureOptimization,
} from "./infrastructure-optimization.js";
import {
  instanceLaunchTemplateUpdateSchema,
  type InstanceLaunchTemplateUpdate,
} from "./instance-launch-template-update.js";
import {
  propagateTagsUpdateManagedInstancesProviderConfigurationSchema,
  type PropagateTagsUpdateManagedInstancesProviderConfiguration,
} from "./propagate-tags-update-managed-instances-provider-configuration.js";

export type UpdateManagedInstancesProviderConfiguration = {
  /**
   * The updated Amazon Resource Name (ARN) of the infrastructure role. The new role must have the
   * necessary permissions to manage instances and access required Amazon Web Services services. For
   * more information, see Amazon ECS infrastructure IAM role in the Amazon ECS Developer Guide.
   */
  infrastructureRoleArn: string;
  instanceLaunchTemplate: InstanceLaunchTemplateUpdate;
  /**
   * The updated tag propagation setting. When changed, this affects only new instances launched
   * after the update.
   */
  propagateTags?: PropagateTagsUpdateManagedInstancesProviderConfiguration;
  infrastructureOptimization?: InfrastructureOptimization;
  autoRepairConfiguration?: AutoRepairConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateManagedInstancesProviderConfigurationSchema: Schema<UpdateManagedInstancesProviderConfiguration> =
  s.object<UpdateManagedInstancesProviderConfiguration>(
    {
      infrastructureRoleArn: s.string(),
      instanceLaunchTemplate: instanceLaunchTemplateUpdateSchema,
      propagateTags: s.optional(s.lazy(() => propagateTagsUpdateManagedInstancesProviderConfigurationSchema)),
      infrastructureOptimization: s.optional(s.lazy(() => infrastructureOptimizationSchema)),
      autoRepairConfiguration: s.optional(s.lazy(() => autoRepairConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
