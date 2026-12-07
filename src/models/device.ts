import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type Device = {
  /** The path for the device on the host container instance. */
  hostPath: string;
  /** The path inside the container at which to expose the host device. */
  containerPath?: string;
  /**
   * The explicit permissions to provide to the container for the device. By default, the container
   * has permissions for read, write, and mknod for the device.
   */
  permissions?: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSchema: Schema<Device> = s.object<Device>(
  {
    hostPath: s.string(),
    containerPath: s.optional(s.string()),
    permissions: s.optional(s.array(s.lazy(() => permissionSchema))),
  },
  { additionalProperties: s.json() },
);
