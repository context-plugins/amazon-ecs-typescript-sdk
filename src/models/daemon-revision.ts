import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daemonContainerImageSchema, type DaemonContainerImage } from "./daemon-container-image.js";
import {
  propagateTagsAmazonEc2ContainerServiceOperationsApiSchema,
  type PropagateTagsAmazonEc2ContainerServiceOperationsApi,
} from "./propagate-tags-amazon-ec2-container-service-operations-api.js";

export type DaemonRevision = {
  /** The Amazon Resource Name (ARN) of the daemon revision. */
  daemonRevisionArn?: string;
  /** The Amazon Resource Name (ARN) of the cluster that hosts the daemon. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the daemon for this revision. */
  daemonArn?: string;
  /** The Amazon Resource Name (ARN) of the daemon task definition used by this revision. */
  daemonTaskDefinitionArn?: string;
  /** The Unix timestamp for the time when the daemon revision was created. */
  createdAt?: Date;
  /** The container images used by the daemon revision. */
  containerImages?: DaemonContainerImage[];
  /** Specifies whether tags are propagated from the daemon to the daemon tasks. */
  propagateTags?: PropagateTagsAmazonEc2ContainerServiceOperationsApi;
  /** Specifies whether Amazon ECS managed tags are turned on for the daemon tasks. */
  enableEcsManagedTags?: boolean;
  /** Specifies whether the execute command functionality is turned on for the daemon tasks. */
  enableExecuteCommand?: boolean;
  /**
   * If the critical parameter of this daemon revision is true, and the daemon task fails, stops, or
   * becomes unhealthy, Amazon ECS drains the container instance and stops the other tasks running
   * on it. If the parameter is false, the daemon task failure doesn't affect the other tasks on the
   * instance, and doesn't block instance registration. The default value is true.
   */
  critical?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daemonRevisionSchema: Schema<DaemonRevision> = s.object<DaemonRevision>(
  {
    daemonRevisionArn: s.optional(s.string()),
    clusterArn: s.optional(s.string()),
    daemonArn: s.optional(s.string()),
    daemonTaskDefinitionArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    containerImages: s.optional(s.array(s.lazy(() => daemonContainerImageSchema))),
    propagateTags: s.optional(s.lazy(() => propagateTagsAmazonEc2ContainerServiceOperationsApiSchema)),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    critical: s.optional(s.boolean()),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
