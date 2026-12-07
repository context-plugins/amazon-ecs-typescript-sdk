import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupProviderSchema,
  type AutoScalingGroupProvider,
} from "./auto-scaling-group-provider.js";
import {
  createManagedInstancesProviderConfigurationSchema,
  type CreateManagedInstancesProviderConfiguration,
} from "./create-managed-instances-provider-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCapacityProviderRequest = {
  /**
   * The name of the capacity provider. Up to 255 characters are allowed. They include letters (both
   * upper and lowercase letters), numbers, underscores (_), and hyphens (-). The name can't be
   * prefixed with "aws", "ecs", or "fargate".
   */
  name: string;
  /**
   * The name of the cluster to associate with the capacity provider. When you create a capacity
   * provider with Amazon ECS Managed Instances, it becomes available only within the specified
   * cluster.
   */
  cluster?: string;
  autoScalingGroupProvider?: AutoScalingGroupProvider;
  managedInstancesProvider?: CreateManagedInstancesProviderConfiguration;
  /**
   * The metadata that you apply to the capacity provider to categorize and organize them more
   * conveniently. Each tag consists of a key and an optional value. You define both of them. The
   * following basic restrictions apply to tags: Maximum number of tags per resource - 50 For each
   * resource, each tag key must be unique, and each tag key can have only one value. Maximum key
   * length - 128 Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8
   * If your tagging schema is used across multiple services and resources, remember that other
   * services may have restrictions on allowed c
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityProviderRequestSchema: Schema<CreateCapacityProviderRequest> =
  s.object<CreateCapacityProviderRequest>(
    {
      name: s.string(),
      cluster: s.optional(s.string()),
      autoScalingGroupProvider: s.optional(s.lazy(() => autoScalingGroupProviderSchema)),
      managedInstancesProvider: s.optional(s.lazy(() => createManagedInstancesProviderConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
