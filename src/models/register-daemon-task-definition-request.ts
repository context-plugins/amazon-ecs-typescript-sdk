import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonContainerDefinitionSchema,
  type DaemonContainerDefinition,
} from "./daemon-container-definition.js";
import { daemonVolumeSchema, type DaemonVolume } from "./daemon-volume.js";
import { ipcModeSchema, type IpcMode } from "./ipc-mode.js";
import { pidModeSchema, type PidMode } from "./pid-mode.js";
import { tagSchema, type Tag } from "./tag.js";

export type RegisterDaemonTaskDefinitionRequest = {
  /**
   * You must specify a family for a daemon task definition. This family is used as a name for your
   * daemon task definition. Up to 255 letters (uppercase and lowercase), numbers, underscores, and
   * hyphens are allowed.
   */
  family: string;
  /**
   * The short name or full Amazon Resource Name (ARN) of the IAM role that containers in this
   * daemon task can assume. All containers in this daemon task are granted the permissions that are
   * specified in this role.
   */
  taskRoleArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the task execution role that grants the Amazon ECS container
   * agent permission to make Amazon Web Services API calls on your behalf. The task execution role
   * is required for daemon tasks that pull container images from Amazon ECR or send container logs
   * to CloudWatch.
   */
  executionRoleArn?: string;
  /**
   * A list of container definitions in JSON format that describe the containers that make up your
   * daemon task.
   */
  containerDefinitions: DaemonContainerDefinition[];
  /**
   * The number of CPU units used by the daemon task. It can be expressed as an integer using CPU
   * units (for example, 1024).
   */
  cpu?: string;
  /**
   * The amount of memory (in MiB) used by the daemon task. It can be expressed as an integer using
   * MiB (for example, 1024).
   */
  memory?: string;
  /** A list of volume definitions in JSON format that containers in your daemon task can use. */
  volumes?: DaemonVolume[];
  /**
   * The metadata that you apply to the daemon task definition to help you categorize and organize
   * them. Each tag consists of a key and an optional value. You define both of them. The following
   * basic restrictions apply to tags: Maximum number of tags per resource - 50 For each resource,
   * each tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed chara
   */
  tags?: Tag[];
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

export const registerDaemonTaskDefinitionRequestSchema: Schema<RegisterDaemonTaskDefinitionRequest> =
  s.object<RegisterDaemonTaskDefinitionRequest>(
    {
      family: s.string(),
      taskRoleArn: s.optional(s.string()),
      executionRoleArn: s.optional(s.string()),
      containerDefinitions: s.array(s.lazy(() => daemonContainerDefinitionSchema)),
      cpu: s.optional(s.string()),
      memory: s.optional(s.string()),
      volumes: s.optional(s.array(s.lazy(() => daemonVolumeSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      pidMode: s.optional(s.lazy(() => pidModeSchema)),
      ipcMode: s.optional(s.lazy(() => ipcModeSchema)),
    },
    { additionalProperties: s.json() },
  );
