import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Linux filesystem type for the volume. For volumes created from a snapshot, you must specify
 * the same filesystem type that the volume was using when the snapshot was created. If there is a
 * filesystem type mismatch, the task will fail to start. The available filesystem types are ext3,
 * ext4, and xfs. If no value is specified, the xfs filesystem type is used by default.
 */
export const FilesystemTypeAmazonEc2ContainerServiceTasksApi = {
  Ext3: "ext3",
  Ext4: "ext4",
  Xfs: "xfs",
  Ntfs: "ntfs",
} as const;
export type FilesystemTypeAmazonEc2ContainerServiceTasksApi =
  | (typeof FilesystemTypeAmazonEc2ContainerServiceTasksApi)[keyof typeof FilesystemTypeAmazonEc2ContainerServiceTasksApi]
  | (string & {});

export const filesystemTypeAmazonEc2ContainerServiceTasksApiSchema: EnumSchema<FilesystemTypeAmazonEc2ContainerServiceTasksApi> =
  s.enumOf<FilesystemTypeAmazonEc2ContainerServiceTasksApi>(FilesystemTypeAmazonEc2ContainerServiceTasksApi);
