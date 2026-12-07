import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sharingStrategySchema, type SharingStrategy } from "./sharing-strategy.js";
import {
  typeAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type TypeAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "./type-amazon-ec2-container-service-task-definitions-api.js";

export type ResourceRequirement = {
  /**
   * The value for the specified resource type. You must specify this parameter unless the type is
   * GPU and you specify sharingStrategy. When the type is GPU, the value is the number of physical
   * GPUs the Amazon ECS container agent reserves for the container. The number of GPUs that's
   * reserved for all containers in a task can't exceed the number of available GPUs on the
   * container instance that the task is launched on. You can also specify ALL to allocate all
   * available GPUs on the instance to the container. When the type is NeuronDevice, the value must
   * be ALL. This allocates all available Neuron devic
   */
  value?: string;
  /** The type of resource to assign to a container. */
  type: TypeAmazonEc2ContainerServiceTaskDefinitionsApi;
  /** Exactly one member is set. */
  sharingStrategy?: SharingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceRequirementSchema: Schema<ResourceRequirement> = s.object<ResourceRequirement>(
  {
    value: s.optional(s.string()),
    type: typeAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
    sharingStrategy: s.optional(s.lazy(() => sharingStrategySchema)),
  },
  { additionalProperties: s.json() },
);
