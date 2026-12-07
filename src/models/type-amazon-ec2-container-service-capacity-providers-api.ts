import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of capacity provider. For Amazon ECS Managed Instances, this value is MANAGED_INSTANCES,
 * indicating that Amazon ECS manages the underlying Amazon EC2 instances on your behalf.
 */
export const TypeAmazonEc2ContainerServiceCapacityProvidersApi = {
  Ec2Autoscaling: "EC2_AUTOSCALING",
  ManagedInstances: "MANAGED_INSTANCES",
  Fargate: "FARGATE",
  FargateSpot: "FARGATE_SPOT",
} as const;
export type TypeAmazonEc2ContainerServiceCapacityProvidersApi =
  | (typeof TypeAmazonEc2ContainerServiceCapacityProvidersApi)[keyof typeof TypeAmazonEc2ContainerServiceCapacityProvidersApi]
  | (string & {});

export const typeAmazonEc2ContainerServiceCapacityProvidersApiSchema: EnumSchema<TypeAmazonEc2ContainerServiceCapacityProvidersApi> =
  s.enumOf<TypeAmazonEc2ContainerServiceCapacityProvidersApi>(
    TypeAmazonEc2ContainerServiceCapacityProvidersApi,
  );
