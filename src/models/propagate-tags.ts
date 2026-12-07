import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to propagate the tags from the task definition to the task. If no value is
 * specified, the tags aren't propagated. Tags can only be propagated to the task during task
 * creation. To add tags to a task after task creation, use the TagResource API action. You must set
 * this to a value other than NONE when you use Cost Explorer. For more information, see Amazon ECS
 * usage reports in the Amazon Elastic Container Service Developer Guide. The default is NONE.
 */
export const PropagateTags = {
  TaskDefinition: "TASK_DEFINITION",
  Service: "SERVICE",
  None: "NONE",
} as const;
export type PropagateTags = (typeof PropagateTags)[keyof typeof PropagateTags] | (string & {});

export const propagateTagsSchema: EnumSchema<PropagateTags> = s.enumOf<PropagateTags>(PropagateTags);
