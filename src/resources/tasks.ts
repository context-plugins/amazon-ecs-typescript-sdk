import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceTasksApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceTasksApi,
} from "../models/xamz-target-amazon-ec2-container-service-tasks-api.js";
import {
  xAmzTargetDescribeTasksSchema,
  type XAmzTargetDescribeTasks,
} from "../models/xamz-target-describe-tasks.js";
import {
  xAmzTargetExecuteCommandSchema,
  type XAmzTargetExecuteCommand,
} from "../models/xamz-target-execute-command.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import { xAmzTargetRunTaskSchema, type XAmzTargetRunTask } from "../models/xamz-target-run-task.js";
import { xAmzTargetStartTaskSchema, type XAmzTargetStartTask } from "../models/xamz-target-start-task.js";
import { xAmzTargetStopTaskSchema, type XAmzTargetStopTask } from "../models/xamz-target-stop-task.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Tasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Tasks
   *
   * @remarks
   * Describes a specified task or tasks. Currently, stopped tasks appear in the returned results
   * for at least one hour. If you have tasks with tags, and then delete the cluster, the tagged
   * tasks are returned in the response. If you create a new cluster with the same name as the
   * deleted cluster, the tagged tasks are not included in the response.
   *
   * @returns Success
   *
   * @throws {@link Tasks.DescribeTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTasks(
    request: Tasks.DescribeTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.DescribeTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTasksSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.DescribeTasksError,
      },
      options,
    );
  }

  /**
   * Execute Command
   *
   * @remarks
   * Runs a command remotely on a container within a task. If you use a condition key in your IAM
   * policy to refine the conditions for the policy statement, for example limit the actions to a
   * specific cluster, you receive an AccessDeniedException when there is a mismatch between the
   * condition key value and the corresponding parameter value. For information about required
   * permissions and considerations, see Using Amazon ECS Exec for debugging in the Amazon ECS
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Tasks.ExecuteCommand2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeCommand2(
    request: Tasks.ExecuteCommand2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.ExecuteCommand2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExecuteCommand"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetExecuteCommandSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.ExecuteCommand2Error,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the tags for an Amazon ECS resource.
   *
   * @returns Success
   *
   * @throws {@link Tasks.ListTagsForResource4Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource4(
    request: Tasks.ListTagsForResource4Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.ListTagsForResource4Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.ListTagsForResource4Error,
      },
      options,
    );
  }

  /**
   * List Tasks
   *
   * @remarks
   * Returns a list of tasks. You can filter the results by cluster, task definition family,
   * container instance, launch type, what IAM principal started the task, or by the desired status
   * of the task. Recently stopped tasks might appear in the returned results.
   *
   * @returns Success
   *
   * @throws {@link Tasks.ListTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTasks(
    request: Tasks.ListTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.ListTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceTasksApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.ListTasksError,
      },
      options,
    );
  }

  /**
   * Run Task
   *
   * @remarks
   * Starts a new task using the specified task definition. On March 21, 2024, a change was made to
   * resolve the task definition revision before authorization. When a task definition revision is
   * not specified, authorization will occur using the latest revision of a task definition. Amazon
   * Elastic Inference (EI) is no longer available to customers. You can allow Amazon ECS to place
   * tasks for you, or you can customize how Amazon ECS places tasks using placement constraints and
   * placement strategies. For more information, see Scheduling Tasks in the Amazon Elastic
   * Container Service Developer Guide. Alternatively, you can use StartTask to use your own
   * scheduler or place tasks manually on specific container instances. You can attach Amazon EBS
   * volumes to Amazon ECS tasks by configuring the volume when creating or updating a service. For
   * more information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer
   * Guide. The Amazon ECS API follows an eventual consistency model. This is because of the
   * distributed nature of the system supporting the API. This means that the result of an API
   * command you run that affects your Amazon ECS resources might not be immediately visible to all
   *
   * @returns Success
   *
   * @throws {@link Tasks.RunTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runTask(
    request: Tasks.RunTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.RunTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RunTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRunTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.RunTaskError,
      },
      options,
    );
  }

  /**
   * Start Task
   *
   * @remarks
   * Starts a new task from the specified task definition on the specified container instance or
   * instances. On March 21, 2024, a change was made to resolve the task definition revision before
   * authorization. When a task definition revision is not specified, authorization will occur using
   * the latest revision of a task definition. Amazon Elastic Inference (EI) is no longer available
   * to customers. Alternatively, you can useRunTask to place tasks for you. For more information,
   * see Scheduling Tasks in the Amazon Elastic Container Service Developer Guide. You can attach
   * Amazon EBS volumes to Amazon ECS tasks by configuring the volume when creating or updating a
   * service. For more information, see Amazon EBS volumes in the Amazon Elastic Container Service
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Tasks.StartTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startTask(
    request: Tasks.StartTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.StartTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.StartTaskError,
      },
      options,
    );
  }

  /**
   * Stop Task
   *
   * @remarks
   * Stops a running task. Any tags associated with the task will be deleted. When you call StopTask
   * on a task, the equivalent of docker stop is issued to the containers running in the task. This
   * results in a stop signal value and a default 30-second timeout, after which the SIGKILL value
   * is sent and the containers are forcibly stopped. This signal can be defined in your container
   * image with the STOPSIGNAL instruction and will default to SIGTERM. If the container handles the
   * SIGTERM value gracefully and exits within 30 seconds from receiving it, no SIGKILL value is
   * sent. For Windows containers, POSIX signals do not work and runtime stops the container by
   * sending a CTRL_SHUTDOWN_EVENT. For more information, see Unable to react to graceful shutdown
   * of (Windows) container #25982 on GitHub. The default 30-second timeout can be configured on the
   * Amazon ECS container agent with the ECS_CONTAINER_STOP_TIMEOUT variable. For more information,
   * see Amazon ECS Container Agent Configuration in the Amazon Elastic Container Service Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Tasks.StopTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopTask(
    request: Tasks.StopTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.StopTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.StopTaskError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates the specified tags to a resource with the specified resourceArn. If existing tags on
   * a resource aren't specified in the request parameters, they aren't changed. When a resource is
   * deleted, the tags that are associated with that resource are deleted as well.
   *
   * @returns Success
   *
   * @throws {@link Tasks.TagResource4Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource4(
    request: Tasks.TagResource4Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.TagResource4Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.TagResource4Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Tasks.UntagResource4Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource4(
    request: Tasks.UntagResource4Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tasks.UntagResource4Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tasks.UntagResource4Error,
      },
      options,
    );
  }
}

export namespace Tasks {
  export type DescribeTasksRequestParams = {
    xAmzTarget: XAmzTargetDescribeTasks;
  };

  export class DescribeTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTasksError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteCommand2Request = {
    xAmzTarget: XAmzTargetExecuteCommand;
  };

  export class ExecuteCommand2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteCommand2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource4Request = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResource4Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource4Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTasksRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTasksApi;
  };

  export class ListTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTasksError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RunTaskRequestParams = {
    xAmzTarget: XAmzTargetRunTask;
  };

  export class RunTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RunTaskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartTaskRequestParams = {
    xAmzTarget: XAmzTargetStartTask;
  };

  export class StartTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartTaskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopTaskRequestParams = {
    xAmzTarget: XAmzTargetStopTask;
  };

  export class StopTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopTaskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResource4Request = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResource4Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource4Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource4Request = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResource4Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource4Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
