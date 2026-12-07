import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order to sort the results in. Valid values are ASC and DESC. By default, (ASC) task
 * definitions are listed lexicographically by family name and in ascending numerical order by
 * revision so that the newest task definitions in a family are listed last. Setting this parameter
 * to DESC reverses the sort order on family name and revision. This is so that the newest task
 * definitions in a family are listed first.
 */
export const SortAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof SortAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof SortAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const sortAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<SortAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<SortAmazonEc2ContainerServiceTaskDefinitionsApi>(SortAmazonEc2ContainerServiceTaskDefinitionsApi);
