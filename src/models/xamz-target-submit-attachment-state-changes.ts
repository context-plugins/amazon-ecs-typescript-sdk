import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSubmitAttachmentStateChanges = {
  AmazonEc2ContainerServiceV20141113SubmitAttachmentStateChanges:
    "AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges",
} as const;
export type XAmzTargetSubmitAttachmentStateChanges =
  | (typeof XAmzTargetSubmitAttachmentStateChanges)[keyof typeof XAmzTargetSubmitAttachmentStateChanges]
  | (string & {});

export const xAmzTargetSubmitAttachmentStateChangesSchema: EnumSchema<XAmzTargetSubmitAttachmentStateChanges> =
  s.enumOf<XAmzTargetSubmitAttachmentStateChanges>(XAmzTargetSubmitAttachmentStateChanges);
