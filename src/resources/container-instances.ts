import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceContainerInstancesApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi,
} from "../models/xamz-target-amazon-ec2-container-service-container-instances-api.js";
import {
  xAmzTargetDescribeContainerInstancesSchema,
  type XAmzTargetDescribeContainerInstances,
} from "../models/xamz-target-describe-container-instances.js";
import {
  xAmzTargetListContainerInstancesSchema,
  type XAmzTargetListContainerInstances,
} from "../models/xamz-target-list-container-instances.js";
import {
  xAmzTargetRegisterContainerInstanceSchema,
  type XAmzTargetRegisterContainerInstance,
} from "../models/xamz-target-register-container-instance.js";
import type { Servers } from "../servers.js";

export class ContainerInstances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Container Instance
   *
   * @remarks
   * Deregisters an Amazon ECS container instance from the specified cluster. This instance is no
   * longer available to run tasks. If you intend to use the container instance for some other
   * purpose after deregistration, we recommend that you stop all of the tasks running on the
   * container instance before deregistration. That prevents any orphaned tasks from consuming
   * resources. Deregistering a container instance removes the instance from a cluster, but it
   * doesn't terminate the EC2 instance. If you are finished using the instance, be sure to
   * terminate it in the Amazon EC2 console to stop billing. If you terminate a running container
   * instance, Amazon ECS automatically deregisters the instance from your cluster (stopped
   * container instances or instances with disconnected agents aren't automatically deregistered
   * when terminated).
   *
   * @returns Success
   *
   * @throws {@link ContainerInstances.DeregisterContainerInstanceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterContainerInstance(
    request: ContainerInstances.DeregisterContainerInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerInstances.DeregisterContainerInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterContainerInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceContainerInstancesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerInstances.DeregisterContainerInstanceError,
      },
      options,
    );
  }

  /**
   * Describe Container Instances
   *
   * @remarks
   * Describes one or more container instances. Returns metadata about each container instance
   * requested.
   *
   * @returns Success
   *
   * @throws {@link ContainerInstances.DescribeContainerInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContainerInstances(
    request: ContainerInstances.DescribeContainerInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerInstances.DescribeContainerInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContainerInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeContainerInstancesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerInstances.DescribeContainerInstancesError,
      },
      options,
    );
  }

  /**
   * List Container Instances
   *
   * @remarks
   * Returns a list of container instances in a specified cluster. You can filter the results of a
   * ListContainerInstances operation with cluster query language statements inside the filter
   * parameter. For more information, see Cluster Query Language in the Amazon Elastic Container
   * Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link ContainerInstances.ListContainerInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContainerInstances(
    request: ContainerInstances.ListContainerInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerInstances.ListContainerInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContainerInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListContainerInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerInstances.ListContainerInstancesError,
      },
      options,
    );
  }

  /**
   * Register Container Instance
   *
   * @remarks
   * This action is only used by the Amazon ECS agent, and it is not intended for use outside of the
   * agent. Registers an EC2 instance into the specified cluster. This instance becomes available to
   * place containers on.
   *
   * @returns Success
   *
   * @throws {@link ContainerInstances.RegisterContainerInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerContainerInstance(
    request: ContainerInstances.RegisterContainerInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerInstances.RegisterContainerInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterContainerInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterContainerInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerInstances.RegisterContainerInstanceError,
      },
      options,
    );
  }
}

export namespace ContainerInstances {
  export type DeregisterContainerInstanceRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi;
  };

  export class DeregisterContainerInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterContainerInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeContainerInstancesRequestParams = {
    xAmzTarget: XAmzTargetDescribeContainerInstances;
  };

  export class DescribeContainerInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContainerInstancesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListContainerInstancesRequestParams = {
    xAmzTarget: XAmzTargetListContainerInstances;
  };

  export class ListContainerInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContainerInstancesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterContainerInstanceRequestParams = {
    xAmzTarget: XAmzTargetRegisterContainerInstance;
  };

  export class RegisterContainerInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterContainerInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
