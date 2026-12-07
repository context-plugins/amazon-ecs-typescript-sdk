import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the load balancers the gateway manages are internet-facing or internal. */
export const SchemeDescribeGatewayAlbConfiguration = {
  InternetFacing: "internet-facing",
  Internal: "internal",
} as const;
export type SchemeDescribeGatewayAlbConfiguration =
  | (typeof SchemeDescribeGatewayAlbConfiguration)[keyof typeof SchemeDescribeGatewayAlbConfiguration]
  | (string & {});

export const schemeDescribeGatewayAlbConfigurationSchema: EnumSchema<SchemeDescribeGatewayAlbConfiguration> =
  s.enumOf<SchemeDescribeGatewayAlbConfiguration>(SchemeDescribeGatewayAlbConfiguration);
