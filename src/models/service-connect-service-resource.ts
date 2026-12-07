import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceConnectServiceResource = {
  /**
   * The discovery name of this Service Connect resource. The discoveryName is the name of the new
   * Cloud Map service that Amazon ECS creates for this Amazon ECS service. This must be unique
   * within the Cloud Map namespace. The name can contain up to 64 characters. The name can include
   * lowercase letters, numbers, underscores (_), and hyphens (-). The name can't start with a
   * hyphen. If the discoveryName isn't specified, the port mapping name from the task definition is
   * used in portName.namespace.
   */
  discoveryName?: string;
  /**
   * The Amazon Resource Name (ARN) for the service in Cloud Map that matches the discovery name for
   * this Service Connect resource. You can use this ARN in other integrations with Cloud Map.
   * However, Service Connect can't ensure connectivity outside of Amazon ECS.
   */
  discoveryArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectServiceResourceSchema: Schema<ServiceConnectServiceResource> =
  s.object<ServiceConnectServiceResource>(
    {
      discoveryName: s.optional(s.string()),
      discoveryArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
