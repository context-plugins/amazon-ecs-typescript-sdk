import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IPC namespace mode for the daemon. The valid values are none and shared. The default is none.
 * If none is specified or no value is provided, the daemon runs with its own IPC namespace,
 * isolated from other tasks. If shared is specified, the daemon joins the host IPC namespace,
 * making it accessible to non-daemon tasks that use ipcMode: "host" or other daemons that use
 * ipcMode: "shared".
 */
export const IpcMode = {
  None: "none",
  Shared: "shared",
} as const;
export type IpcMode = (typeof IpcMode)[keyof typeof IpcMode] | (string & {});

export const ipcModeSchema: EnumSchema<IpcMode> = s.enumOf<IpcMode>(IpcMode);
