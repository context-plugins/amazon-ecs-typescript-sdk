import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  includeAmazonEc2ContainerServiceContainerInstancesApiSchema,
  type IncludeAmazonEc2ContainerServiceContainerInstancesApi,
} from "./include-amazon-ec2-container-service-container-instances-api.js";

export type DescribeContainerInstancesRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container
   * instances to describe. If you do not specify a cluster, the default cluster is assumed. This
   * parameter is required if the container instance or container instances you are describing were
   * launched in any cluster other than the default cluster.
   */
  cluster?: string;
  /** A list of up to 100 container instance IDs or full Amazon Resource Name (ARN) entries. */
  containerInstances: string[];
  /**
   * Specifies whether you want to see the resource tags for the container instance. If TAGS is
   * specified, the tags are included in the response. If CONTAINER_INSTANCE_HEALTH is specified,
   * the container instance health is included in the response. If this field is omitted, tags and
   * container instance health status aren't included in the response.
   */
  include?: IncludeAmazonEc2ContainerServiceContainerInstancesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerInstancesRequestSchema: Schema<DescribeContainerInstancesRequest> =
  s.object<DescribeContainerInstancesRequest>(
    {
      cluster: s.optional(s.string()),
      containerInstances: s.array(s.string()),
      include: s.optional(s.array(s.lazy(() => includeAmazonEc2ContainerServiceContainerInstancesApiSchema))),
    },
    { additionalProperties: s.json() },
  );
