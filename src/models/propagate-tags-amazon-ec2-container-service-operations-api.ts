import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether tags are propagated from the daemon to the daemon tasks. */
export const PropagateTagsAmazonEc2ContainerServiceOperationsApi = {
  Daemon: "DAEMON",
  None: "NONE",
} as const;
export type PropagateTagsAmazonEc2ContainerServiceOperationsApi =
  | (typeof PropagateTagsAmazonEc2ContainerServiceOperationsApi)[keyof typeof PropagateTagsAmazonEc2ContainerServiceOperationsApi]
  | (string & {});

export const propagateTagsAmazonEc2ContainerServiceOperationsApiSchema: EnumSchema<PropagateTagsAmazonEc2ContainerServiceOperationsApi> =
  s.enumOf<PropagateTagsAmazonEc2ContainerServiceOperationsApi>(
    PropagateTagsAmazonEc2ContainerServiceOperationsApi,
  );
