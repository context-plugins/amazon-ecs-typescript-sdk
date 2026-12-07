import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionInfo = {
  /** The version number of the Amazon ECS container agent. */
  agentVersion?: string;
  /**
   * The Git commit hash for the Amazon ECS container agent build on the amazon-ecs-agent GitHub
   * repository.
   */
  agentHash?: string;
  /** The Docker version that's running on the container instance. */
  dockerVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionInfoSchema: Schema<VersionInfo> = s.object<VersionInfo>(
  {
    agentVersion: s.optional(s.string()),
    agentHash: s.optional(s.string()),
    dockerVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
