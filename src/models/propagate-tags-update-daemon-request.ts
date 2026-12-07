import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the daemon to the daemon tasks. If you don't specify
 * a value, the tags aren't propagated. You can only propagate tags to daemon tasks during task
 * creation.
 */
export const PropagateTagsUpdateDaemonRequest = {
  Daemon: "DAEMON",
  None: "NONE",
} as const;
export type PropagateTagsUpdateDaemonRequest =
  | (typeof PropagateTagsUpdateDaemonRequest)[keyof typeof PropagateTagsUpdateDaemonRequest]
  | (string & {});

export const propagateTagsUpdateDaemonRequestSchema: EnumSchema<PropagateTagsUpdateDaemonRequest> =
  s.enumOf<PropagateTagsUpdateDaemonRequest>(PropagateTagsUpdateDaemonRequest);
