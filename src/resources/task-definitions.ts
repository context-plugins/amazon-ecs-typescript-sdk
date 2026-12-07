import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi,
} from "../models/xamz-target-amazon-ec2-container-service-task-definitions-api.js";
import {
  xAmzTargetDeleteTaskDefinitionsSchema,
  type XAmzTargetDeleteTaskDefinitions,
} from "../models/xamz-target-delete-task-definitions.js";
import {
  xAmzTargetDescribeTaskDefinitionSchema,
  type XAmzTargetDescribeTaskDefinition,
} from "../models/xamz-target-describe-task-definition.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListTaskDefinitionFamiliesSchema,
  type XAmzTargetListTaskDefinitionFamilies,
} from "../models/xamz-target-list-task-definition-families.js";
import {
  xAmzTargetListTaskDefinitionsSchema,
  type XAmzTargetListTaskDefinitions,
} from "../models/xamz-target-list-task-definitions.js";
import {
  xAmzTargetRegisterTaskDefinitionSchema,
  type XAmzTargetRegisterTaskDefinition,
} from "../models/xamz-target-register-task-definition.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class TaskDefinitions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Task Definitions
   *
   * @remarks
   * Deletes one or more task definitions. You must deregister a task definition revision before you
   * delete it. For more information, see DeregisterTaskDefinition. When you delete a task
   * definition revision, it is immediately transitions from the INACTIVE to DELETE_IN_PROGRESS.
   * Existing tasks and services that reference a DELETE_IN_PROGRESS task definition revision
   * continue to run without disruption. Existing services that reference a DELETE_IN_PROGRESS task
   * definition revision can still scale up or down by modifying the service's desired count. You
   * can't use a DELETE_IN_PROGRESS task definition revision to run new tasks or create new
   * services. You also can't update an existing service to reference a DELETE_IN_PROGRESS task
   * definition revision. A task definition revision will stay in DELETE_IN_PROGRESS status until
   * all the associated tasks and services have been terminated. When you delete all INACTIVE task
   * definition revisions, the task definition name is not displayed in the console and not returned
   * in the API. If a task definition revisions are in the DELETE_IN_PROGRESS state, the task
   * definition name is displayed in the console and returned in the API. The task definition name
   * is re
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.DeleteTaskDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTaskDefinitions(
    request: TaskDefinitions.DeleteTaskDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.DeleteTaskDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTaskDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTaskDefinitionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.DeleteTaskDefinitionsError,
      },
      options,
    );
  }

  /**
   * Deregister Task Definition
   *
   * @remarks
   * Deregisters the specified task definition by family and revision. Upon deregistration, the task
   * definition is marked as INACTIVE. Existing tasks and services that reference an INACTIVE task
   * definition continue to run without disruption. Existing services that reference an INACTIVE
   * task definition can still scale up or down by modifying the service's desired count. If you
   * want to delete a task definition revision, you must first deregister the task definition
   * revision. You can't use an INACTIVE task definition to run new tasks or create new services,
   * and you can't update an existing service to reference an INACTIVE task definition. However,
   * there may be up to a 10-minute window following deregistration where these restrictions have
   * not yet taken effect. At this time, INACTIVE task definitions remain discoverable in your
   * account indefinitely. However, this behavior is subject to change in the future. We don't
   * recommend that you rely on INACTIVE task definitions persisting beyond the lifecycle of any
   * associated tasks and services. You must deregister a task definition revision before you delete
   * it. For more information, see DeleteTaskDefinitions.
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.DeregisterTaskDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterTaskDefinition(
    request: TaskDefinitions.DeregisterTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.DeregisterTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.DeregisterTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Task Definition
   *
   * @remarks
   * Describes a task definition. You can specify a family and revision to find information about a
   * specific task definition, or you can simply specify the family to find the latest ACTIVE
   * revision in that family. You can only describe INACTIVE task definitions while an active task
   * or service references them.
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.DescribeTaskDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTaskDefinition(
    request: TaskDefinitions.DescribeTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.DescribeTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTaskDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.DescribeTaskDefinitionError,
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
   * @throws {@link TaskDefinitions.ListTagsForResource3Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource3(
    request: TaskDefinitions.ListTagsForResource3Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.ListTagsForResource3Error> {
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
        errorFactory: TaskDefinitions.ListTagsForResource3Error,
      },
      options,
    );
  }

  /**
   * List Task Definition Families
   *
   * @remarks
   * Returns a list of task definition families that are registered to your account. This list
   * includes task definition families that no longer have any ACTIVE task definition revisions. You
   * can filter out task definition families that don't contain any ACTIVE task definition revisions
   * by setting the status parameter to ACTIVE. You can also filter the results with the
   * familyPrefix parameter.
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.ListTaskDefinitionFamilies2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTaskDefinitionFamilies2(
    request: TaskDefinitions.ListTaskDefinitionFamilies2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.ListTaskDefinitionFamilies2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTaskDefinitionFamilies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTaskDefinitionFamiliesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.ListTaskDefinitionFamilies2Error,
      },
      options,
    );
  }

  /**
   * List Task Definitions
   *
   * @remarks
   * Returns a list of task definitions that are registered to your account. You can filter the
   * results by family name with the familyPrefix parameter or by status with the status parameter.
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.ListTaskDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTaskDefinitions(
    request: TaskDefinitions.ListTaskDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.ListTaskDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTaskDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTaskDefinitionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.ListTaskDefinitionsError,
      },
      options,
    );
  }

  /**
   * Register Task Definition
   *
   * @remarks
   * Registers a new task definition from the supplied family and containerDefinitions. Optionally,
   * you can add data volumes to your containers with the volumes parameter. For more information
   * about task definition parameters and defaults, see Amazon ECS Task Definitions in the Amazon
   * Elastic Container Service Developer Guide. You can specify a role for your task with the
   * taskRoleArn parameter. When you specify a role for a task, its containers can then use the
   * latest versions of the CLI or SDKs to make API requests to the Amazon Web Services services
   * that are specified in the policy that's associated with the role. For more information, see IAM
   * Roles for Tasks in the Amazon Elastic Container Service Developer Guide. You can specify a
   * Docker networking mode for the containers in your task definition with the networkMode
   * parameter. If you specify the awsvpc network mode, the task is allocated an elastic network
   * interface, and you must specify a NetworkConfiguration when you create a service or run a task
   * with the task definition. For more information, see Task Networking in the Amazon Elastic
   * Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link TaskDefinitions.RegisterTaskDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerTaskDefinition(
    request: TaskDefinitions.RegisterTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.RegisterTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterTaskDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TaskDefinitions.RegisterTaskDefinitionError,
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
   * @throws {@link TaskDefinitions.TagResource3Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource3(
    request: TaskDefinitions.TagResource3Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.TagResource3Error> {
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
        errorFactory: TaskDefinitions.TagResource3Error,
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
   * @throws {@link TaskDefinitions.UntagResource3Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource3(
    request: TaskDefinitions.UntagResource3Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, TaskDefinitions.UntagResource3Error> {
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
        errorFactory: TaskDefinitions.UntagResource3Error,
      },
      options,
    );
  }
}

export namespace TaskDefinitions {
  export type DeleteTaskDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetDeleteTaskDefinitions;
  };

  export class DeleteTaskDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskDefinitionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi;
  };

  export class DeregisterTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetDescribeTaskDefinition;
  };

  export class DescribeTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource3Request = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResource3Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource3Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTaskDefinitionFamilies2Request = {
    xAmzTarget: XAmzTargetListTaskDefinitionFamilies;
  };

  export class ListTaskDefinitionFamilies2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaskDefinitionFamilies2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTaskDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetListTaskDefinitions;
  };

  export class ListTaskDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaskDefinitionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetRegisterTaskDefinition;
  };

  export class RegisterTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResource3Request = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResource3Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource3Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource3Request = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResource3Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource3Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
