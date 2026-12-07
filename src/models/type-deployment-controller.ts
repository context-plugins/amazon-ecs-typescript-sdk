import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deployment controller type to use. The deployment controller is the mechanism that determines
 * how tasks are deployed for your service. The valid options are: ECS When you create a service
 * which uses the ECS deployment controller, you can choose between the following deployment
 * strategies: ROLLING: When you create a service which uses the rolling update (ROLLING) deployment
 * strategy, the Amazon ECS service scheduler replaces the currently running tasks with new tasks.
 * The number of tasks that Amazon ECS adds or removes from the service during a rolling update is
 * controlled by the service de
 */
export const TypeDeploymentController = {
  Ecs: "ECS",
  CodeDeploy: "CODE_DEPLOY",
  External: "EXTERNAL",
} as const;
export type TypeDeploymentController =
  | (typeof TypeDeploymentController)[keyof typeof TypeDeploymentController]
  | (string & {});

export const typeDeploymentControllerSchema: EnumSchema<TypeDeploymentController> =
  s.enumOf<TypeDeploymentController>(TypeDeploymentController);
