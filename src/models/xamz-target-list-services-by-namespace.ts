import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListServicesByNamespace = {
  AmazonEc2ContainerServiceV20141113ListServicesByNamespace:
    "AmazonEC2ContainerServiceV20141113.ListServicesByNamespace",
} as const;
export type XAmzTargetListServicesByNamespace =
  | (typeof XAmzTargetListServicesByNamespace)[keyof typeof XAmzTargetListServicesByNamespace]
  | (string & {});

export const xAmzTargetListServicesByNamespaceSchema: EnumSchema<XAmzTargetListServicesByNamespace> =
  s.enumOf<XAmzTargetListServicesByNamespace>(XAmzTargetListServicesByNamespace);
