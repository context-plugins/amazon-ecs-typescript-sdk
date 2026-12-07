import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the association. A new association is ACTIVE. */
export const StatusAmazonEc2ContainerServiceGatewayApi = {
  Active: "ACTIVE",
  Disassociating: "DISASSOCIATING",
  Inactive: "INACTIVE",
} as const;
export type StatusAmazonEc2ContainerServiceGatewayApi =
  | (typeof StatusAmazonEc2ContainerServiceGatewayApi)[keyof typeof StatusAmazonEc2ContainerServiceGatewayApi]
  | (string & {});

export const statusAmazonEc2ContainerServiceGatewayApiSchema: EnumSchema<StatusAmazonEc2ContainerServiceGatewayApi> =
  s.enumOf<StatusAmazonEc2ContainerServiceGatewayApi>(StatusAmazonEc2ContainerServiceGatewayApi);
