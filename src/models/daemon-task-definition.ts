import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonContainerDefinitionSchema,
  type DaemonContainerDefinition,
} from "./daemon-container-definition.js";
import { daemonVolumeSchema, type DaemonVolume } from "./daemon-volume.js";
import { ipcModeSchema, type IpcMode } from "./ipc-mode.js";
import { pidModeSchema, type PidMode } from "./pid-mode.js";
import {
  statusAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
  type StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
} from "./status-amazon-ec2-container-service-daemon-task-definition-api.js";

export type DaemonTaskDefinition = {
  /** The full Amazon Resource Name (ARN) of the daemon task definition. */
  daemonTaskDefinitionArn?: string;
  /** The name of a family that this daemon task definition is registered to. */
  family?: string;
  /**
   * The revision of the daemon task in a particular family. The revision is a version number of a
   * daemon task definition in a family. When you register a daemon task definition for the first
   * time, the revision is 1. Each time that you register a new revision of a daemon task definition
   * in the same family, the revision value always increases by one.
   */
  revision?: number;
  /**
   * The short name or full Amazon Resource Name (ARN) of the IAM role that grants containers in the
   * daemon task permission to call Amazon Web Services APIs on your behalf.
   */
  taskRoleArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container
   * agent permission to make Amazon Web Services API calls on your behalf.
   */
  executionRoleArn?: string;
  /**
   * A list of container definitions in JSON format that describe the containers that make up the
   * daemon task.
   */
  containerDefinitions?: DaemonContainerDefinition[];
  /** The list of data volume definitions for the daemon task. */
  volumes?: DaemonVolume[];
  /** The number of CPU units used by the daemon task. */
  cpu?: string;
  /** The amount of memory (in MiB) used by the daemon task. */
  memory?: string;
  /**
   * The status of the daemon task definition. The valid values are ACTIVE, DELETE_IN_PROGRESS, and
   * DELETED.
   */
  status?: StatusAmazonEc2ContainerServiceDaemonTaskDefinitionApi;
  /** The Unix timestamp for the time when the daemon task definition was registered. */
  registeredAt?: Date;
  /** The Unix timestamp for the time when the daemon task definition delete was requested. */
  deleteRequestedAt?: Date;
  /** The principal that registered the daemon task definition. */
  registeredBy?: string;
  /**
   * The PID namespace mode for the daemon. The valid values are none and shared. The default is
   * none. If none is specified or no value is provided, the daemon runs with its own PID namespace,
   * isolated from other tasks. If shared is specified, the daemon joins the host PID namespace,
   * making it accessible to non-daemon tasks that use pidMode: "host" or other daemons that use
   * pidMode: "shared".
   */
  pidMode?: PidMode;
  /**
   * The IPC namespace mode for the daemon. The valid values are none and shared. The default is
   * none. If none is specified or no value is provided, the daemon runs with its own IPC namespace,
   * isolated from other tasks. If shared is specified, the daemon joins the host IPC namespace,
   * making it accessible to non-daemon tasks that use ipcMode: "host" or other daemons that use
   * ipcMode: "shared".
   */
  ipcMode?: IpcMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonTaskDefinitionSchema: Schema<DaemonTaskDefinition> = s.object<DaemonTaskDefinition>(
  {
    daemonTaskDefinitionArn: s.optional(s.string()),
    family: s.optional(s.string()),
    revision: s.optional(s.int()),
    taskRoleArn: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    containerDefinitions: s.optional(s.array(s.lazy(() => daemonContainerDefinitionSchema))),
    volumes: s.optional(s.array(s.lazy(() => daemonVolumeSchema))),
    cpu: s.optional(s.string()),
    memory: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema)),
    registeredAt: s.optional(s.dateTime()),
    deleteRequestedAt: s.optional(s.dateTime()),
    registeredBy: s.optional(s.string()),
    pidMode: s.optional(s.lazy(() => pidModeSchema)),
    ipcMode: s.optional(s.lazy(() => ipcModeSchema)),
  },
  { additionalProperties: s.json() },
);
