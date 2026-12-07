import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall health status of the container instance. This is an aggregate status of all container
 * instance health checks.
 */
export const OverallStatus = {
  Ok: "OK",
  Impaired: "IMPAIRED",
  InsufficientData: "INSUFFICIENT_DATA",
  Initializing: "INITIALIZING",
} as const;
export type OverallStatus = (typeof OverallStatus)[keyof typeof OverallStatus] | (string & {});

export const overallStatusSchema: EnumSchema<OverallStatus> = s.enumOf<OverallStatus>(OverallStatus);
