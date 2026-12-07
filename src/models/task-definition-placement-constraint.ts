import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeTaskDefinitionPlacementConstraintSchema,
  type TypeTaskDefinitionPlacementConstraint,
} from "./type-task-definition-placement-constraint.js";

export type TaskDefinitionPlacementConstraint = {
  /**
   * The type of constraint. The MemberOf constraint restricts selection to be from a group of valid
   * candidates.
   */
  type?: TypeTaskDefinitionPlacementConstraint;
  /**
   * A cluster query language expression to apply to the constraint. For more information, see
   * Cluster query language in the Amazon Elastic Container Service Developer Guide.
   */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskDefinitionPlacementConstraintSchema: Schema<TaskDefinitionPlacementConstraint> =
  s.object<TaskDefinitionPlacementConstraint>(
    {
      type: s.optional(s.lazy(() => typeTaskDefinitionPlacementConstraintSchema)),
      expression: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
