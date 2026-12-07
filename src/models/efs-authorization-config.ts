import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamSchema, type Iam } from "./iam.js";

export type EfsAuthorizationConfig = {
  /**
   * The Amazon EFS access point ID to use. If an access point is specified, the root directory
   * value specified in the EFSVolumeConfiguration must either be omitted or set to / which will
   * enforce the path set on the EFS access point. If an access point is used, transit encryption
   * must be on in the EFSVolumeConfiguration. For more information, see Working with Amazon EFS
   * access points in the Amazon Elastic File System User Guide.
   */
  accessPointId?: string;
  /**
   * Determines whether to use the Amazon ECS task role defined in a task definition when mounting
   * the Amazon EFS file system. If it is turned on, transit encryption must be turned on in the
   * EFSVolumeConfiguration. If this parameter is omitted, the default value of DISABLED is used.
   * For more information, see Using Amazon EFS access points in the Amazon Elastic Container
   * Service Developer Guide.
   */
  iam?: Iam;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efsAuthorizationConfigSchema: Schema<EfsAuthorizationConfig> = s.object<EfsAuthorizationConfig>(
  {
    accessPointId: s.optional(s.string()),
    iam: s.optional(s.lazy(() => iamSchema)),
  },
  { additionalProperties: s.json() },
);
