import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the daemon to the daemon tasks. If you don't specify
 * a value, the tags aren't propagated. You can only propagate tags to daemon tasks during task
 * creation. To add tags to a task after task creation, use the TagResource API action.
 */
export const PropagateTagsAmazonEc2ContainerServiceDaemonApi = {
  Daemon: "DAEMON",
  None: "NONE",
} as const;
export type PropagateTagsAmazonEc2ContainerServiceDaemonApi =
  | (typeof PropagateTagsAmazonEc2ContainerServiceDaemonApi)[keyof typeof PropagateTagsAmazonEc2ContainerServiceDaemonApi]
  | (string & {});

export const propagateTagsAmazonEc2ContainerServiceDaemonApiSchema: EnumSchema<PropagateTagsAmazonEc2ContainerServiceDaemonApi> =
  s.enumOf<PropagateTagsAmazonEc2ContainerServiceDaemonApi>(PropagateTagsAmazonEc2ContainerServiceDaemonApi);
