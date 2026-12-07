import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerOverrideSchema, type ContainerOverride } from "./container-override.js";
import { ephemeralStorageSchema, type EphemeralStorage } from "./ephemeral-storage.js";
import {
  inferenceAcceleratorOverrideSchema,
  type InferenceAcceleratorOverride,
} from "./inference-accelerator-override.js";

export type TaskOverride = {
  /** One or more container overrides that are sent to a task. */
  containerOverrides?: ContainerOverride[];
  /** The CPU override for the task. */
  cpu?: string;
  /** The Elastic Inference accelerator override for the task. */
  inferenceAcceleratorOverrides?: InferenceAcceleratorOverride[];
  /**
   * The Amazon Resource Name (ARN) of the task execution role override for the task. For more
   * information, see Amazon ECS task execution IAM role in the Amazon Elastic Container Service
   * Developer Guide.
   */
  executionRoleArn?: string;
  /** The memory override for the task. */
  memory?: string;
  /**
   * The Amazon Resource Name (ARN) of the role that containers in this task can assume. All
   * containers in this task are granted the permissions that are specified in this role. For more
   * information, see IAM Role for Tasks in the Amazon Elastic Container Service Developer Guide.
   */
  taskRoleArn?: string;
  ephemeralStorage?: EphemeralStorage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOverrideSchema: Schema<TaskOverride> = s.object<TaskOverride>(
  {
    containerOverrides: s.optional(s.array(s.lazy(() => containerOverrideSchema))),
    cpu: s.optional(s.string()),
    inferenceAcceleratorOverrides: s.optional(s.array(s.lazy(() => inferenceAcceleratorOverrideSchema))),
    executionRoleArn: s.optional(s.string()),
    memory: s.optional(s.string()),
    taskRoleArn: s.optional(s.string()),
    ephemeralStorage: s.optional(s.lazy(() => ephemeralStorageSchema)),
  },
  { additionalProperties: s.json() },
);
