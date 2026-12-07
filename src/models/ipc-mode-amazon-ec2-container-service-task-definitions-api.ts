import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IPC resource namespace to use for the containers in the task. The valid values are host,
 * task, or none. If host is specified, then all containers within the tasks that specified the host
 * IPC mode on the same container instance share the same IPC resources with the host Amazon EC2
 * instance. If task is specified, all containers within the specified task share the same IPC
 * resources. If none is specified, then IPC resources within the containers of a task are private
 * and not shared with other containers in a task or on the container instance. If no value is
 * specified, then the IPC resource na
 */
export const IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi = {
  Host: "host",
  Task: "task",
  None: "none",
} as const;
export type IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi =
  | (typeof IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi)[keyof typeof IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi]
  | (string & {});

export const ipcModeAmazonEc2ContainerServiceTaskDefinitionsApiSchema: EnumSchema<IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi> =
  s.enumOf<IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi>(
    IpcModeAmazonEc2ContainerServiceTaskDefinitionsApi,
  );
