import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExecuteCommand = {
  AmazonEc2ContainerServiceV20141113ExecuteCommand: "AmazonEC2ContainerServiceV20141113.ExecuteCommand",
} as const;
export type XAmzTargetExecuteCommand =
  | (typeof XAmzTargetExecuteCommand)[keyof typeof XAmzTargetExecuteCommand]
  | (string & {});

export const xAmzTargetExecuteCommandSchema: EnumSchema<XAmzTargetExecuteCommand> =
  s.enumOf<XAmzTargetExecuteCommand>(XAmzTargetExecuteCommand);
