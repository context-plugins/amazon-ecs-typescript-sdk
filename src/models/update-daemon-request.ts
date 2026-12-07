import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  daemonDeploymentConfigurationSchema,
  type DaemonDeploymentConfiguration,
} from "./daemon-deployment-configuration.js";
import {
  propagateTagsUpdateDaemonRequestSchema,
  type PropagateTagsUpdateDaemonRequest,
} from "./propagate-tags-update-daemon-request.js";

export type UpdateDaemonRequest = {
  /** The Amazon Resource Name (ARN) of the daemon to update. */
  daemonArn: string;
  /** The Amazon Resource Name (ARN) of the daemon task definition to use for the updated daemon. */
  daemonTaskDefinitionArn: string;
  /** The Amazon Resource Names (ARNs) of the capacity providers to associate with the daemon. */
  capacityProviderArns: string[];
  deploymentConfiguration?: DaemonDeploymentConfiguration;
  /**
   * Specifies whether to propagate the tags from the daemon to the daemon tasks. If you don't
   * specify a value, the tags aren't propagated. You can only propagate tags to daemon tasks during
   * task creation.
   */
  propagateTags?: PropagateTagsUpdateDaemonRequest;
  /**
   * Specifies whether to turn on Amazon ECS managed tags for the tasks in the daemon. For more
   * information, see Tagging your Amazon ECS resources in the Amazon Elastic Container Service
   * Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * If true, the execute command functionality is turned on for all tasks in the daemon. If false,
   * the execute command functionality is turned off.
   */
  enableExecuteCommand?: boolean;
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

export const updateDaemonRequestSchema: Schema<UpdateDaemonRequest> = s.object<UpdateDaemonRequest>(
  {
    daemonArn: s.string(),
    daemonTaskDefinitionArn: s.string(),
    capacityProviderArns: s.array(s.string()),
    deploymentConfiguration: s.optional(s.lazy(() => daemonDeploymentConfigurationSchema)),
    propagateTags: s.optional(s.lazy(() => propagateTagsUpdateDaemonRequestSchema)),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    critical: s.optional(s.boolean()),
    _keysMap: {
      enableEcsManagedTags: "enableECSManagedTags",
    },
  },
  { additionalProperties: s.json() },
);
