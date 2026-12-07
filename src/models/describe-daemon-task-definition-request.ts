import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDaemonTaskDefinitionRequest = {
  /**
   * The family for the latest ACTIVE revision, family and revision (family:revision) for a specific
   * revision in the family, or full Amazon Resource Name (ARN) of the daemon task definition to
   * describe.
   */
  daemonTaskDefinition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonTaskDefinitionRequestSchema: Schema<DescribeDaemonTaskDefinitionRequest> =
  s.object<DescribeDaemonTaskDefinitionRequest>(
    {
      daemonTaskDefinition: s.string(),
    },
    { additionalProperties: s.json() },
  );
