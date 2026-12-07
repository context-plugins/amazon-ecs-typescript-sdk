import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationRequestSchema,
  type CapacityReservationRequest,
} from "./capacity-reservation-request.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  managedInstancesLocalStorageConfigurationSchema,
  type ManagedInstancesLocalStorageConfiguration,
} from "./managed-instances-local-storage-configuration.js";
import {
  managedInstancesNetworkConfigurationSchema,
  type ManagedInstancesNetworkConfiguration,
} from "./managed-instances-network-configuration.js";
import {
  managedInstancesStorageConfigurationSchema,
  type ManagedInstancesStorageConfiguration,
} from "./managed-instances-storage-configuration.js";
import { monitoringSchema, type Monitoring } from "./monitoring.js";

export type InstanceLaunchTemplateUpdate = {
  /**
   * The updated Amazon Resource Name (ARN) of the instance profile. The new instance profile must
   * have the necessary permissions for your tasks. For more information, see Amazon ECS instance
   * profile for Managed Instances in the Amazon ECS Developer Guide.
   */
  ec2InstanceProfileArn?: string;
  networkConfiguration?: ManagedInstancesNetworkConfiguration;
  storageConfiguration?: ManagedInstancesStorageConfiguration;
  /**
   * Determines whether tags are propagated to the instance metadata service (IMDS) for Amazon EC2
   * instances launched by the Managed Instances capacity provider. When enabled, all tags
   * associated with the instance are available through the instance metadata service. When
   * disabled, tags are not propagated to IMDS. Disable this setting if your tags contain characters
   * that are not compatible with IMDS, such as /. IMDS requires tag keys to match the pattern
   * [0-9a-zA-Z\-_+=,.@:]{1,255}. The default value is true. For more information, see Work with
   * instance tags in instance metadata in the Amazon EC2 Us
   */
  instanceMetadataTagsPropagation?: boolean;
  localStorageConfiguration?: ManagedInstancesLocalStorageConfiguration;
  /**
   * CloudWatch provides two categories of monitoring: basic monitoring and detailed monitoring. By
   * default, your managed instance is configured for basic monitoring. You can optionally enable
   * detailed monitoring to help you more quickly identify and act on operational issues. You can
   * enable or turn off detailed monitoring at launch or when the managed instance is running or
   * stopped. For more information, see Detailed monitoring for Amazon ECS Managed Instances in the
   * Amazon ECS Developer Guide.
   */
  monitoring?: Monitoring;
  instanceRequirements?: InstanceRequirementsRequest;
  capacityReservations?: CapacityReservationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLaunchTemplateUpdateSchema: Schema<InstanceLaunchTemplateUpdate> =
  s.object<InstanceLaunchTemplateUpdate>(
    {
      ec2InstanceProfileArn: s.optional(s.string()),
      networkConfiguration: s.optional(s.lazy(() => managedInstancesNetworkConfigurationSchema)),
      storageConfiguration: s.optional(s.lazy(() => managedInstancesStorageConfigurationSchema)),
      instanceMetadataTagsPropagation: s.optional(s.boolean()),
      localStorageConfiguration: s.optional(s.lazy(() => managedInstancesLocalStorageConfigurationSchema)),
      monitoring: s.optional(s.lazy(() => monitoringSchema)),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      capacityReservations: s.optional(s.lazy(() => capacityReservationRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
