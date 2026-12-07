import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentFile = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 object containing the environment variable
   * file.
   */
  value: string;
  /**
   * The file type to use. Environment files are objects in Amazon S3. The only supported value is
   * s3.
   *
   * @default "s3"
   */
  type?: "s3";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentFileSchema: Schema<EnvironmentFile> = s.object<EnvironmentFile>(
  {
    value: s.string(),
    type: s.defaulted(s.literal("s3"), "s3"),
  },
  { additionalProperties: s.json() },
);
