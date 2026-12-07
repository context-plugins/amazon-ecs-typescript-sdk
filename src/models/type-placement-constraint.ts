import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of constraint. Use distinctInstance to ensure that each task in a particular group is
 * running on a different container instance. Use memberOf to restrict the selection to a group of
 * valid candidates.
 */
export const TypePlacementConstraint = {
  DistinctInstance: "distinctInstance",
  MemberOf: "memberOf",
} as const;
export type TypePlacementConstraint =
  | (typeof TypePlacementConstraint)[keyof typeof TypePlacementConstraint]
  | (string & {});

export const typePlacementConstraintSchema: EnumSchema<TypePlacementConstraint> =
  s.enumOf<TypePlacementConstraint>(TypePlacementConstraint);
