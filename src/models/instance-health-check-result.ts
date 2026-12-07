import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonEc2ContainerServiceContainerInstancesApiSchema,
  type StatusAmazonEc2ContainerServiceContainerInstancesApi,
} from "./status-amazon-ec2-container-service-container-instances-api.js";
import {
  typeAmazonEc2ContainerServiceContainerInstancesApiSchema,
  type TypeAmazonEc2ContainerServiceContainerInstancesApi,
} from "./type-amazon-ec2-container-service-container-instances-api.js";

export type InstanceHealthCheckResult = {
  /** The type of container instance health status that was verified. */
  type?: TypeAmazonEc2ContainerServiceContainerInstancesApi;
  /** The container instance health status. */
  status?: StatusAmazonEc2ContainerServiceContainerInstancesApi;
  /** The reason for the container instance health status. */
  statusReason?: string;
  /** The Unix timestamp for when the container instance health status was last updated. */
  lastUpdated?: Date;
  /** The Unix timestamp for when the container instance health status last changed. */
  lastStatusChange?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceHealthCheckResultSchema: Schema<InstanceHealthCheckResult> =
  s.object<InstanceHealthCheckResult>(
    {
      type: s.optional(s.lazy(() => typeAmazonEc2ContainerServiceContainerInstancesApiSchema)),
      status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceContainerInstancesApiSchema)),
      statusReason: s.optional(s.string()),
      lastUpdated: s.optional(s.dateTime()),
      lastStatusChange: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
