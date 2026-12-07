import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type ContainerDependency = {
  /** The name of a container. */
  containerName: string;
  /**
   * The dependency condition of the container. The following are the available conditions and their
   * behavior: START - This condition emulates the behavior of links and volumes today. It validates
   * that a dependent container is started before permitting other containers to start. COMPLETE -
   * This condition validates that a dependent container runs to completion (exits) before
   * permitting other containers to start. This can be useful for nonessential containers that run a
   * script and then exit. This condition can't be set on an essential container. SUCCESS - This
   * condition is the same as COMPLETE, but i
   */
  condition: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerDependencySchema: Schema<ContainerDependency> = s.object<ContainerDependency>(
  {
    containerName: s.string(),
    condition: conditionSchema,
  },
  { additionalProperties: s.json() },
);
