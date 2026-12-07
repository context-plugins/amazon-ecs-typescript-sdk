import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonDeploymentConfigurationSchema,
  type DaemonDeploymentConfiguration,
} from "./daemon-deployment-configuration.js";
import {
  propagateTagsAmazonEc2ContainerServiceDaemonApiSchema,
  type PropagateTagsAmazonEc2ContainerServiceDaemonApi,
} from "./propagate-tags-amazon-ec2-container-service-daemon-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDaemonRequest = {
  /**
   * The name of the daemon. Up to 255 letters (uppercase and lowercase), numbers, underscores, and
   * hyphens are allowed.
   */
  daemonName: string;
  /** The Amazon Resource Name (ARN) of the cluster to create the daemon in. */
  clusterArn?: string;
  /** The Amazon Resource Name (ARN) of the daemon task definition to use for the daemon. */
  daemonTaskDefinitionArn: string;
  /**
   * The Amazon Resource Names (ARNs) of the capacity providers to associate with the daemon. The
   * daemon deploys tasks on container instances managed by these capacity providers.
   */
  capacityProviderArns: string[];
  deploymentConfiguration?: DaemonDeploymentConfiguration;
  /**
   * The metadata that you apply to the daemon to help you categorize and organize them. Each tag
   * consists of a key and an optional value. You define both of them. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Generally
   */
  tags?: Tag[];
  /**
   * Specifies whether to propagate the tags from the daemon to the daemon tasks. If you don't
   * specify a value, the tags aren't propagated. You can only propagate tags to daemon tasks during
   * task creation. To add tags to a task after task creation, use the TagResource API action.
   */
  propagateTags?: PropagateTagsAmazonEc2ContainerServiceDaemonApi;
  /**
   * Specifies whether to turn on Amazon ECS managed tags for the tasks in the daemon. For more
   * information, see Tagging your Amazon ECS resources in the Amazon Elastic Container Service
   * Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Determines whether the execute command functionality is turned on for the daemon. If true, the
   * execute command functionality is turned on for all tasks in the daemon.
   */
  enableExecuteCommand?: boolean;
  /**
   * An identifier that you provide to ensure the idempotency of the request. It must be unique and
   * is case sensitive. Up to 36 ASCII characters in the range of 33-126 (inclusive) are allowed.
   */
  clientToken?: string;
  /**
   * If the critical parameter of a daemon is true, and the daemon task fails, stops, or becomes
   * unhealthy, Amazon ECS drains the container instance and stops the other tasks running on it. If
   * the critical parameter is false, the daemon task failure doesn't affect the other tasks on the
   * instance. The default value is true. A non-critical daemon doesn't block instance registration.
   * The container instance becomes active and continues to run your other tasks, whether the daemon
   * task fails during scale-out or during a deployment. Amazon ECS emits an EventBridge event when
   * a daemon task fails to start,
   */
  critical?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDaemonRequestSchema: Schema<CreateDaemonRequest> = s.object<CreateDaemonRequest>(
  {
    daemonName: s.string(),
    clusterArn: s.optional(s.string()),
    daemonTaskDefinitionArn: s.string(),
    capacityProviderArns: s.array(s.string()),
    deploymentConfiguration: s.optional(s.lazy(() => daemonDeploymentConfigurationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    propagateTags: s.optional(s.lazy(() => propagateTagsAmazonEc2ContainerServiceDaemonApiSchema)),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    clientToken: s.optional(s.string()),
    critical: s.optional(s.boolean()),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
