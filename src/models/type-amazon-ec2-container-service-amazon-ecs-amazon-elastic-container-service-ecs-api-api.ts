import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how Amazon ECS uses value to calculate the failure threshold. For the percentage types
 * (BOUNDED_PERCENT and UNBOUNDED_PERCENT), Amazon ECS multiplies value by the latest service
 * desired count. For COUNT, Amazon ECS uses value directly as the threshold. The default is
 * BOUNDED_PERCENT.
 */
export const TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi = {
  Count: "COUNT",
  BoundedPercent: "BOUNDED_PERCENT",
  UnboundedPercent: "UNBOUNDED_PERCENT",
} as const;
export type TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi =
  | (typeof TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi)[keyof typeof TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi]
  | (string & {});

export const typeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema: EnumSchema<TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi> =
  s.enumOf<TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi>(
    TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi,
  );
