import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to propagate the tags from the task definition or the service to the task. If
 * no value is specified, the tags aren't propagated. Only tasks launched after the update will
 * reflect the update. To update the tags on all tasks, set forceNewDeployment to true, so that
 * Amazon ECS starts new tasks with the updated tags. This parameter doesn't trigger a new service
 * deployment.
 */
export const PropagateTagsUpdateServiceRequest = {
  TaskDefinition: "TASK_DEFINITION",
  Service: "SERVICE",
  None: "NONE",
} as const;
export type PropagateTagsUpdateServiceRequest =
  | (typeof PropagateTagsUpdateServiceRequest)[keyof typeof PropagateTagsUpdateServiceRequest]
  | (string & {});

export const propagateTagsUpdateServiceRequestSchema: EnumSchema<PropagateTagsUpdateServiceRequest> =
  s.enumOf<PropagateTagsUpdateServiceRequest>(PropagateTagsUpdateServiceRequest);
