import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system. */
export const OperatingSystemFamily = {
  WindowsServer2019Full: "WINDOWS_SERVER_2019_FULL",
  WindowsServer2019Core: "WINDOWS_SERVER_2019_CORE",
  WindowsServer2016Full: "WINDOWS_SERVER_2016_FULL",
  WindowsServer2004Core: "WINDOWS_SERVER_2004_CORE",
  WindowsServer2022Core: "WINDOWS_SERVER_2022_CORE",
  WindowsServer2022Full: "WINDOWS_SERVER_2022_FULL",
  WindowsServer2025Core: "WINDOWS_SERVER_2025_CORE",
  WindowsServer2025Full: "WINDOWS_SERVER_2025_FULL",
  WindowsServer20H2Core: "WINDOWS_SERVER_20H2_CORE",
  Linux: "LINUX",
} as const;
export type OperatingSystemFamily =
  | (typeof OperatingSystemFamily)[keyof typeof OperatingSystemFamily]
  | (string & {});

export const operatingSystemFamilySchema: EnumSchema<OperatingSystemFamily> =
  s.enumOf<OperatingSystemFamily>(OperatingSystemFamily);
