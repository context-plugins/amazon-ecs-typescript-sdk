import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterContainerInstanceRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container
   * instance to deregister. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The container instance ID or full ARN of the container instance to deregister. For more
   * information about the ARN format, see Amazon Resource Name (ARN) in the Amazon ECS Developer
   * Guide.
   */
  containerInstance: string;
  /**
   * Forces the container instance to be deregistered. If you have tasks running on the container
   * instance when you deregister it with the force option, these tasks remain running until you
   * terminate the instance or the tasks stop through some other means, but they're orphaned (no
   * longer monitored or accounted for by Amazon ECS). If an orphaned task on your container
   * instance is part of an Amazon ECS service, then the service scheduler starts another copy of
   * that task, on a different container instance if possible. Any containers in orphaned service
   * tasks that are registered with a Classic Load Bal
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterContainerInstanceRequestSchema: Schema<DeregisterContainerInstanceRequest> =
  s.object<DeregisterContainerInstanceRequest>(
    {
      cluster: s.optional(s.string()),
      containerInstance: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
