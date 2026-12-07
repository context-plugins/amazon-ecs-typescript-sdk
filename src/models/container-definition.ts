import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerDependencySchema, type ContainerDependency } from "./container-dependency.js";
import { containerRestartPolicySchema, type ContainerRestartPolicy } from "./container-restart-policy.js";
import { environmentFileSchema, type EnvironmentFile } from "./environment-file.js";
import {
  firelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type FirelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./firelens-configuration-amazon-ec2-container-service-task-definitions-api.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";
import { hostEntrySchema, type HostEntry } from "./host-entry.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { linuxParametersSchema, type LinuxParameters } from "./linux-parameters.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import { mountPointSchema, type MountPoint } from "./mount-point.js";
import { portMappingSchema, type PortMapping } from "./port-mapping.js";
import { repositoryCredentialsSchema, type RepositoryCredentials } from "./repository-credentials.js";
import { resourceRequirementSchema, type ResourceRequirement } from "./resource-requirement.js";
import { secretSchema, type Secret } from "./secret.js";
import { systemControlSchema, type SystemControl } from "./system-control.js";
import { ulimitSchema, type Ulimit } from "./ulimit.js";
import { versionConsistencySchema, type VersionConsistency } from "./version-consistency.js";
import { volumeFromSchema, type VolumeFrom } from "./volume-from.js";

export type ContainerDefinition = {
  /**
   * The name of a container. If you're linking multiple containers together in a task definition,
   * the name of one container can be entered in the links of another container to connect the
   * containers. Up to 255 letters (uppercase and lowercase), numbers, underscores, and hyphens are
   * allowed. This parameter maps to name in the docker container create command and the --name
   * option to docker run.
   */
  name?: string;
  /**
   * The image used to start a container. This string is passed directly to the Docker daemon. By
   * default, images in the Docker Hub registry are available. Other repositories are specified with
   * either repository-url/image:tag or repository-url/image@digest . For images using tags
   * (repository-url/image:tag), up to 255 characters total are allowed, including letters
   * (uppercase and lowercase), numbers, hyphens, underscores, colons, periods, forward slashes, and
   * number signs (#). For images using digests (repository-url/image@digest), the 255 character
   * limit applies only to the repository URL and image
   */
  image?: string;
  repositoryCredentials?: RepositoryCredentials;
  /**
   * The number of cpu units reserved for the container. This parameter maps to CpuShares in the
   * docker container create command and the --cpu-shares option to docker run. This field is
   * optional for tasks using the Fargate launch type, and the only requirement is that the total
   * amount of CPU reserved for all containers within a task be lower than the task-level cpu value.
   * You can determine the number of CPU units that are available per EC2 instance type by
   * multiplying the vCPUs listed for that instance type on the Amazon EC2 Instances detail page by
   * 1,024. Linux containers share unallocated CPU uni
   */
  cpu?: number;
  /**
   * The amount (in MiB) of memory to present to the container. If your container attempts to exceed
   * the memory specified here, the container is killed. The total amount of memory reserved for all
   * containers within a task must be lower than the task memory value, if one is specified. This
   * parameter maps to Memory in the docker container create command and the --memory option to
   * docker run. If using the Fargate launch type, this parameter is optional. If using the EC2
   * launch type, you must specify either a task-level memory value or a container-level memory
   * value. If you specify both a container-lev
   */
  memory?: number;
  /**
   * The soft limit (in MiB) of memory to reserve for the container. When system memory is under
   * heavy contention, Docker attempts to keep the container memory to this soft limit. However,
   * your container can consume more memory when it needs to, up to either the hard limit specified
   * with the memory parameter (if applicable), or all of the available memory on the container
   * instance, whichever comes first. This parameter maps to MemoryReservation in the docker
   * container create command and the --memory-reservation option to docker run. If a task-level
   * memory value is not specified, you must specify a
   */
  memoryReservation?: number;
  /**
   * The links parameter allows containers to communicate with each other without the need for port
   * mappings. This parameter is only supported if the network mode of a task definition is bridge.
   * The name:internalName construct is analogous to name:alias in Docker links. Up to 255 letters
   * (uppercase and lowercase), numbers, underscores, and hyphens are allowed.. This parameter maps
   * to Links in the docker container create command and the --link option to docker run. This
   * parameter is not supported for Windows containers. Containers that are collocated on a single
   * container instance may be able to com
   */
  links?: string[];
  /**
   * The list of port mappings for the container. Port mappings allow containers to access ports on
   * the host container instance to send or receive traffic. For task definitions that use the
   * awsvpc network mode, only specify the containerPort. The hostPort can be left blank or it must
   * be the same value as the containerPort. Port mappings on Windows use the NetNAT gateway address
   * rather than localhost. There's no loopback for port mappings on Windows, so you can't access a
   * container's mapped port from the host itself. This parameter maps to PortBindings in the docker
   * container create command and the
   */
  portMappings?: PortMapping[];
  /**
   * If the essential parameter of a container is marked as true, and that container fails or stops
   * for any reason, all other containers that are part of the task are stopped. If the essential
   * parameter of a container is marked as false, its failure doesn't affect the rest of the
   * containers in a task. If this parameter is omitted, a container is assumed to be essential. All
   * tasks must have at least one essential container. If you have an application that's composed of
   * multiple containers, group containers that are used for a common purpose into components, and
   * separate the different components into
   */
  essential?: boolean;
  restartPolicy?: ContainerRestartPolicy;
  /**
   * Early versions of the Amazon ECS container agent don't properly handle entryPoint parameters.
   * If you have problems using entryPoint, update your container agent or enter your commands and
   * arguments as command array items instead. The entry point that's passed to the container. This
   * parameter maps to Entrypoint in the docker container create command and the --entrypoint option
   * to docker run.
   */
  entryPoint?: string[];
  /**
   * The command that's passed to the container. This parameter maps to Cmd in the docker container
   * create command and the COMMAND parameter to docker run. If there are multiple arguments, each
   * argument is a separated string in the array.
   */
  command?: string[];
  /**
   * The environment variables to pass to a container. This parameter maps to Env in the docker
   * container create command and the --env option to docker run. We don't recommend that you use
   * plaintext environment variables for sensitive information, such as credential data.
   */
  environment?: KeyValuePair[];
  /**
   * A list of files containing the environment variables to pass to a container. This parameter
   * maps to the --env-file option to docker run. You can specify up to ten environment files. The
   * file must have a .env file extension. Each line in an environment file contains an environment
   * variable in VARIABLE=VALUE format. Lines beginning with # are treated as comments and are
   * ignored. If there are environment variables specified using the environment parameter in a
   * container definition, they take precedence over the variables contained within an environment
   * file. If multiple environment files are spec
   */
  environmentFiles?: EnvironmentFile[];
  /**
   * The mount points for data volumes in your container. This parameter maps to Volumes in the
   * docker container create command and the --volume option to docker run. Windows containers can
   * mount whole directories on the same drive as $env:ProgramData. Windows containers can't mount
   * directories on a different drive, and mount point can't be across drives.
   */
  mountPoints?: MountPoint[];
  /**
   * Data volumes to mount from another container. This parameter maps to VolumesFrom in the docker
   * container create command and the --volumes-from option to docker run.
   */
  volumesFrom?: VolumeFrom[];
  linuxParameters?: LinuxParameters;
  /**
   * The secrets to pass to the container. For more information, see Specifying Sensitive Data in
   * the Amazon Elastic Container Service Developer Guide.
   */
  secrets?: Secret[];
  /**
   * The dependencies defined for container startup and shutdown. A container can contain multiple
   * dependencies on other containers in a task definition. When a dependency is defined for
   * container startup, for container shutdown it is reversed. For tasks using the EC2 launch type,
   * the container instances require at least version 1.26.0 of the container agent to turn on
   * container dependencies. However, we recommend using the latest container agent version. For
   * information about checking your agent version and updating to the latest version, see Updating
   * the Amazon ECS Container Agent in the Amazon E
   */
  dependsOn?: ContainerDependency[];
  /**
   * Time duration (in seconds) to wait before giving up on resolving dependencies for a container.
   * For example, you specify two containers in a task definition with containerA having a
   * dependency on containerB reaching a COMPLETE, SUCCESS, or HEALTHY status. If a startTimeout
   * value is specified for containerB and it doesn't reach the desired status within that time then
   * containerA gives up and not start. This results in the task transitioning to a STOPPED state.
   * When the ECS_CONTAINER_START_TIMEOUT container agent configuration variable is used, it's
   * enforced independently from this start timeout
   */
  startTimeout?: number;
  /**
   * Time duration (in seconds) to wait before the container is forcefully killed if it doesn't exit
   * normally on its own. For tasks using the Fargate launch type, the task or service requires the
   * following platforms: Linux platform version 1.3.0 or later. Windows platform version 1.0.0 or
   * later. For tasks that use the Fargate launch type, the max stop timeout value is 120 seconds
   * and if the parameter is not specified, the default value of 30 seconds is used. For tasks that
   * use the EC2 launch type, if the stopTimeout parameter isn't specified, the value set for the
   * Amazon ECS container agent configu
   */
  stopTimeout?: number;
  /**
   * Specifies whether Amazon ECS will resolve the container image tag provided in the container
   * definition to an image digest. By default, the value is enabled. If you set the value for a
   * container as disabled, Amazon ECS will not resolve the provided container image tag to a digest
   * and will use the original image URI specified in the container definition for deployment. For
   * more information about container image resolution, see Container image resolution in the Amazon
   * ECS Developer Guide.
   */
  versionConsistency?: VersionConsistency;
  /**
   * The hostname to use for your container. This parameter maps to Hostname in the docker container
   * create command and the --hostname option to docker run. The hostname parameter is not supported
   * if you're using the awsvpc network mode.
   */
  hostname?: string;
  /**
   * The user to use inside the container. This parameter maps to User in the docker container
   * create command and the --user option to docker run. When running tasks using the host network
   * mode, don't run containers using the root user (UID 0). We recommend using a non-root user for
   * better security. You can specify the user using the following formats. If specifying a UID or
   * GID, you must specify it as a positive integer. user user:group uid uid:gid user:gid uid:group
   * This parameter is not supported for Windows containers.
   */
  user?: string;
  /**
   * The working directory to run commands inside the container in. This parameter maps to
   * WorkingDir in the docker container create command and the --workdir option to docker run.
   */
  workingDirectory?: string;
  /**
   * When this parameter is true, networking is off within the container. This parameter maps to
   * NetworkDisabled in the docker container create command. This parameter is not supported for
   * Windows containers.
   */
  disableNetworking?: boolean;
  /**
   * When this parameter is true, the container is given elevated privileges on the host container
   * instance (similar to the root user). This parameter maps to Privileged in the docker container
   * create command and the --privileged option to docker run This parameter is not supported for
   * Windows containers or tasks run on Fargate.
   */
  privileged?: boolean;
  /**
   * When this parameter is true, the container is given read-only access to its root file system.
   * This parameter maps to ReadonlyRootfs in the docker container create command and the
   * --read-only option to docker run. This parameter is not supported for Windows containers.
   */
  readonlyRootFilesystem?: boolean;
  /**
   * A list of DNS servers that are presented to the container. This parameter maps to Dns in the
   * docker container create command and the --dns option to docker run. This parameter is not
   * supported for Windows containers.
   */
  dnsServers?: string[];
  /**
   * A list of DNS search domains that are presented to the container. This parameter maps to
   * DnsSearch in the docker container create command and the --dns-search option to docker run.
   * This parameter is not supported for Windows containers.
   */
  dnsSearchDomains?: string[];
  /**
   * A list of hostnames and IP address mappings to append to the /etc/hosts file on the container.
   * This parameter maps to ExtraHosts in the docker container create command and the --add-host
   * option to docker run. This parameter isn't supported for Windows containers or tasks that use
   * the awsvpc network mode.
   */
  extraHosts?: HostEntry[];
  /**
   * A list of strings to provide custom configuration for multiple security systems. This field
   * isn't valid for containers in tasks using the Fargate launch type. For Linux tasks on EC2, this
   * parameter can be used to reference custom labels for SELinux and AppArmor multi-level security
   * systems. For any tasks on EC2, this parameter can be used to reference a credential spec file
   * that configures a container for Active Directory authentication. For more information, see
   * Using gMSAs for Windows Containers and Using gMSAs for Linux Containers in the Amazon Elastic
   * Container Service Developer Guide. Thi
   */
  dockerSecurityOptions?: string[];
  /**
   * When this parameter is true, you can deploy containerized applications that require stdin or a
   * tty to be allocated. This parameter maps to OpenStdin in the docker container create command
   * and the --interactive option to docker run.
   */
  interactive?: boolean;
  /**
   * When this parameter is true, a TTY is allocated. This parameter maps to Tty in the docker
   * container create command and the --tty option to docker run.
   */
  pseudoTerminal?: boolean;
  /**
   * A key/value map of labels to add to the container. This parameter maps to Labels in the docker
   * container create command and the --label option to docker run. This parameter requires version
   * 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote
   * API version on your container instance, log in to your container instance and run the following
   * command: sudo docker version --format '{{.Server.APIVersion}}'
   */
  dockerLabels?: Record<string, string>;
  /**
   * A list of ulimits to set in the container. If a ulimit value is specified in a task definition,
   * it overrides the default values set by Docker. This parameter maps to Ulimits in the docker
   * container create command and the --ulimit option to docker run. Valid naming values are
   * displayed in the Ulimit data type. Amazon ECS tasks hosted on Fargate use the default resource
   * limit values set by the operating system with the exception of the nofile resource limit
   * parameter which Fargate overrides. The nofile resource limit sets a restriction on the number
   * of open files that a container can use. The de
   */
  ulimits?: Ulimit[];
  logConfiguration?: LogConfiguration;
  healthCheck?: HealthCheck;
  /**
   * A list of namespaced kernel parameters to set in the container. This parameter maps to Sysctls
   * in the docker container create command and the --sysctl option to docker run. For example, you
   * can configure net.ipv4.tcp_keepalive_time setting to maintain longer lived connections.
   */
  systemControls?: SystemControl[];
  /**
   * The type and amount of a resource to assign to a container. The supported resources are GPUs
   * and Neuron devices.
   */
  resourceRequirements?: ResourceRequirement[];
  firelensConfiguration?: FirelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApi;
  /**
   * A list of ARNs in SSM or Amazon S3 to a credential spec (CredSpec) file that configures the
   * container for Active Directory authentication. We recommend that you use this parameter instead
   * of the dockerSecurityOptions. The maximum number of ARNs is 1. There are two formats for each
   * ARN. credentialspecdomainless:MyARN You use credentialspecdomainless:MyARN to provide a
   * CredSpec with an additional section for a secret in Secrets Manager. You provide the login
   * credentials to the domain in the secret. Each task that runs on any container instance can join
   * different domains. You can use this format
   */
  credentialSpecs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerDefinitionSchema: Schema<ContainerDefinition> = s.object<ContainerDefinition>(
  {
    name: s.optional(s.string()),
    image: s.optional(s.string()),
    repositoryCredentials: s.optional(s.lazy(() => repositoryCredentialsSchema)),
    cpu: s.optional(s.int()),
    memory: s.optional(s.int()),
    memoryReservation: s.optional(s.int()),
    links: s.optional(s.array(s.string())),
    portMappings: s.optional(s.array(s.lazy(() => portMappingSchema))),
    essential: s.optional(s.boolean()),
    restartPolicy: s.optional(s.lazy(() => containerRestartPolicySchema)),
    entryPoint: s.optional(s.array(s.string())),
    command: s.optional(s.array(s.string())),
    environment: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
    environmentFiles: s.optional(s.array(s.lazy(() => environmentFileSchema))),
    mountPoints: s.optional(s.array(s.lazy(() => mountPointSchema))),
    volumesFrom: s.optional(s.array(s.lazy(() => volumeFromSchema))),
    linuxParameters: s.optional(s.lazy(() => linuxParametersSchema)),
    secrets: s.optional(s.array(s.lazy(() => secretSchema))),
    dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
    startTimeout: s.optional(s.int()),
    stopTimeout: s.optional(s.int()),
    versionConsistency: s.optional(s.lazy(() => versionConsistencySchema)),
    hostname: s.optional(s.string()),
    user: s.optional(s.string()),
    workingDirectory: s.optional(s.string()),
    disableNetworking: s.optional(s.boolean()),
    privileged: s.optional(s.boolean()),
    readonlyRootFilesystem: s.optional(s.boolean()),
    dnsServers: s.optional(s.array(s.string())),
    dnsSearchDomains: s.optional(s.array(s.string())),
    extraHosts: s.optional(s.array(s.lazy(() => hostEntrySchema))),
    dockerSecurityOptions: s.optional(s.array(s.string())),
    interactive: s.optional(s.boolean()),
    pseudoTerminal: s.optional(s.boolean()),
    dockerLabels: s.optional(s.record(s.string(), s.string())),
    ulimits: s.optional(s.array(s.lazy(() => ulimitSchema))),
    logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
    healthCheck: s.optional(s.lazy(() => healthCheckSchema)),
    systemControls: s.optional(s.array(s.lazy(() => systemControlSchema))),
    resourceRequirements: s.optional(s.array(s.lazy(() => resourceRequirementSchema))),
    firelensConfiguration: s.optional(
      s.lazy(() => firelensConfigurationAmazonEc2ContainerServiceTaskDefinitionsApiSchema),
    ),
    credentialSpecs: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
