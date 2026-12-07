import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propagateTagsEbsTagSpecificationSchema,
  type PropagateTagsEbsTagSpecification,
} from "./propagate-tags-ebs-tag-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type EbsTagSpecification = {
  /** The type of volume resource. @default "volume" */
  resourceType?: "volume";
  /**
   * The tags applied to this Amazon EBS volume. AmazonECSCreated and AmazonECSManaged are reserved
   * tags that can't be used.
   */
  tags?: Tag[];
  /**
   * Determines whether to propagate the tags from the task definition to the Amazon EBS volume.
   * Tags can only propagate to a SERVICE specified in ServiceVolumeConfiguration. If no value is
   * specified, the tags aren't propagated.
   */
  propagateTags?: PropagateTagsEbsTagSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsTagSpecificationSchema: Schema<EbsTagSpecification> = s.object<EbsTagSpecification>(
  {
    resourceType: s.defaulted(s.literal("volume"), "volume"),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    propagateTags: s.optional(s.lazy(() => propagateTagsEbsTagSpecificationSchema)),
  },
  { additionalProperties: s.json() },
);
