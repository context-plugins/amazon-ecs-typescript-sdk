import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupProviderSchema,
  type AutoScalingGroupProvider,
} from "./auto-scaling-group-provider.js";
import {
  managedInstancesProviderSchema,
  type ManagedInstancesProvider,
} from "./managed-instances-provider.js";
import { statusCapacityProviderSchema, type StatusCapacityProvider } from "./status-capacity-provider.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAmazonEc2ContainerServiceCapacityProvidersApiSchema,
  type TypeAmazonEc2ContainerServiceCapacityProvidersApi,
} from "./type-amazon-ec2-container-service-capacity-providers-api.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type CapacityProvider = {
  /** The Amazon Resource Name (ARN) that identifies the capacity provider. */
  capacityProviderArn?: string;
  /** The name of the capacity provider. */
  name?: string;
  /**
   * The cluster that this capacity provider is associated with. Managed instances capacity
   * providers are cluster-scoped, meaning they can only be used within their associated cluster.
   * This is required for Managed instances.
   */
  cluster?: string;
  /**
   * The current status of the capacity provider. Only capacity providers in an ACTIVE state can be
   * used in a cluster. When a capacity provider is successfully deleted, it has an INACTIVE status.
   */
  status?: StatusCapacityProvider;
  autoScalingGroupProvider?: AutoScalingGroupProvider;
  managedInstancesProvider?: ManagedInstancesProvider;
  /**
   * The update status of the capacity provider. The following are the possible states that is
   * returned. DELETE_IN_PROGRESS The capacity provider is in the process of being deleted.
   * DELETE_COMPLETE The capacity provider was successfully deleted and has an INACTIVE status.
   * DELETE_FAILED The capacity provider can't be deleted. The update status reason provides further
   * details about why the delete failed.
   */
  updateStatus?: UpdateStatus;
  /**
   * The update status reason. This provides further details about the update status for the
   * capacity provider.
   */
  updateStatusReason?: string;
  /**
   * The metadata that you apply to the capacity provider to help you categorize and organize it.
   * Each tag consists of a key and an optional value. You define both. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Generall
   */
  tags?: Tag[];
  /**
   * The type of capacity provider. For Amazon ECS Managed Instances, this value is
   * MANAGED_INSTANCES, indicating that Amazon ECS manages the underlying Amazon EC2 instances on
   * your behalf.
   */
  type?: TypeAmazonEc2ContainerServiceCapacityProvidersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityProviderSchema: Schema<CapacityProvider> = s.object<CapacityProvider>(
  {
    capacityProviderArn: s.optional(s.string()),
    name: s.optional(s.string()),
    cluster: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusCapacityProviderSchema)),
    autoScalingGroupProvider: s.optional(s.lazy(() => autoScalingGroupProviderSchema)),
    managedInstancesProvider: s.optional(s.lazy(() => managedInstancesProviderSchema)),
    updateStatus: s.optional(s.lazy(() => updateStatusSchema)),
    updateStatusReason: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    type: s.optional(s.lazy(() => typeAmazonEc2ContainerServiceCapacityProvidersApiSchema)),
  },
  { additionalProperties: s.json() },
);
