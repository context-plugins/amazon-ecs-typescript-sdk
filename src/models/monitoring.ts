import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * CloudWatch provides two categories of monitoring: basic monitoring and detailed monitoring. By
 * default, your managed instance is configured for basic monitoring. You can optionally enable
 * detailed monitoring to help you more quickly identify and act on operational issues. You can
 * enable or turn off detailed monitoring at launch or when the managed instance is running or
 * stopped. For more information, see Detailed monitoring for Amazon ECS Managed Instances in the
 * Amazon ECS Developer Guide.
 */
export const Monitoring = {
  Basic: "BASIC",
  Detailed: "DETAILED",
} as const;
export type Monitoring = (typeof Monitoring)[keyof typeof Monitoring] | (string & {});

export const monitoringSchema: EnumSchema<Monitoring> = s.enumOf<Monitoring>(Monitoring);
