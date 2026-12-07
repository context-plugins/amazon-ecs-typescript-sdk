import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceConnectTestTrafficRulesSchema,
  type ServiceConnectTestTrafficRules,
} from "./service-connect-test-traffic-rules.js";

export type ServiceConnectClientAlias = {
  /**
   * The listening port number for the Service Connect proxy. This port is available inside of all
   * of the tasks within the same namespace. To avoid changing your applications in client Amazon
   * ECS services, set this to the same port that the client application uses by default. For more
   * information, see Service Connect in the Amazon Elastic Container Service Developer Guide.
   */
  port: number;
  /**
   * The dnsName is the name that you use in the applications of client tasks to connect to this
   * service. The name must be a valid DNS name but doesn't need to be fully-qualified. The name can
   * include up to 127 characters. The name can include lowercase letters, numbers, underscores (_),
   * hyphens (-), and periods (.). The name can't start with a hyphen. If this parameter isn't
   * specified, the default value of discoveryName.namespace is used. If the discoveryName isn't
   * specified, the port mapping name from the task definition is used in portName.namespace. To
   * avoid changing your applications in client
   */
  dnsName?: string;
  testTrafficRules?: ServiceConnectTestTrafficRules;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConnectClientAliasSchema: Schema<ServiceConnectClientAlias> =
  s.object<ServiceConnectClientAlias>(
    {
      port: s.int(),
      dnsName: s.optional(s.string()),
      testTrafficRules: s.optional(s.lazy(() => serviceConnectTestTrafficRulesSchema)),
    },
    { additionalProperties: s.json() },
  );
