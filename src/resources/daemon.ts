import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceDaemonApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceDaemonApi,
} from "../models/xamz-target-amazon-ec2-container-service-daemon-api.js";
import {
  xAmzTargetDeleteDaemonSchema,
  type XAmzTargetDeleteDaemon,
} from "../models/xamz-target-delete-daemon.js";
import {
  xAmzTargetDescribeDaemonSchema,
  type XAmzTargetDescribeDaemon,
} from "../models/xamz-target-describe-daemon.js";
import {
  xAmzTargetListDaemonsSchema,
  type XAmzTargetListDaemons,
} from "../models/xamz-target-list-daemons.js";
import {
  xAmzTargetUpdateDaemonSchema,
  type XAmzTargetUpdateDaemon,
} from "../models/xamz-target-update-daemon.js";
import type { Servers } from "../servers.js";

export class Daemon {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Daemon
   *
   * @remarks
   * Creates a new daemon in the specified cluster and capacity providers. A daemon deploys
   * cross-cutting software agents such as security monitoring, telemetry, and logging independently
   * across your Amazon ECS infrastructure. Amazon ECS deploys exactly one daemon task on each
   * container instance of the specified capacity providers. When a container instance registers
   * with the cluster, Amazon ECS automatically starts daemon tasks. Amazon ECS starts a daemon task
   * before scheduling other tasks. Daemons are essential for instance health - if a daemon task
   * stops, Amazon ECS automatically drains and replaces that container instance. ECS Managed
   * Daemons is only supported for Amazon ECS Managed Instances Capacity Providers.
   *
   * @returns Success
   *
   * @throws {@link Daemon.CreateDaemonError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDaemon(
    request: Daemon.CreateDaemonRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Daemon.CreateDaemonError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDaemon"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceDaemonApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Daemon.CreateDaemonError,
      },
      options,
    );
  }

  /**
   * Delete Daemon
   *
   * @remarks
   * Deletes the specified daemon. The daemon must be in an ACTIVE state to be deleted. Deleting a
   * daemon stops all running daemon tasks on the associated container instances. Amazon ECS drains
   * existing container instances and provisions new instances without the deleted daemon. Amazon
   * ECS automatically launches replacement tasks for your Amazon ECS services. ECS Managed Daemons
   * is only supported for Amazon ECS Managed Instances Capacity Providers.
   *
   * @returns Success
   *
   * @throws {@link Daemon.DeleteDaemonError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDaemon(
    request: Daemon.DeleteDaemonRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Daemon.DeleteDaemonError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDaemon"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDaemonSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Daemon.DeleteDaemonError,
      },
      options,
    );
  }

  /**
   * Describe Daemon
   *
   * @remarks
   * Describes the specified daemon.
   *
   * @returns Success
   *
   * @throws {@link Daemon.DescribeDaemonError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDaemon(
    request: Daemon.DescribeDaemonRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Daemon.DescribeDaemonError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDaemon"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDaemonSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Daemon.DescribeDaemonError,
      },
      options,
    );
  }

  /**
   * List Daemons
   *
   * @remarks
   * Returns a list of daemons. You can filter the results by cluster or capacity provider.
   *
   * @returns Success
   *
   * @throws {@link Daemon.ListDaemonsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDaemons(
    request: Daemon.ListDaemonsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Daemon.ListDaemonsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDaemons"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDaemonsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Daemon.ListDaemonsError,
      },
      options,
    );
  }

  /**
   * Update Daemon
   *
   * @remarks
   * Updates the specified daemon. When you update a daemon, a new deployment is triggered that
   * progressively rolls out the changes to the container instances associated with the daemon's
   * capacity providers. For more information, see Daemon deployments in the Amazon Elastic
   * Container Service Developer Guide. Amazon ECS drains existing container instances and
   * provisions new instances with the updated daemon. Amazon ECS automatically launches replacement
   * tasks for your services. Updating a daemon triggers a rolling deployment that drains and
   * replaces container instances. Plan updates during maintenance windows to minimize impact on
   * running services. ECS Managed Daemons is only supported for Amazon ECS Managed Instances
   * Capacity Providers.
   *
   * @returns Success
   *
   * @throws {@link Daemon.UpdateDaemonError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDaemon(
    request: Daemon.UpdateDaemonRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Daemon.UpdateDaemonError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDaemon"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDaemonSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Daemon.UpdateDaemonError,
      },
      options,
    );
  }
}

export namespace Daemon {
  export type CreateDaemonRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceDaemonApi;
  };

  export class CreateDaemonError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDaemonError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDaemonRequestParams = {
    xAmzTarget: XAmzTargetDeleteDaemon;
  };

  export class DeleteDaemonError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDaemonError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDaemonRequestParams = {
    xAmzTarget: XAmzTargetDescribeDaemon;
  };

  export class DescribeDaemonError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDaemonError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDaemonsRequestParams = {
    xAmzTarget: XAmzTargetListDaemons;
  };

  export class ListDaemonsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDaemonsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDaemonRequestParams = {
    xAmzTarget: XAmzTargetUpdateDaemon;
  };

  export class UpdateDaemonError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDaemonError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
