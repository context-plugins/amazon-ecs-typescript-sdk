import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEc2ContainerServiceDaemonApi = {
  AmazonEc2ContainerServiceV20141113CreateDaemon: "AmazonEC2ContainerServiceV20141113.CreateDaemon",
} as const;
export type XAmzTargetAmazonEc2ContainerServiceDaemonApi =
  | (typeof XAmzTargetAmazonEc2ContainerServiceDaemonApi)[keyof typeof XAmzTargetAmazonEc2ContainerServiceDaemonApi]
  | (string & {});

export const xAmzTargetAmazonEc2ContainerServiceDaemonApiSchema: EnumSchema<XAmzTargetAmazonEc2ContainerServiceDaemonApi> =
  s.enumOf<XAmzTargetAmazonEc2ContainerServiceDaemonApi>(XAmzTargetAmazonEc2ContainerServiceDaemonApi);
