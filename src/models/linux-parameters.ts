import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";
import { kernelCapabilitiesSchema, type KernelCapabilities } from "./kernel-capabilities.js";
import { tmpfsSchema, type Tmpfs } from "./tmpfs.js";

export type LinuxParameters = {
  capabilities?: KernelCapabilities;
  /**
   * Any host devices to expose to the container. This parameter maps to Devices in the docker
   * container create command and the --device option to docker run. If you're using tasks that use
   * the Fargate launch type, the devices parameter isn't supported.
   */
  devices?: Device[];
  /**
   * Run an init process inside the container that forwards signals and reaps processes. This
   * parameter maps to the --init option to docker run. This parameter requires version 1.25 of the
   * Docker Remote API or greater on your container instance. To check the Docker Remote API version
   * on your container instance, log in to your container instance and run the following command:
   * sudo docker version --format '{{.Server.APIVersion}}'
   */
  initProcessEnabled?: boolean;
  /**
   * The value for the size (in MiB) of the /dev/shm volume. This parameter maps to the --shm-size
   * option to docker run. If you are using tasks that use the Fargate launch type, the
   * sharedMemorySize parameter is not supported.
   */
  sharedMemorySize?: number;
  /**
   * The container path, mount options, and size (in MiB) of the tmpfs mount. This parameter maps to
   * the --tmpfs option to docker run.
   */
  tmpfs?: Tmpfs[];
  /**
   * The total amount of swap memory (in MiB) a container can use. This parameter will be translated
   * to the --memory-swap option to docker run where the value would be the sum of the container
   * memory plus the maxSwap value. If a maxSwap value of 0 is specified, the container will not use
   * swap. Accepted values are 0 or any positive integer. If the maxSwap parameter is omitted, the
   * container will use the swap configuration for the container instance it is running on. A
   * maxSwap value must be set for the swappiness parameter to be used. If you're using tasks that
   * use the Fargate launch type, the maxSwa
   */
  maxSwap?: number;
  /**
   * This allows you to tune a container's memory swappiness behavior. A swappiness value of 0 will
   * cause swapping to not happen unless absolutely necessary. A swappiness value of 100 will cause
   * pages to be swapped very aggressively. Accepted values are whole numbers between 0 and 100. If
   * the swappiness parameter is not specified, a default value of 60 is used. If a value is not
   * specified for maxSwap then this parameter is ignored. This parameter maps to the
   * --memory-swappiness option to docker run. If you're using tasks that use the Fargate launch
   * type, the swappiness parameter isn't supported. If
   */
  swappiness?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linuxParametersSchema: Schema<LinuxParameters> = s.object<LinuxParameters>(
  {
    capabilities: s.optional(s.lazy(() => kernelCapabilitiesSchema)),
    devices: s.optional(s.array(s.lazy(() => deviceSchema))),
    initProcessEnabled: s.optional(s.boolean()),
    sharedMemorySize: s.optional(s.int()),
    tmpfs: s.optional(s.array(s.lazy(() => tmpfsSchema))),
    maxSwap: s.optional(s.int()),
    swappiness: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
