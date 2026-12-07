import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The update status of the capacity provider. The following are the possible states that is
 * returned. DELETE_IN_PROGRESS The capacity provider is in the process of being deleted.
 * DELETE_COMPLETE The capacity provider was successfully deleted and has an INACTIVE status.
 * DELETE_FAILED The capacity provider can't be deleted. The update status reason provides further
 * details about why the delete failed.
 */
export const UpdateStatus = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteFailed: "DELETE_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
