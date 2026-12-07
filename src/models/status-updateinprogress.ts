import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway. */
export const StatusUpdateinprogress = {
  Active: "ACTIVE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusUpdateinprogress =
  | (typeof StatusUpdateinprogress)[keyof typeof StatusUpdateinprogress]
  | (string & {});

export const statusUpdateinprogressSchema: EnumSchema<StatusUpdateinprogress> =
  s.enumOf<StatusUpdateinprogress>(StatusUpdateinprogress);
