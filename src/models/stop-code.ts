import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The stop code indicating why a task was stopped. The stoppedReason might contain additional
 * details. For more information about stop code, see Stopped tasks error codes in the Amazon ECS
 * Developer Guide.
 */
export const StopCode = {
  TaskFailedToStart: "TaskFailedToStart",
  EssentialContainerExited: "EssentialContainerExited",
  UserInitiated: "UserInitiated",
  ServiceSchedulerInitiated: "ServiceSchedulerInitiated",
  SpotInterruption: "SpotInterruption",
  TerminationNotice: "TerminationNotice",
  InfrastructureHealth: "InfrastructureHealth",
} as const;
export type StopCode = (typeof StopCode)[keyof typeof StopCode] | (string & {});

export const stopCodeSchema: EnumSchema<StopCode> = s.enumOf<StopCode>(StopCode);
