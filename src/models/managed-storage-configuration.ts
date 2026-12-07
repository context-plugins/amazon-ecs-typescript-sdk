import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedStorageConfiguration = {
  /**
   * Specify a Key Management Service key ID to encrypt Amazon ECS managed storage. When you specify
   * a kmsKeyId, Amazon ECS uses the key to encrypt data volumes managed by Amazon ECS that are
   * attached to tasks in the cluster. The following data volumes are managed by Amazon ECS: Amazon
   * EBS. For more information about encryption of Amazon EBS volumes attached to Amazon ECS tasks,
   * see Encrypt data stored in Amazon EBS volumes for Amazon ECS in the Amazon Elastic Container
   * Service Developer Guide. The key must be a single Region key.
   */
  kmsKeyId?: string;
  /**
   * Specify the Key Management Service key ID for Fargate ephemeral storage. When you specify a
   * fargateEphemeralStorageKmsKeyId, Amazon Web Services Fargate uses the key to encrypt data at
   * rest in ephemeral storage. For more information about Fargate ephemeral storage encryption, see
   * Customer managed keys for Amazon Web Services Fargate ephemeral storage for Amazon ECS in the
   * Amazon Elastic Container Service Developer Guide. The key must be a single Region key.
   */
  fargateEphemeralStorageKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedStorageConfigurationSchema: Schema<ManagedStorageConfiguration> =
  s.object<ManagedStorageConfiguration>(
    {
      kmsKeyId: s.optional(s.string()),
      fargateEphemeralStorageKmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
