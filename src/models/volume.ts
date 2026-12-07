import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dockerVolumeConfigurationSchema,
  type DockerVolumeConfiguration,
} from "./docker-volume-configuration.js";
import { efsVolumeConfigurationSchema, type EfsVolumeConfiguration } from "./efs-volume-configuration.js";
import {
  fSxWindowsFileServerVolumeConfigurationSchema,
  type FSxWindowsFileServerVolumeConfiguration,
} from "./fsx-windows-file-server-volume-configuration.js";
import { hostVolumePropertiesSchema, type HostVolumeProperties } from "./host-volume-properties.js";
import {
  s3FilesVolumeConfigurationSchema,
  type S3FilesVolumeConfiguration,
} from "./s3-files-volume-configuration.js";

export type Volume = {
  /**
   * The name of the volume. Up to 255 letters (uppercase and lowercase), numbers, underscores, and
   * hyphens are allowed. When using a volume configured at launch, the name is required and must
   * also be specified as the volume name in the ServiceVolumeConfiguration or
   * TaskVolumeConfiguration parameter when creating your service or standalone task. For all other
   * types of volumes, this name is referenced in the sourceVolume parameter of the mountPoints
   * object in the container definition. When a volume is using the efsVolumeConfiguration, the name
   * is required. When a volume is using the s3filesVolumeCon
   */
  name?: string;
  host?: HostVolumeProperties;
  dockerVolumeConfiguration?: DockerVolumeConfiguration;
  efsVolumeConfiguration?: EfsVolumeConfiguration;
  s3FilesVolumeConfiguration?: S3FilesVolumeConfiguration;
  fsxWindowsFileServerVolumeConfiguration?: FSxWindowsFileServerVolumeConfiguration;
  /**
   * Indicates whether the volume should be configured at launch time. This is used to create Amazon
   * EBS volumes for standalone tasks or tasks created as part of a service. Each task definition
   * revision may only have one volume configured at launch in the volume configuration. To
   * configure a volume at launch time, use this task definition revision and specify a
   * volumeConfigurations object when calling the CreateService, UpdateService, RunTask or StartTask
   * APIs.
   */
  configuredAtLaunch?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeSchema: Schema<Volume> = s.object<Volume>(
  {
    name: s.optional(s.string()),
    host: s.optional(s.lazy(() => hostVolumePropertiesSchema)),
    dockerVolumeConfiguration: s.optional(s.lazy(() => dockerVolumeConfigurationSchema)),
    efsVolumeConfiguration: s.optional(s.lazy(() => efsVolumeConfigurationSchema)),
    s3FilesVolumeConfiguration: s.optional(s.lazy(() => s3FilesVolumeConfigurationSchema)),
    fsxWindowsFileServerVolumeConfiguration: s.optional(
      s.lazy(() => fSxWindowsFileServerVolumeConfigurationSchema),
    ),
    configuredAtLaunch: s.optional(s.boolean()),
    _keysMap: {
      s3FilesVolumeConfiguration: "s3filesVolumeConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
