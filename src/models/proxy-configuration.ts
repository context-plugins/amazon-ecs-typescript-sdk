import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { typeProxyConfigurationSchema, type TypeProxyConfiguration } from "./type-proxy-configuration.js";

export type ProxyConfiguration = {
  /** The proxy type. The only supported value is APPMESH. */
  type?: TypeProxyConfiguration;
  /** The name of the container that will serve as the App Mesh proxy. */
  containerName: string;
  /**
   * The set of network configuration parameters to provide the Container Network Interface (CNI)
   * plugin, specified as key-value pairs. IgnoredUID - (Required) The user ID (UID) of the proxy
   * container as defined by the user parameter in a container definition. This is used to ensure
   * the proxy ignores its own traffic. If IgnoredGID is specified, this field can be empty.
   * IgnoredGID - (Required) The group ID (GID) of the proxy container as defined by the user
   * parameter in a container definition. This is used to ensure the proxy ignores its own traffic.
   * If IgnoredUID is specified, this field can be emp
   */
  properties?: KeyValuePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proxyConfigurationSchema: Schema<ProxyConfiguration> = s.object<ProxyConfiguration>(
  {
    type: s.optional(s.lazy(() => typeProxyConfigurationSchema)),
    containerName: s.string(),
    properties: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
  },
  { additionalProperties: s.json() },
);
