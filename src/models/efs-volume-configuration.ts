import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { efsAuthorizationConfigSchema, type EfsAuthorizationConfig } from "./efs-authorization-config.js";
import { transitEncryptionSchema, type TransitEncryption } from "./transit-encryption.js";

export type EfsVolumeConfiguration = {
  /** The Amazon EFS file system ID to use. */
  fileSystemId: string;
  /**
   * The directory within the Amazon EFS file system to mount as the root directory inside the host.
   * If this parameter is omitted, the root of the Amazon EFS volume will be used. Specifying / will
   * have the same effect as omitting this parameter. If an EFS access point is specified in the
   * authorizationConfig, the root directory parameter must either be omitted or set to / which will
   * enforce the path set on the EFS access point.
   */
  rootDirectory?: string;
  /**
   * Determines whether to use encryption for Amazon EFS data in transit between the Amazon ECS host
   * and the Amazon EFS server. Transit encryption must be turned on if Amazon EFS IAM authorization
   * is used. If this parameter is omitted, the default value of DISABLED is used. For more
   * information, see Encrypting data in transit in the Amazon Elastic File System User Guide.
   */
  transitEncryption?: TransitEncryption;
  /**
   * The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS
   * server. If you do not specify a transit encryption port, it will use the port selection
   * strategy that the Amazon EFS mount helper uses. For more information, see EFS mount helper in
   * the Amazon Elastic File System User Guide.
   */
  transitEncryptionPort?: number;
  authorizationConfig?: EfsAuthorizationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efsVolumeConfigurationSchema: Schema<EfsVolumeConfiguration> = s.object<EfsVolumeConfiguration>(
  {
    fileSystemId: s.string(),
    rootDirectory: s.optional(s.string()),
    transitEncryption: s.optional(s.lazy(() => transitEncryptionSchema)),
    transitEncryptionPort: s.optional(s.int()),
    authorizationConfig: s.optional(s.lazy(() => efsAuthorizationConfigSchema)),
  },
  { additionalProperties: s.json() },
);
