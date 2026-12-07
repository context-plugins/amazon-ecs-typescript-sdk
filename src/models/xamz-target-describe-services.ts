import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeServices = {
  AmazonEc2ContainerServiceV20141113DescribeServices: "AmazonEC2ContainerServiceV20141113.DescribeServices",
} as const;
export type XAmzTargetDescribeServices =
  | (typeof XAmzTargetDescribeServices)[keyof typeof XAmzTargetDescribeServices]
  | (string & {});

export const xAmzTargetDescribeServicesSchema: EnumSchema<XAmzTargetDescribeServices> =
  s.enumOf<XAmzTargetDescribeServices>(XAmzTargetDescribeServices);
