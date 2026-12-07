import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The time when Amazon ECS removes the source revisions' tasks relative to deployment completion.
 * The valid values are: BLOCKING—Amazon ECS removes the previous tasks before it marks the
 * deployment as successful. DEFERRED—Amazon ECS marks the deployment successful, and then removes
 * the previous tasks in the background.
 */
export const SourceServiceRevisionCleanup = {
  Blocking: "BLOCKING",
  Deferred: "DEFERRED",
} as const;
export type SourceServiceRevisionCleanup =
  | (typeof SourceServiceRevisionCleanup)[keyof typeof SourceServiceRevisionCleanup]
  | (string & {});

export const sourceServiceRevisionCleanupSchema: EnumSchema<SourceServiceRevisionCleanup> =
  s.enumOf<SourceServiceRevisionCleanup>(SourceServiceRevisionCleanup);
