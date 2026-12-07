import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListServices = {
  AmazonEc2ContainerServiceV20141113ListServices: "AmazonEC2ContainerServiceV20141113.ListServices",
} as const;
export type XAmzTargetListServices =
  | (typeof XAmzTargetListServices)[keyof typeof XAmzTargetListServices]
  | (string & {});

export const xAmzTargetListServicesSchema: EnumSchema<XAmzTargetListServices> =
  s.enumOf<XAmzTargetListServices>(XAmzTargetListServices);
