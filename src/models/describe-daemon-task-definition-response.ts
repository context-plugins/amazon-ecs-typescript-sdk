import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonTaskDefinitionSchema, type DaemonTaskDefinition } from "./daemon-task-definition.js";

export type DescribeDaemonTaskDefinitionResponse = {
  daemonTaskDefinition?: DaemonTaskDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonTaskDefinitionResponseSchema: Schema<DescribeDaemonTaskDefinitionResponse> =
  s.object<DescribeDaemonTaskDefinitionResponse>(
    {
      daemonTaskDefinition: s.optional(s.lazy(() => daemonTaskDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
