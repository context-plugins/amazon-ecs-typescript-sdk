import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Compatibility = {
  Ec2: "EC2",
  Fargate: "FARGATE",
  External: "EXTERNAL",
  ManagedInstances: "MANAGED_INSTANCES",
} as const;
export type Compatibility = (typeof Compatibility)[keyof typeof Compatibility] | (string & {});

export const compatibilitySchema: EnumSchema<Compatibility> = s.enumOf<Compatibility>(Compatibility);
