import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteService = {
  AmazonEc2ContainerServiceV20141113DeleteService: "AmazonEC2ContainerServiceV20141113.DeleteService",
} as const;
export type XAmzTargetDeleteService =
  | (typeof XAmzTargetDeleteService)[keyof typeof XAmzTargetDeleteService]
  | (string & {});

export const xAmzTargetDeleteServiceSchema: EnumSchema<XAmzTargetDeleteService> =
  s.enumOf<XAmzTargetDeleteService>(XAmzTargetDeleteService);
