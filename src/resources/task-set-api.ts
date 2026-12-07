import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceTaskSetApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceTaskSetApi,
} from "../models/xamz-target-amazon-ec2-container-service-task-set-api.js";
import {
  xAmzTargetDeleteTaskSetSchema,
  type XAmzTargetDeleteTaskSet,
} from "../models/xamz-target-delete-task-set.js";
import {
  xAmzTargetDescribeTaskSetsSchema,
  type XAmzTargetDescribeTaskSets,
} from "../models/xamz-target-describe-task-sets.js";
import {
  xAmzTargetUpdateTaskSetSchema,
  type XAmzTargetUpdateTaskSet,
} from "../models/xamz-target-update-task-set.js";
import type { Servers } from "../servers.js";

export class TaskSetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Task Set
   *
   * @remarks
   * Create a task set in the specified cluster and service. This is used when a service uses the
   * EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in
   * the Amazon Elastic Container Service Developer Guide. On March 21, 2024, a change was made to
   * resolve the task definition revision before authorization. When a task definition revision is
   * not specified, authorization will occur using the latest revision of a task definition. For
   * information about the maximum number of task sets and other quotas, see Amazon ECS service
   * quotas in the Amazon Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TaskSetApi.CreateTaskSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTaskSet(
    request: TaskSetApi.CreateTaskSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskSetApi.CreateTaskSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTaskSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceTaskSetApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskSetApi.CreateTaskSetError,
      },
      options,
    );
  }

  /**
   * Delete Task Set
   *
   * @remarks
   * Deletes a specified task set within a service. This is used when a service uses the EXTERNAL
   * deployment controller type. For more information, see Amazon ECS deployment types in the Amazon
   * Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TaskSetApi.DeleteTaskSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTaskSet(
    request: TaskSetApi.DeleteTaskSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskSetApi.DeleteTaskSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTaskSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTaskSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskSetApi.DeleteTaskSetError,
      },
      options,
    );
  }

  /**
   * Describe Task Sets
   *
   * @remarks
   * Describes the task sets in the specified cluster and service. This is used when a service uses
   * the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types
   * in the Amazon Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TaskSetApi.DescribeTaskSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTaskSets(
    request: TaskSetApi.DescribeTaskSetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskSetApi.DescribeTaskSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTaskSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTaskSetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskSetApi.DescribeTaskSetsError,
      },
      options,
    );
  }

  /**
   * Update Task Set
   *
   * @remarks
   * Modifies a task set. This is used when a service uses the EXTERNAL deployment controller type.
   * For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TaskSetApi.UpdateTaskSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTaskSet(
    request: TaskSetApi.UpdateTaskSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskSetApi.UpdateTaskSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTaskSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTaskSetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskSetApi.UpdateTaskSetError,
      },
      options,
    );
  }
}

export namespace TaskSetApi {
  export type CreateTaskSetRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTaskSetApi;
  };

  export class CreateTaskSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTaskSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTaskSetRequestParams = {
    xAmzTarget: XAmzTargetDeleteTaskSet;
  };

  export class DeleteTaskSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTaskSetsRequestParams = {
    xAmzTarget: XAmzTargetDescribeTaskSets;
  };

  export class DescribeTaskSetsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTaskSetsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTaskSetRequestParams = {
    xAmzTarget: XAmzTargetUpdateTaskSet;
  };

  export class UpdateTaskSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
