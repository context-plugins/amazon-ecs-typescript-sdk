import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDaemonTaskDefinitionRequest = {
  /**
   * The family and revision (family:revision) or full Amazon Resource Name (ARN) of the daemon task
   * definition to delete.
   */
  daemonTaskDefinition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDaemonTaskDefinitionRequestSchema: Schema<DeleteDaemonTaskDefinitionRequest> =
  s.object<DeleteDaemonTaskDefinitionRequest>(
    {
      daemonTaskDefinition: s.string(),
    },
    { additionalProperties: s.json() },
  );
