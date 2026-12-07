import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the task's elastic network interface receives a public IP address. Consider the following
 * when you set this value: When you use create-service or update-service, the default is DISABLED.
 * When the service deploymentController is ECS, the value must be DISABLED.
 */
export const AssignPublicIp = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AssignPublicIp = (typeof AssignPublicIp)[keyof typeof AssignPublicIp] | (string & {});

export const assignPublicIpSchema: EnumSchema<AssignPublicIp> = s.enumOf<AssignPublicIp>(AssignPublicIp);
