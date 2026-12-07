import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConnectClientAliasSchema,
  type ServiceConnectClientAlias,
} from "./service-connect-client-alias.js";
import {
  serviceConnectTlsConfigurationSchema,
  type ServiceConnectTlsConfiguration,
} from "./service-connect-tls-configuration.js";
import { timeoutConfigurationSchema, type TimeoutConfiguration } from "./timeout-configuration.js";

export type ServiceConnectService = {
  /**
   * The portName must match the name of one of the portMappings from all the containers in the task
   * definition of this Amazon ECS service.
   */
  portName: string;
  /**
   * The discoveryName is the name of the new Cloud Map service that Amazon ECS creates for this
   * Amazon ECS service. This must be unique within the Cloud Map namespace. The name can contain up
   * to 64 characters. The name can include lowercase letters, numbers, underscores (_), and hyphens
   * (-). The name can't start with a hyphen. If the discoveryName isn't specified, the port mapping
   * name from the task definition is used in portName.namespace.
   */
  discoveryName?: string;
  /**
   * The list of client aliases for this Service Connect service. You use these to assign names that
   * can be used by client applications. The maximum number of client aliases that you can have in
   * this list is 1. Each alias ("endpoint") is a fully-qualified name and port number that other
   * Amazon ECS tasks ("clients") can use to connect to this service. Each name and port mapping
   * must be unique within the namespace. For each ServiceConnectService, you must provide at least
   * one clientAlias with one port.
   */
  clientAliases?: ServiceConnectClientAlias[];
  /**
   * The port number for the Service Connect proxy to listen on. Use the value of this field to
   * bypass the proxy for traffic on the port number specified in the named portMapping in the task
   * definition of this application, and then use it in your VPC security groups to allow traffic
   * into the proxy for this Amazon ECS service. In awsvpc mode and Fargate, the default value is
   * the container port number. The container port number is in the portMapping in the task
   * definition. In bridge mode, the default value is the ephemeral port of the Service Connect
   * proxy.
   */
  ingressPortOverride?: number;
  timeout?: TimeoutConfiguration;
  tls?: ServiceConnectTlsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectServiceSchema: Schema<ServiceConnectService> = s.object<ServiceConnectService>(
  {
    portName: s.string(),
    discoveryName: s.optional(s.string()),
    clientAliases: s.optional(s.array(s.lazy(() => serviceConnectClientAliasSchema))),
    ingressPortOverride: s.optional(s.int()),
    timeout: s.optional(s.lazy(() => timeoutConfigurationSchema)),
    tls: s.optional(s.lazy(() => serviceConnectTlsConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
