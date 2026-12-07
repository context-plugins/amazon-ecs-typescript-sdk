import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeFirelensConfigurationSchema,
  type TypeFirelensConfiguration,
} from "./type-firelens-configuration.js";

export type FirelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApi = {
  /** The log router to use. The valid values are fluentd or fluentbit. */
  type: TypeFirelensConfiguration;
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

export const firelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApiSchema: Schema<FirelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.object<FirelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApi>(
    {
      type: typeFirelensConfigurationSchema,
      options: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
