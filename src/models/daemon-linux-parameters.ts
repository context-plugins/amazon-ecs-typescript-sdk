import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";
import { kernelCapabilitiesSchema, type KernelCapabilities } from "./kernel-capabilities.js";
import { tmpfsSchema, type Tmpfs } from "./tmpfs.js";

export type DaemonLinuxParameters = {
  capabilities?: KernelCapabilities;
  /** Any host devices to expose to the container. */
  devices?: Device[];
  /** Run an init process inside the container that forwards signals and reaps processes. */
  initProcessEnabled?: boolean;
  /** The container path, mount options, and size (in MiB) of the tmpfs mount. */
  tmpfs?: Tmpfs[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonLinuxParametersSchema: Schema<DaemonLinuxParameters> = s.object<DaemonLinuxParameters>(
  {
    capabilities: s.optional(s.lazy(() => kernelCapabilitiesSchema)),
    devices: s.optional(s.array(s.lazy(() => deviceSchema))),
    initProcessEnabled: s.optional(s.boolean()),
    tmpfs: s.optional(s.array(s.lazy(() => tmpfsSchema))),
  },
  { additionalProperties: s.json() },
);
