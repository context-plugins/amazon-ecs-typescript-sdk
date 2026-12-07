import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The filesystem type for the volume. For volumes created from a snapshot, you must specify the
 * same filesystem type that the volume was using when the snapshot was created. If there is a
 * filesystem type mismatch, the tasks will fail to start. The available Linux filesystem types are
 * ext3, ext4, and xfs. If no value is specified, the xfs filesystem type is used by default. The
 * available Windows filesystem types are NTFS.
 */
export const FilesystemType = {
  Ext3: "ext3",
  Ext4: "ext4",
  Xfs: "xfs",
  Ntfs: "ntfs",
} as const;
export type FilesystemType = (typeof FilesystemType)[keyof typeof FilesystemType] | (string & {});

export const filesystemTypeSchema: EnumSchema<FilesystemType> = s.enumOf<FilesystemType>(FilesystemType);
