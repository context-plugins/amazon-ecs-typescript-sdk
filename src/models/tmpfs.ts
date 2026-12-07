import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tmpfs = {
  /** The absolute file path where the tmpfs volume is to be mounted. */
  containerPath: string;
  /** The maximum size (in MiB) of the tmpfs volume. */
  size: number;
  /**
   * The list of tmpfs volume mount options. Valid values: "defaults" | "ro" | "rw" | "suid" |
   * "nosuid" | "dev" | "nodev" | "exec" | "noexec" | "sync" | "async" | "dirsync" | "remount" |
   * "mand" | "nomand" | "atime" | "noatime" | "diratime" | "nodiratime" | "bind" | "rbind" |
   * "unbindable" | "runbindable" | "private" | "rprivate" | "shared" | "rshared" | "slave" |
   * "rslave" | "relatime" | "norelatime" | "strictatime" | "nostrictatime" | "mode" | "uid" | "gid"
   * | "nr_inodes" | "nr_blocks" | "mpol"
   */
  mountOptions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tmpfsSchema: Schema<Tmpfs> = s.object<Tmpfs>(
  {
    containerPath: s.string(),
    size: s.int(),
    mountOptions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
