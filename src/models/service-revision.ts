import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { containerImageSchema, type ContainerImage } from "./container-image.js";
import {
  deploymentEphemeralStorageSchema,
  type DeploymentEphemeralStorage,
} from "./deployment-ephemeral-storage.js";
import { ecsManagedResourcesSchema, type EcsManagedResources } from "./ecs-managed-resources.js";
import { gatewayConnectorSchema, type GatewayConnector } from "./gateway-connector.js";
import {
  launchTypeAmazonEc2ContainerServiceOperationsApiSchema,
  type LaunchTypeAmazonEc2ContainerServiceOperationsApi,
} from "./launch-type-amazon-ec2-container-service-operations-api.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";
import { monitoringConfigurationSchema, type MonitoringConfiguration } from "./monitoring-configuration.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { resolvedConfigurationSchema, type ResolvedConfiguration } from "./resolved-configuration.js";
import {
  serviceConnectConfigurationSchema,
  type ServiceConnectConfiguration,
} from "./service-connect-configuration.js";
import { serviceRegistrySchema, type ServiceRegistry } from "./service-registry.js";
import {
  serviceRevisionOverridesSchema,
  type ServiceRevisionOverrides,
} from "./service-revision-overrides.js";
import {
  serviceVolumeConfigurationSchema,
  type ServiceVolumeConfiguration,
} from "./service-volume-configuration.js";
import { vpcLatticeConfigurationSchema, type VpcLatticeConfiguration } from "./vpc-lattice-configuration.js";

export type ServiceRevision = {
  /** The ARN of the service revision. */
  serviceRevisionArn?: string;
  /** The ARN of the service for the service revision. */
  serviceArn?: string;
  /** The ARN of the cluster that hosts the service. */
  clusterArn?: string;
  /** The task definition the service revision uses. */
  taskDefinition?: string;
  /** The capacity provider strategy the service revision uses. */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /** The launch type the service revision uses. */
  launchType?: LaunchTypeAmazonEc2ContainerServiceOperationsApi;
  /** For the Fargate launch type, the platform version the service revision uses. */
  platformVersion?: string;
  /** The platform family the service revision uses. */
  platformFamily?: string;
  /** The load balancers the service revision uses. */
  loadBalancers?: LoadBalancer[];
  /** The service registries (for Service Discovery) the service revision uses. */
  serviceRegistries?: ServiceRegistry[];
  networkConfiguration?: NetworkConfiguration;
  /** The container images the service revision uses. */
  containerImages?: ContainerImage[];
  /** Indicates whether Runtime Monitoring is turned on. */
  guardDutyEnabled?: boolean;
  serviceConnectConfiguration?: ServiceConnectConfiguration;
  /** The volumes that are configured at deployment that the service revision uses. */
  volumeConfigurations?: ServiceVolumeConfiguration[];
  fargateEphemeralStorage?: DeploymentEphemeralStorage;
  /** The time that the service revision was created. The format is yyyy-mm-dd HH:mm:ss.SSSSS. */
  createdAt?: Date;
  /** The VPC Lattice configuration for the service revision. */
  vpcLatticeConfigurations?: VpcLatticeConfiguration[];
  resolvedConfiguration?: ResolvedConfiguration;
  ecsManagedResources?: EcsManagedResources;
  overrides?: ServiceRevisionOverrides;
  /** The gateway connectors that are associated with the service revision. */
  gatewayConnectors?: GatewayConnector[];
  monitoring?: MonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceRevisionSchema: Schema<ServiceRevision> = s.object<ServiceRevision>(
  {
    serviceRevisionArn: s.optional(s.string()),
    serviceArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    taskDefinition: s.optional(s.string()),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    launchType: s.optional(s.lazy(() => launchTypeAmazonEc2ContainerServiceOperationsApiSchema)),
    platformVersion: s.optional(s.string()),
    platformFamily: s.optional(s.string()),
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    serviceRegistries: s.optional(s.array(s.lazy(() => serviceRegistrySchema))),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    containerImages: s.optional(s.array(s.lazy(() => containerImageSchema))),
    guardDutyEnabled: s.optional(s.boolean()),
    serviceConnectConfiguration: s.optional(s.lazy(() => serviceConnectConfigurationSchema)),
    volumeConfigurations: s.optional(s.array(s.lazy(() => serviceVolumeConfigurationSchema))),
    fargateEphemeralStorage: s.optional(s.lazy(() => deploymentEphemeralStorageSchema)),
    createdAt: s.optional(s.dateTime()),
    vpcLatticeConfigurations: s.optional(s.array(s.lazy(() => vpcLatticeConfigurationSchema))),
    resolvedConfiguration: s.optional(s.lazy(() => resolvedConfigurationSchema)),
    ecsManagedResources: s.optional(s.lazy(() => ecsManagedResourcesSchema)),
    overrides: s.optional(s.lazy(() => serviceRevisionOverridesSchema)),
    gatewayConnectors: s.optional(s.array(s.lazy(() => gatewayConnectorSchema))),
    monitoring: s.optional(s.lazy(() => monitoringConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
