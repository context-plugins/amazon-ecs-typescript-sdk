import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expressGatewayRepositoryCredentialsSchema,
  type ExpressGatewayRepositoryCredentials,
} from "./express-gateway-repository-credentials.js";
import {
  expressGatewayServiceAwsLogsConfigurationSchema,
  type ExpressGatewayServiceAwsLogsConfiguration,
} from "./express-gateway-service-aws-logs-configuration.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";
import { secretSchema, type Secret } from "./secret.js";

export type ExpressGatewayContainer = {
  /**
   * The image used to start a container. This string is passed directly to the Docker daemon.
   * Images in the Docker Hub registry are available by default. Other repositories are specified
   * with either repository-url/image:tag or repository-url/image@digest. For Express services, the
   * image typically contains a web application that listens on the specified container port. The
   * image can be stored in Amazon ECR, Docker Hub, or any other container registry accessible to
   * your execution role.
   */
  image: string;
  /**
   * The port number on the container that receives traffic from the load balancer. Default is 80.
   */
  containerPort?: number;
  awsLogsConfiguration?: ExpressGatewayServiceAwsLogsConfiguration;
  repositoryCredentials?: ExpressGatewayRepositoryCredentials;
  /** The command that is passed to the container. */
  command?: string[];
  /** The environment variables to pass to the container. */
  environment?: KeyValuePair[];
  /** The secrets to pass to the container. */
  secrets?: Secret[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressGatewayContainerSchema: Schema<ExpressGatewayContainer> =
  s.object<ExpressGatewayContainer>(
    {
      image: s.string(),
      containerPort: s.optional(s.int()),
      awsLogsConfiguration: s.optional(s.lazy(() => expressGatewayServiceAwsLogsConfigurationSchema)),
      repositoryCredentials: s.optional(s.lazy(() => expressGatewayRepositoryCredentialsSchema)),
      command: s.optional(s.array(s.string())),
      environment: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
      secrets: s.optional(s.array(s.lazy(() => secretSchema))),
    },
    { additionalProperties: s.json() },
  );
