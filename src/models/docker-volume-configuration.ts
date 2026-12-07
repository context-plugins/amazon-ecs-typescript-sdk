import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";

export type DockerVolumeConfiguration = {
  /**
   * The scope for the Docker volume that determines its lifecycle. Docker volumes that are scoped
   * to a task are automatically provisioned when the task starts and destroyed when the task stops.
   * Docker volumes that are scoped as shared persist after the task stops.
   */
  scope?: Scope;
  /**
   * If this value is true, the Docker volume is created if it doesn't already exist. This field is
   * only used if the scope is shared.
   */
  autoprovision?: boolean;
  /**
   * The Docker volume driver to use. The driver value must match the driver name provided by Docker
   * because it is used for task placement. If the driver was installed using the Docker plugin CLI,
   * use docker plugin ls to retrieve the driver name from your container instance. If the driver
   * was installed using another method, use Docker plugin discovery to retrieve the driver name.
   * This parameter maps to Driver in the docker container create command and the xxdriver option to
   * docker volume create.
   */
  driver?: string;
  /**
   * A map of Docker driver-specific options passed through. This parameter maps to DriverOpts in
   * the docker create-volume command and the xxopt option to docker volume create.
   */
  driverOpts?: Record<string, string>;
  /**
   * Custom metadata to add to your Docker volume. This parameter maps to Labels in the docker
   * container create command and the xxlabel option to docker volume create.
   */
  labels?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dockerVolumeConfigurationSchema: Schema<DockerVolumeConfiguration> =
  s.object<DockerVolumeConfiguration>(
    {
      scope: s.optional(s.lazy(() => scopeSchema)),
      autoprovision: s.optional(s.boolean()),
      driver: s.optional(s.string()),
      driverOpts: s.optional(s.record(s.string(), s.string())),
      labels: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
