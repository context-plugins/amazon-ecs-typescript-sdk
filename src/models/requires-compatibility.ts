import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RequiresCompatibility = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type RequiresCompatibility =
  | (typeof RequiresCompatibility)[keyof typeof RequiresCompatibility]
  | (string & {});

export const requiresCompatibilitySchema: EnumSchema<RequiresCompatibility> =
  s.enumOf<RequiresCompatibility>(RequiresCompatibility);
