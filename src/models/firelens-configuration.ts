import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
  type TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
} from "./type-amazon-ec2-container-service-daemon-task-definition-api.js";

export type FirelensConfiguration = {
  /** The log router to use. The valid values are fluentd or fluentbit. */
  type: TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi;
  /**
   * The options to use when configuring the log router. This field is optional and can be used to
   * specify a custom configuration file or to add additional metadata, such as the task, task
   * definition, cluster, and container instance details to the log event. If specified, the syntax
   * to use is
   * "options":{"enable-ecs-log-metadata":"true|false","config-file-type:"s3|file","config-file-value":"arn:aws:s3:::mybucket/fluent.conf|filepath"}.
   * For more information, see Creating a task definition that uses a FireLens configuration in the
   * Amazon Elastic Container Service Developer Guide. Tasks hosted on Farga
   */
  options?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firelensConfigurationSchema: Schema<FirelensConfiguration> = s.object<FirelensConfiguration>(
  {
    type: typeAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
    options: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
