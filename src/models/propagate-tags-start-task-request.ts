import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the task definition or the service to the task. If
 * no value is specified, the tags aren't propagated.
 */
export const PropagateTagsStartTaskRequest = {
  TaskDefinition: "TASK_DEFINITION",
  Service: "SERVICE",
  None: "NONE",
} as const;
export type PropagateTagsStartTaskRequest =
  | (typeof PropagateTagsStartTaskRequest)[keyof typeof PropagateTagsStartTaskRequest]
  | (string & {});

export const propagateTagsStartTaskRequestSchema: EnumSchema<PropagateTagsStartTaskRequest> =
  s.enumOf<PropagateTagsStartTaskRequest>(PropagateTagsStartTaskRequest);
