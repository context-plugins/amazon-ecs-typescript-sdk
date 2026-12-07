import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The process namespace to use for the containers in the task. The valid values are host or task.
 * On Fargate for Linux containers, the only valid value is task. For example, monitoring sidecars
 * might need pidMode to access information about other containers running in the same task. If host
 * is specified, all containers within the tasks that specified the host PID mode on the same
 * container instance share the same process namespace with the host Amazon EC2 instance. If task is
 * specified, all containers within the specified task share the same process namespace. If no value
 * is specified, the The d
 */
export const PidModeAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Host: "host",
  Task: "task",
} as const;
export type PidModeAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof PidModeAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof PidModeAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const pidModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<PidModeAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<PidModeAmazonEc2ContainerServiceTaskDefinitionsApi>(
    PidModeAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
