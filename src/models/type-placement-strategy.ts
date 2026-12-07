import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of placement strategy. The random placement strategy randomly places tasks on available
 * candidates. The spread placement strategy spreads placement across available candidates evenly
 * based on the field parameter. The binpack strategy places tasks on available candidates that have
 * the least available amount of the resource that's specified with the field parameter. For
 * example, if you binpack on memory, a task is placed on the instance with the least amount of
 * remaining memory but still enough to run the task.
 */
export const TypePlacementStrategy = {
  Random: "random",
  Spread: "spread",
  Binpack: "binpack",
} as const;
export type TypePlacementStrategy =
  | (typeof TypePlacementStrategy)[keyof typeof TypePlacementStrategy]
  | (string & {});

export const typePlacementStrategySchema: EnumSchema<TypePlacementStrategy> =
  s.enumOf<TypePlacementStrategy>(TypePlacementStrategy);
