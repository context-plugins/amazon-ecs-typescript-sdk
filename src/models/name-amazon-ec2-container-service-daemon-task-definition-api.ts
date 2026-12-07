import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the ulimit. */
export const NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi = {
  Core: "core",
  Cpu: "cpu",
  Data: "data",
  Fsize: "fsize",
  Locks: "locks",
  Memlock: "memlock",
  Msgqueue: "msgqueue",
  Nice: "nice",
  Nofile: "nofile",
  Nproc: "nproc",
  Rss: "rss",
  Rtprio: "rtprio",
  Rttime: "rttime",
  Sigpending: "sigpending",
  Stack: "stack",
} as const;
export type NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi =
  | (typeof NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi)[keyof typeof NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi]
  | (string & {});

export const nameAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema: EnumSchema<NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi> =
  s.enumOf<NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi>(
    NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
  );
