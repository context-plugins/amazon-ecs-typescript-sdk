import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether to use encryption for Amazon EFS data in transit between the Amazon ECS host
 * and the Amazon EFS server. Transit encryption must be turned on if Amazon EFS IAM authorization
 * is used. If this parameter is omitted, the default value of DISABLED is used. For more
 * information, see Encrypting data in transit in the Amazon Elastic File System User Guide.
 */
export const TransitEncryption = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type TransitEncryption = (typeof TransitEncryption)[keyof typeof TransitEncryption] | (string & {});

export const transitEncryptionSchema: EnumSchema<TransitEncryption> =
  s.enumOf<TransitEncryption>(TransitEncryption);
