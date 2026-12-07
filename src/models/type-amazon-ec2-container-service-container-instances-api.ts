import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of container instance health status that was verified. */
export const TypeAmazonEc2ContainerServiceContainerInstancesApi = {
  ContainerRuntime: "CONTAINER_RUNTIME",
  AcceleratedCompute: "ACCELERATED_COMPUTE",
  Daemon: "DAEMON",
  AgentConnectivity: "AGENT_CONNECTIVITY",
} as const;
export type TypeAmazonEc2ContainerServiceContainerInstancesApi =
  | (typeof TypeAmazonEc2ContainerServiceContainerInstancesApi)[keyof typeof TypeAmazonEc2ContainerServiceContainerInstancesApi]
  | (string & {});

export const typeAmazonEc2ContainerServiceContainerInstancesApiSchema: EnumSchema<TypeAmazonEc2ContainerServiceContainerInstancesApi> =
  s.enumOf<TypeAmazonEc2ContainerServiceContainerInstancesApi>(
    TypeAmazonEc2ContainerServiceContainerInstancesApi,
  );
