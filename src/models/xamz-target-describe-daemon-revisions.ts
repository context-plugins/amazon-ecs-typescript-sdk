import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDaemonRevisions = {
  AmazonEc2ContainerServiceV20141113DescribeDaemonRevisions:
    "AmazonEC2ContainerServiceV20141113.DescribeDaemonRevisions",
} as const;
export type XAmzTargetDescribeDaemonRevisions =
  | (typeof XAmzTargetDescribeDaemonRevisions)[keyof typeof XAmzTargetDescribeDaemonRevisions]
  | (string & {});

export const xAmzTargetDescribeDaemonRevisionsSchema: EnumSchema<XAmzTargetDescribeDaemonRevisions> =
  s.enumOf<XAmzTargetDescribeDaemonRevisions>(XAmzTargetDescribeDaemonRevisions);
