import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3FilesVolumeConfiguration = {
  /** The full ARN of the S3 Files file system to mount. */
  fileSystemArn: string;
  /**
   * The directory within the Amazon S3 Files file system to mount as the root directory. If this
   * parameter is omitted, the root of the Amazon S3 Files file system will be used. Specifying /
   * will have the same effect as omitting this parameter. If a S3 Files access point is specified
   * in the accessPointArn, the root directory parameter must either be omitted or set to / which
   * will enforce the path set on the S3 Files access point.
   */
  rootDirectory?: string;
  /**
   * The port to use for sending encrypted data between the ECS host and the S3 Files file system.
   * If you do not specify a transit encryption port, it will use the port selection strategy that
   * the Amazon S3 Files mount helper uses. For more information, see S3 Files mount helper.
   */
  transitEncryptionPort?: number;
  /**
   * The full ARN of the S3 Files access point to use. If an access point is specified, the root
   * directory value specified in the S3FilesVolumeConfiguration must either be omitted or set to /
   * which will enforce the path set on the S3 Files access point. For more information, see
   * Creating S3 Files access points.
   */
  accessPointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3FilesVolumeConfigurationSchema: Schema<S3FilesVolumeConfiguration> =
  s.object<S3FilesVolumeConfiguration>(
    {
      fileSystemArn: s.string(),
      rootDirectory: s.optional(s.string()),
      transitEncryptionPort: s.optional(s.int()),
      accessPointArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
