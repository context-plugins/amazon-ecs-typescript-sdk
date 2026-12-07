import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used for the network binding. */
export const ProtocolAmazonEc2ContainerServiceOperationsApi = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type ProtocolAmazonEc2ContainerServiceOperationsApi =
  | (typeof ProtocolAmazonEc2ContainerServiceOperationsApi)[keyof typeof ProtocolAmazonEc2ContainerServiceOperationsApi]
  | (string & {});

export const protocolAmazonEc2ContainerServiceOperationsApiSchema: EnumSchema<ProtocolAmazonEc2ContainerServiceOperationsApi> =
  s.enumOf<ProtocolAmazonEc2ContainerServiceOperationsApi>(ProtocolAmazonEc2ContainerServiceOperationsApi);
