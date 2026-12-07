import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemControl = {
  /** The namespaced kernel parameter to set a value for. */
  namespace?: string;
  /**
   * The namespaced kernel parameter to set a value for. Valid IPC namespace values: "kernel.msgmax"
   * | "kernel.msgmnb" | "kernel.msgmni" | "kernel.sem" | "kernel.shmall" | "kernel.shmmax" |
   * "kernel.shmmni" | "kernel.shm_rmid_forced", and Sysctls that start with "fs.mqueue.*" Valid
   * network namespace values: Sysctls that start with "net.*". Only namespaced Sysctls that exist
   * within the container starting with "net.* are accepted. All of these values are supported by
   * Fargate.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemControlSchema: Schema<SystemControl> = s.object<SystemControl>(
  {
    namespace: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
