import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fSxWindowsFileServerAuthorizationConfigSchema,
  type FSxWindowsFileServerAuthorizationConfig,
} from "./fsx-windows-file-server-authorization-config.js";

export type FSxWindowsFileServerVolumeConfiguration = {
  /** The Amazon FSx for Windows File Server file system ID to use. */
  fileSystemId: string;
  /**
   * The directory within the Amazon FSx for Windows File Server file system to mount as the root
   * directory inside the host.
   */
  rootDirectory: string;
  authorizationConfig: FSxWindowsFileServerAuthorizationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fSxWindowsFileServerVolumeConfigurationSchema: Schema<FSxWindowsFileServerVolumeConfiguration> =
  s.object<FSxWindowsFileServerVolumeConfiguration>(
    {
      fileSystemId: s.string(),
      rootDirectory: s.string(),
      authorizationConfig: fSxWindowsFileServerAuthorizationConfigSchema,
    },
    { additionalProperties: s.json() },
  );
