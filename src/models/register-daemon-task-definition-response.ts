import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterDaemonTaskDefinitionResponse = {
  /** The full Amazon Resource Name (ARN) of the registered daemon task definition. */
  daemonTaskDefinitionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerDaemonTaskDefinitionResponseSchema: Schema<RegisterDaemonTaskDefinitionResponse> =
  s.object<RegisterDaemonTaskDefinitionResponse>(
    {
      daemonTaskDefinitionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
