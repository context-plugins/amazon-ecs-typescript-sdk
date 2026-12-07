import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The PID namespace mode for the daemon. The valid values are none and shared. The default is none.
 * If none is specified or no value is provided, the daemon runs with its own PID namespace,
 * isolated from other tasks. If shared is specified, the daemon joins the host PID namespace,
 * making it accessible to non-daemon tasks that use pidMode: "host" or other daemons that use
 * pidMode: "shared".
 */
export const PidMode = {
  None: "none",
  Shared: "shared",
} as const;
export type PidMode = (typeof PidMode)[keyof typeof PidMode] | (string & {});

export const pidModeSchema: EnumSchema<PidMode> = s.enumOf<PidMode>(PidMode);
