import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the most recent agent update. If an update wasn't ever requested, this value is
 * NULL.
 */
export const AgentUpdateStatus = {
  Pending: "PENDING",
  Staging: "STAGING",
  Staged: "STAGED",
  Updating: "UPDATING",
  Updated: "UPDATED",
  Failed: "FAILED",
} as const;
export type AgentUpdateStatus = (typeof AgentUpdateStatus)[keyof typeof AgentUpdateStatus] | (string & {});

export const agentUpdateStatusSchema: EnumSchema<AgentUpdateStatus> =
  s.enumOf<AgentUpdateStatus>(AgentUpdateStatus);
