import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  serviceConnectAccessLogConfigurationSchema,
  type ServiceConnectAccessLogConfiguration,
} from "./service-connect-access-log-configuration.js";
import {
  serviceConnectContainerConfigurationSchema,
  type ServiceConnectContainerConfiguration,
} from "./service-connect-container-configuration.js";
import { serviceConnectServiceSchema, type ServiceConnectService } from "./service-connect-service.js";

export type ServiceConnectConfiguration = {
  /** Specifies whether to use Service Connect with this service. */
  enabled: boolean;
  /**
   * The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace for use with
   * Service Connect. The namespace must be in the same Amazon Web Services Region as the Amazon ECS
   * service and cluster. The type of namespace doesn't affect Service Connect. For more information
   * about Cloud Map, see Working with Services in the Cloud Map Developer Guide.
   */
  namespace?: string;
  /**
   * The list of Service Connect service objects. These are names and aliases (also known as
   * endpoints) that are used by other Amazon ECS services to connect to this service. This field is
   * not required for a "client" Amazon ECS service that's a member of a namespace only to connect
   * to other services within the namespace. An example of this would be a frontend application that
   * accepts incoming requests from either a load balancer that's attached to the service or by
   * other means. An object selects a port from the task definition, assigns a name for the Cloud
   * Map service, and a list of aliases (endpoi
   */
  services?: ServiceConnectService[];
  logConfiguration?: LogConfiguration;
  accessLogConfiguration?: ServiceConnectAccessLogConfiguration;
  /**
   * The settings for the Service Connect proxy container that Amazon ECS adds to each task in this
   * service. Each object in the list sets exactly one setting, and each setting can appear only
   * once in the list. Your changes to these settings apply only to tasks that Amazon ECS launches
   * after you update the service. Your running tasks keep their existing settings until Amazon ECS
   * replaces them. If you update the serviceConnectConfiguration of your service and don't include
   * containerConfigurations, the proxy container settings return to their defaults.
   */
  containerConfigurations?: ServiceConnectContainerConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectConfigurationSchema: Schema<ServiceConnectConfiguration> =
  s.object<ServiceConnectConfiguration>(
    {
      enabled: s.boolean(),
      namespace: s.optional(s.string()),
      services: s.optional(s.array(s.lazy(() => serviceConnectServiceSchema))),
      logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
      accessLogConfiguration: s.optional(s.lazy(() => serviceConnectAccessLogConfigurationSchema)),
      containerConfigurations: s.optional(s.array(s.lazy(() => serviceConnectContainerConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
