import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema,
  type TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi,
} from "./type-amazon-ec2-container-service-amazon-ecs-amazon-elastic-container-service-ecs-api-api.js";

export type ThresholdConfiguration = {
  /**
   * Determines how Amazon ECS uses value to calculate the failure threshold. For the percentage
   * types (BOUNDED_PERCENT and UNBOUNDED_PERCENT), Amazon ECS multiplies value by the latest
   * service desired count. For COUNT, Amazon ECS uses value directly as the threshold. The default
   * is BOUNDED_PERCENT.
   */
  type: TypeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi;
  /**
   * Specifies the integer that Amazon ECS uses to calculate the failure threshold. When type is
   * COUNT, this value is the failure threshold itself. When type is a percentage type, Amazon ECS
   * multiplies this value by the latest service desired count to produce the failure threshold. The
   * default is 50.
   */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thresholdConfigurationSchema: Schema<ThresholdConfiguration> = s.object<ThresholdConfiguration>(
  {
    type: typeAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema,
    value: s.int(),
  },
  { additionalProperties: s.json() },
);
