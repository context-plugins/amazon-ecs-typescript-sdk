import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  includeAmazonEc2ContainerServiceClustersApiSchema,
  type IncludeAmazonEc2ContainerServiceClustersApi,
} from "./include-amazon-ec2-container-service-clusters-api.js";

export type DescribeClustersRequest = {
  /**
   * A list of up to 100 cluster names or full cluster Amazon Resource Name (ARN) entries. If you do
   * not specify a cluster, the default cluster is assumed.
   */
  clusters?: string[];
  /**
   * Determines whether to include additional information about the clusters in the response. If
   * this field is omitted, this information isn't included. If ATTACHMENTS is specified, the
   * attachments for the container instances or tasks within the cluster are included, for example
   * the capacity providers. If SETTINGS is specified, the settings for the cluster are included. If
   * CONFIGURATIONS is specified, the configuration for the cluster is included. If STATISTICS is
   * specified, the task and service count is included, separated by launch type. If TAGS is
   * specified, the metadata tags associated with the
   */
  include?: IncludeAmazonEc2ContainerServiceClustersApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClustersRequestSchema: Schema<DescribeClustersRequest> =
  s.object<DescribeClustersRequest>(
    {
      clusters: s.optional(s.array(s.string())),
      include: s.optional(s.array(s.lazy(() => includeAmazonEc2ContainerServiceClustersApiSchema))),
    },
    { additionalProperties: s.json() },
  );
