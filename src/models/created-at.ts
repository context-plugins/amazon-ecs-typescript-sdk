import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatedAt = {
  /**
   * Include service deployments in the result that were created before this time. The format is
   * yyyy-MM-dd HH:mm:ss.SSSSSS.
   */
  before?: Date;
  /**
   * Include service deployments in the result that were created after this time. The format is
   * yyyy-MM-dd HH:mm:ss.SSSSSS.
   */
  after?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createdAtSchema: Schema<CreatedAt> = s.object<CreatedAt>(
  {
    before: s.optional(s.dateTime()),
    after: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
