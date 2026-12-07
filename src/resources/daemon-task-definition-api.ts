import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
} from "../models/xamz-target-amazon-ec2-container-service-daemon-task-definition-api.js";
import {
  xAmzTargetDescribeDaemonTaskDefinitionSchema,
  type XAmzTargetDescribeDaemonTaskDefinition,
} from "../models/xamz-target-describe-daemon-task-definition.js";
import {
  xAmzTargetListDaemonTaskDefinitionsSchema,
  type XAmzTargetListDaemonTaskDefinitions,
} from "../models/xamz-target-list-daemon-task-definitions.js";
import {
  xAmzTargetRegisterDaemonTaskDefinitionSchema,
  type XAmzTargetRegisterDaemonTaskDefinition,
} from "../models/xamz-target-register-daemon-task-definition.js";
import type { Servers } from "../servers.js";

export class DaemonTaskDefinitionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Daemon Task Definition
   *
   * @remarks
   * Deletes the specified daemon task definition. After a daemon task definition is deleted, no new
   * daemons can be created using this definition. Existing daemons that reference the deleted
   * daemon task definition continue to run. A daemon task definition must be in an ACTIVE state to
   * be deleted.
   *
   * @returns Success
   *
   * @throws {@link DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDaemonTaskDefinition(
    request: DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDaemonTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Daemon Task Definition
   *
   * @remarks
   * Describes a daemon task definition. You can specify a family and revision to find information
   * about a specific daemon task definition, or you can simply specify the family to find the
   * latest ACTIVE revision in that family.
   *
   * @returns Success
   *
   * @throws {@link DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDaemonTaskDefinition(
    request: DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDaemonTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDaemonTaskDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError,
      },
      options,
    );
  }

  /**
   * List Daemon Task Definitions
   *
   * @remarks
   * Returns a list of daemon task definitions that are registered to your account. You can filter
   * the results by family name, status, or both to find daemon task definitions that match your
   * criteria.
   *
   * @returns Success
   *
   * @throws {@link DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDaemonTaskDefinitions(
    request: DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDaemonTaskDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDaemonTaskDefinitionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError,
      },
      options,
    );
  }

  /**
   * Register Daemon Task Definition
   *
   * @remarks
   * Registers a new daemon task definition from the supplied family and containerDefinitions.
   * Optionally, you can add data volumes to your containers with the volumes parameter. For more
   * information, see Daemon task definitions in the Amazon Elastic Container Service Developer
   * Guide. A daemon task definition is a template that describes the containers that form a daemon.
   * Daemons deploy cross-cutting software agents such as security monitoring, telemetry, and
   * logging across your Amazon ECS infrastructure. Each time you call RegisterDaemonTaskDefinition,
   * a new revision of the daemon task definition is created. You can't modify a revision after you
   * register it.
   *
   * @returns Success
   *
   * @throws {@link DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerDaemonTaskDefinition(
    request: DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterDaemonTaskDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterDaemonTaskDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError,
      },
      options,
    );
  }
}

export namespace DaemonTaskDefinitionApi {
  export type DeleteDaemonTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi;
  };

  export class DeleteDaemonTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDaemonTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDaemonTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetDescribeDaemonTaskDefinition;
  };

  export class DescribeDaemonTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDaemonTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDaemonTaskDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetListDaemonTaskDefinitions;
  };

  export class ListDaemonTaskDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDaemonTaskDefinitionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterDaemonTaskDefinitionRequestParams = {
    xAmzTarget: XAmzTargetRegisterDaemonTaskDefinition;
  };

  export class RegisterDaemonTaskDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterDaemonTaskDefinitionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
