import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the gateway route. */
export const StatusActive = {
  Active: "ACTIVE",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
