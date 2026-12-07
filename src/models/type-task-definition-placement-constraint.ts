import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of constraint. The MemberOf constraint restricts selection to be from a group of valid
 * candidates.
 */
export const TypeTaskDefinitionPlacementConstraint = {
  MemberOf: "memberOf",
} as const;
export type TypeTaskDefinitionPlacementConstraint =
  | (typeof TypeTaskDefinitionPlacementConstraint)[keyof typeof TypeTaskDefinitionPlacementConstraint]
  | (string & {});

export const typeTaskDefinitionPlacementConstraintSchema: EnumSchema<TypeTaskDefinitionPlacementConstraint> =
  s.enumOf<TypeTaskDefinitionPlacementConstraint>(TypeTaskDefinitionPlacementConstraint);
