import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to propagate the tags from the task definition to the Amazon EBS volume. Tags
 * can only propagate to a SERVICE specified in ServiceVolumeConfiguration. If no value is
 * specified, the tags aren't propagated.
 */
export const PropagateTagsEbsTagSpecification = {
  TaskDefinition: "TASK_DEFINITION",
  Service: "SERVICE",
  None: "NONE",
} as const;
export type PropagateTagsEbsTagSpecification =
  | (typeof PropagateTagsEbsTagSpecification)[keyof typeof PropagateTagsEbsTagSpecification]
  | (string & {});

export const propagateTagsEbsTagSpecificationSchema: EnumSchema<PropagateTagsEbsTagSpecification> =
  s.enumOf<PropagateTagsEbsTagSpecification>(PropagateTagsEbsTagSpecification);
