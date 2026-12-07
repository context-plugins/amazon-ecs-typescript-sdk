import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerDependencySchema, type ContainerDependency } from "./container-dependency.js";
import { containerRestartPolicySchema, type ContainerRestartPolicy } from "./container-restart-policy.js";
import { daemonLinuxParametersSchema, type DaemonLinuxParameters } from "./daemon-linux-parameters.js";
import { environmentFileSchema, type EnvironmentFile } from "./environment-file.js";
import { firelensConfigurationSchema, type FirelensConfiguration } from "./firelens-configuration.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import { mountPointSchema, type MountPoint } from "./mount-point.js";
import { repositoryCredentialsSchema, type RepositoryCredentials } from "./repository-credentials.js";
import { secretSchema, type Secret } from "./secret.js";
import { systemControlSchema, type SystemControl } from "./system-control.js";
import { ulimitSchema, type Ulimit } from "./ulimit.js";

export type DaemonContainerDefinition = {
  /**
   * The name of the container. Up to 255 letters (uppercase and lowercase), numbers, underscores,
   * and hyphens are allowed.
   */
  name?: string;
  /**
   * The image used to start the container. This string is passed directly to the Docker daemon.
   * Images in the Docker Hub registry are available by default. Other repositories are specified
   * with either repository-url/image:tag or repository-url/image@digest .
   */
  image: string;
  /**
   * The amount (in MiB) of memory to present to the container. If the container attempts to exceed
   * the memory specified here, the container is killed.
   */
  memory?: number;
  /** The soft limit (in MiB) of memory to reserve for the container. */
  memoryReservation?: number;
  repositoryCredentials?: RepositoryCredentials;
  healthCheck?: HealthCheck;
  /** The number of cpu units reserved for the container. */
  cpu?: number;
  /**
   * If the essential parameter of a container is marked as true, and that container fails or stops
   * for any reason, all other containers that are part of the task are stopped.
   */
  essential?: boolean;
  /** The entry point that's passed to the container. */
  entryPoint?: string[];
  /** The command that's passed to the container. */
  command?: string[];
  /** The working directory to run commands inside the container in. */
  workingDirectory?: string;
  /** A list of files containing the environment variables to pass to a container. */
  environmentFiles?: EnvironmentFile[];
  /** The environment variables to pass to a container. */
  environment?: KeyValuePair[];
  /** The secrets to pass to the container. */
  secrets?: Secret[];
  /**
   * When this parameter is true, the container is given read-only access to its root file system.
   */
  readonlyRootFilesystem?: boolean;
  /** The mount points for data volumes in your container. */
  mountPoints?: MountPoint[];
  logConfiguration?: LogConfiguration;
  firelensConfiguration?: FirelensConfiguration;
  /**
   * When this parameter is true, the container is given elevated privileges on the host container
   * instance (similar to the root user).
   */
  privileged?: boolean;
  /** The user to use inside the container. */
  user?: string;
  /** A list of ulimits to set in the container. */
  ulimits?: Ulimit[];
  linuxParameters?: DaemonLinuxParameters;
  /**
   * The dependencies defined for container startup and shutdown. A container can contain multiple
   * dependencies on other containers in a task definition.
   */
  dependsOn?: ContainerDependency[];
  /**
   * Time duration (in seconds) to wait before giving up on resolving dependencies for a container.
   */
  startTimeout?: number;
  /**
   * Time duration (in seconds) to wait before the container is forcefully killed if it doesn't exit
   * normally on its own.
   */
  stopTimeout?: number;
  /** A list of namespaced kernel parameters to set in the container. */
  systemControls?: SystemControl[];
  /**
   * When this parameter is true, you can deploy containerized applications that require stdin or a
   * tty to be allocated.
   */
  interactive?: boolean;
  /** When this parameter is true, a TTY is allocated. */
  pseudoTerminal?: boolean;
  restartPolicy?: ContainerRestartPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonContainerDefinitionSchema: Schema<DaemonContainerDefinition> =
  s.object<DaemonContainerDefinition>(
    {
      name: s.optional(s.string()),
      image: s.string(),
      memory: s.optional(s.int()),
      memoryReservation: s.optional(s.int()),
      repositoryCredentials: s.optional(s.lazy(() => repositoryCredentialsSchema)),
      healthCheck: s.optional(s.lazy(() => healthCheckSchema)),
      cpu: s.optional(s.int()),
      essential: s.optional(s.boolean()),
      entryPoint: s.optional(s.array(s.string())),
      command: s.optional(s.array(s.string())),
      workingDirectory: s.optional(s.string()),
      environmentFiles: s.optional(s.array(s.lazy(() => environmentFileSchema))),
      environment: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
      secrets: s.optional(s.array(s.lazy(() => secretSchema))),
      readonlyRootFilesystem: s.optional(s.boolean()),
      mountPoints: s.optional(s.array(s.lazy(() => mountPointSchema))),
      logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
      firelensConfiguration: s.optional(s.lazy(() => firelensConfigurationSchema)),
      privileged: s.optional(s.boolean()),
      user: s.optional(s.string()),
      ulimits: s.optional(s.array(s.lazy(() => ulimitSchema))),
      linuxParameters: s.optional(s.lazy(() => daemonLinuxParametersSchema)),
      dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
      startTimeout: s.optional(s.int()),
      stopTimeout: s.optional(s.int()),
      systemControls: s.optional(s.array(s.lazy(() => systemControlSchema))),
      interactive: s.optional(s.boolean()),
      pseudoTerminal: s.optional(s.boolean()),
      restartPolicy: s.optional(s.lazy(() => containerRestartPolicySchema)),
    },
    { additionalProperties: s.json() },
  );
