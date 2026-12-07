import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDeploymentControllerSchema,
  type TypeDeploymentController,
} from "./type-deployment-controller.js";

export type DeploymentController = {
  /**
   * The deployment controller type to use. The deployment controller is the mechanism that
   * determines how tasks are deployed for your service. The valid options are: ECS When you create
   * a service which uses the ECS deployment controller, you can choose between the following
   * deployment strategies: ROLLING: When you create a service which uses the rolling update
   * (ROLLING) deployment strategy, the Amazon ECS service scheduler replaces the currently running
   * tasks with new tasks. The number of tasks that Amazon ECS adds or removes from the service
   * during a rolling update is controlled by the service de
   */
  type: TypeDeploymentController;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentControllerSchema: Schema<DeploymentController> = s.object<DeploymentController>(
  {
    type: typeDeploymentControllerSchema,
  },
  { additionalProperties: s.json() },
);
