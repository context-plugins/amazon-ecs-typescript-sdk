import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
  type NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
} from "./name-amazon-ec2-container-service-daemon-task-definition-api.js";

export type Ulimit = {
  /** The type of the ulimit. */
  name: NameAmazonEc2ContainerServiceDaemonTaskDefinitionApi;
  /**
   * The soft limit for the ulimit type. The value can be specified in bytes, seconds, or as a
   * count, depending on the type of the ulimit.
   */
  softLimit: number;
  /**
   * The hard limit for the ulimit type. The value can be specified in bytes, seconds, or as a
   * count, depending on the type of the ulimit.
   */
  hardLimit: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ulimitSchema: Schema<Ulimit> = s.object<Ulimit>(
  {
    name: nameAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
    softLimit: s.int(),
    hardLimit: s.int(),
  },
  { additionalProperties: s.json() },
);
