import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentFileSchema, type EnvironmentFile } from "./environment-file.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { resourceRequirementSchema, type ResourceRequirement } from "./resource-requirement.js";

export type ContainerOverride = {
  /**
   * The name of the container that receives the override. This parameter is required if any
   * override is specified.
   */
  name?: string;
  /**
   * The command to send to the container that overrides the default command from the Docker image
   * or the task definition. You must also specify a container name.
   */
  command?: string[];
  /**
   * The environment variables to send to the container. You can add new environment variables,
   * which are added to the container at launch, or you can override the existing environment
   * variables from the Docker image or the task definition. You must also specify a container name.
   */
  environment?: KeyValuePair[];
  /**
   * A list of files containing the environment variables to pass to a container, instead of the
   * value from the container definition.
   */
  environmentFiles?: EnvironmentFile[];
  /**
   * The number of cpu units reserved for the container, instead of the default value from the task
   * definition. You must also specify a container name.
   */
  cpu?: number;
  /**
   * The hard limit (in MiB) of memory to present to the container, instead of the default value
   * from the task definition. If your container attempts to exceed the memory specified here, the
   * container is killed. You must also specify a container name.
   */
  memory?: number;
  /**
   * The soft limit (in MiB) of memory to reserve for the container, instead of the default value
   * from the task definition. You must also specify a container name.
   */
  memoryReservation?: number;
  /**
   * The type and amount of a resource to assign to a container, instead of the default value from
   * the task definition. The supported resources are GPUs and Neuron devices.
   */
  resourceRequirements?: ResourceRequirement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerOverrideSchema: Schema<ContainerOverride> = s.object<ContainerOverride>(
  {
    name: s.optional(s.string()),
    command: s.optional(s.array(s.string())),
    environment: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
    environmentFiles: s.optional(s.array(s.lazy(() => environmentFileSchema))),
    cpu: s.optional(s.int()),
    memory: s.optional(s.int()),
    memoryReservation: s.optional(s.int()),
    resourceRequirements: s.optional(s.array(s.lazy(() => resourceRequirementSchema))),
  },
  { additionalProperties: s.json() },
);
