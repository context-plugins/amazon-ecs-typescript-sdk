import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDaemonTaskDefinitionResponse = {
  /** The full Amazon Resource Name (ARN) of the deleted daemon task definition. */
  daemonTaskDefinitionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDaemonTaskDefinitionResponseSchema: Schema<DeleteDaemonTaskDefinitionResponse> =
  s.object<DeleteDaemonTaskDefinitionResponse>(
    {
      daemonTaskDefinitionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
