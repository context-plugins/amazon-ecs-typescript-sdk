import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that's used for the port mapping. Valid values are tcp and udp (case-sensitive). The
 * default is tcp. Amazon ECS treats any other specified value as tcp. protocol is immutable in a
 * Service Connect service. To update this field, you must delete and redeploy the service.
 */
export const ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const protocolAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi>(
    ProtocolAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
