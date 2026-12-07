import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to propagate the tags from the task definition or the service to the task. If
 * no value is specified, the tags aren't propagated.
 */
export const PropagateTagsService = {
  TaskDefinition: "TASK_DEFINITION",
  Service: "SERVICE",
  None: "NONE",
} as const;
export type PropagateTagsService =
  | (typeof PropagateTagsService)[keyof typeof PropagateTagsService]
  | (string & {});

export const propagateTagsServiceSchema: EnumSchema<PropagateTagsService> =
  s.enumOf<PropagateTagsService>(PropagateTagsService);
