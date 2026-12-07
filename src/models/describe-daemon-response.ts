import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonDetailSchema, type DaemonDetail } from "./daemon-detail.js";

export type DescribeDaemonResponse = {
  daemon?: DaemonDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDaemonResponseSchema: Schema<DescribeDaemonResponse> = s.object<DescribeDaemonResponse>(
  {
    daemon: s.optional(s.lazy(() => daemonDetailSchema)),
  },
  { additionalProperties: s.json() },
);
