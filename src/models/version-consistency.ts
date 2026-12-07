import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether Amazon ECS will resolve the container image tag provided in the container
 * definition to an image digest. By default, the value is enabled. If you set the value for a
 * container as disabled, Amazon ECS will not resolve the provided container image tag to a digest
 * and will use the original image URI specified in the container definition for deployment. For
 * more information about container image resolution, see Container image resolution in the Amazon
 * ECS Developer Guide.
 */
export const VersionConsistency = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type VersionConsistency = (typeof VersionConsistency)[keyof typeof VersionConsistency] | (string & {});

export const versionConsistencySchema: EnumSchema<VersionConsistency> =
  s.enumOf<VersionConsistency>(VersionConsistency);
