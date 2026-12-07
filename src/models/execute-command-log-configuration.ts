import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteCommandLogConfiguration = {
  /**
   * The name of the CloudWatch log group to send logs to. The CloudWatch log group must already be
   * created.
   */
  cloudWatchLogGroupName?: string;
  /**
   * Determines whether to use encryption on the CloudWatch logs. If not specified, encryption will
   * be off.
   */
  cloudWatchEncryptionEnabled?: boolean;
  /** The name of the S3 bucket to send logs to. The S3 bucket must already be created. */
  s3BucketName?: string;
  /**
   * Determines whether to use encryption on the S3 logs. If not specified, encryption is not used.
   */
  s3EncryptionEnabled?: boolean;
  /** An optional folder in the S3 bucket to place logs in. */
  s3KeyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeCommandLogConfigurationSchema: Schema<ExecuteCommandLogConfiguration> =
  s.object<ExecuteCommandLogConfiguration>(
    {
      cloudWatchLogGroupName: s.optional(s.string()),
      cloudWatchEncryptionEnabled: s.optional(s.boolean()),
      s3BucketName: s.optional(s.string()),
      s3EncryptionEnabled: s.optional(s.boolean()),
      s3KeyPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
