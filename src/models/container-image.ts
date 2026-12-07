import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerImage = {
  /** The name of the container. */
  containerName?: string;
  /** The container image digest. */
  imageDigest?: string;
  /** The container image. */
  image?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerImageSchema: Schema<ContainerImage> = s.object<ContainerImage>(
  {
    containerName: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
    image: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
