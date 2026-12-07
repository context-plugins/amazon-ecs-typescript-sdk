import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the managed agent. When the execute command feature is turned on, the managed agent
 * name is ExecuteCommandAgent.
 */
export const NameAmazonEc2ContainerServiceTasksApi = {
  ExecuteCommandAgent: "ExecuteCommandAgent",
} as const;
export type NameAmazonEc2ContainerServiceTasksApi =
  | (typeof NameAmazonEc2ContainerServiceTasksApi)[keyof typeof NameAmazonEc2ContainerServiceTasksApi]
  | (string & {});

export const nameAmazonEc2ContainerServiceTasksApiSchema: EnumSchema<NameAmazonEc2ContainerServiceTasksApi> =
  s.enumOf<NameAmazonEc2ContainerServiceTasksApi>(NameAmazonEc2ContainerServiceTasksApi);
