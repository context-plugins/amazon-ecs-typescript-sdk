import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityOptionTypeSchema, type CapacityOptionType } from "./capacity-option-type.js";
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

export type InstanceLaunchTemplate = {
  /**
   * The Amazon Resource Name (ARN) of the instance profile that Amazon ECS applies to Amazon ECS
   * Managed Instances. This instance profile must include the necessary permissions for your tasks
   * to access Amazon Web Services services and resources. For more information, see Amazon ECS
   * instance profile for Managed Instances in the Amazon ECS Developer Guide.
   */
  ec2InstanceProfileArn: string;
  networkConfiguration: ManagedInstancesNetworkConfiguration;
  storageConfiguration?: ManagedInstancesStorageConfiguration;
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
  /**
   * The capacity option type. This determines whether Amazon ECS launches On-Demand, Spot or
   * Capacity Reservation Instances for your managed instance capacity provider. Valid values are:
   * ON_DEMAND - Launches standard On-Demand Instances. On-Demand Instances provide predictable
   * pricing and availability. SPOT - Launches Spot Instances that use spare Amazon EC2 capacity at
   * reduced cost. Spot Instances can be interrupted by Amazon EC2 with a two-minute notification
   * when the capacity is needed back. RESERVED - Launches Instances using Amazon EC2 Capacity
   * Reservations. Capacity Reservations allow you to
   */
  capacityOptionType?: CapacityOptionType;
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
  instanceRequirements?: InstanceRequirementsRequest;
  /**
   * Determines whether to enable FIPS 140-2 validated cryptographic modules on EC2 instances
   * launched by the capacity provider. If true, instances use FIPS-compliant cryptographic
   * algorithms and modules for enhanced security compliance. If false, instances use standard
   * cryptographic implementations. If not specified, instances are launched with FIPS enabled in
   * Amazon Web Services GovCloud (US) regions and FIPS disabled in other regions.
   */
  fipsEnabled?: boolean;
  capacityReservations?: CapacityReservationRequest;
  /**
   * Specifies whether instances that this capacity provider launches have Nitro Sandbox enabled.
   * Enable this setting to run tasks that use the ISOLATED_SANDBOX or CONFIDENTIAL_SANDBOX
   * isolation mode. When you enable this setting, the capacity provider must include at least one
   * instance type that supports Nitro Sandbox. You can't enable this setting together with local
   * storage (the useLocalStorage setting in localStorageConfiguration). The default value is false.
   * For more information, see Isolated and confidential tasks in Amazon Elastic Container Service
   * Developer Guide.
   */
  nitroEnclavesEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLaunchTemplateSchema: Schema<InstanceLaunchTemplate> = s.object<InstanceLaunchTemplate>(
  {
    ec2InstanceProfileArn: s.string(),
    networkConfiguration: managedInstancesNetworkConfigurationSchema,
    storageConfiguration: s.optional(s.lazy(() => managedInstancesStorageConfigurationSchema)),
    localStorageConfiguration: s.optional(s.lazy(() => managedInstancesLocalStorageConfigurationSchema)),
    monitoring: s.optional(s.lazy(() => monitoringSchema)),
    capacityOptionType: s.optional(s.lazy(() => capacityOptionTypeSchema)),
    instanceMetadataTagsPropagation: s.optional(s.boolean()),
    instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
    fipsEnabled: s.optional(s.boolean()),
    capacityReservations: s.optional(s.lazy(() => capacityReservationRequestSchema)),
    nitroEnclavesEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
