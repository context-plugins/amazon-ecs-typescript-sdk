import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceCapacityProvidersApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi,
} from "../models/xamz-target-amazon-ec2-container-service-capacity-providers-api.js";
import {
  xAmzTargetCreateCapacityProviderSchema,
  type XAmzTargetCreateCapacityProvider,
} from "../models/xamz-target-create-capacity-provider.js";
import {
  xAmzTargetDeleteCapacityProviderSchema,
  type XAmzTargetDeleteCapacityProvider,
} from "../models/xamz-target-delete-capacity-provider.js";
import {
  xAmzTargetUpdateCapacityProviderSchema,
  type XAmzTargetUpdateCapacityProvider,
} from "../models/xamz-target-update-capacity-provider.js";
import type { Servers } from "../servers.js";

export class CapacityProviders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Capacity Provider
   *
   * @remarks
   * Creates a capacity provider. Capacity providers are associated with a cluster and are used in
   * capacity provider strategies to facilitate cluster auto scaling. You can create capacity
   * providers for Amazon ECS Managed Instances and EC2 instances. Fargate has the predefined
   * FARGATE and FARGATE_SPOT capacity providers.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.CreateCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityProvider(
    request: CapacityProviders.CreateCapacityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityProviders.CreateCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCapacityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCapacityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityProviders.CreateCapacityProviderError,
      },
      options,
    );
  }

  /**
   * Delete Capacity Provider
   *
   * @remarks
   * Deletes the specified capacity provider. The FARGATE and FARGATE_SPOT capacity providers are
   * reserved and can't be deleted. You can disassociate them from a cluster using either
   * PutClusterCapacityProviders or by deleting the cluster. Prior to a capacity provider being
   * deleted, the capacity provider must be removed from the capacity provider strategy from all
   * services. The UpdateService API can be used to remove a capacity provider from a service's
   * capacity provider strategy. When updating a service, the forceNewDeployment option can be used
   * to ensure that any tasks using the Amazon EC2 instance capacity provided by the capacity
   * provider are transitioned to use the capacity from the remaining capacity providers. Only
   * capacity providers that aren't associated with a cluster can be deleted. To remove a capacity
   * provider from a cluster, you can either use PutClusterCapacityProviders or delete the cluster.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.DeleteCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCapacityProvider(
    request: CapacityProviders.DeleteCapacityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityProviders.DeleteCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCapacityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCapacityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityProviders.DeleteCapacityProviderError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Providers
   *
   * @remarks
   * Describes one or more of your capacity providers.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.DescribeCapacityProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityProviders(
    request: CapacityProviders.DescribeCapacityProvidersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityProviders.DescribeCapacityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCapacityProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceCapacityProvidersApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityProviders.DescribeCapacityProvidersError,
      },
      options,
    );
  }

  /**
   * Update Capacity Provider
   *
   * @remarks
   * Modifies the parameters for a capacity provider. These changes only apply to new Amazon ECS
   * Managed Instances, or EC2 instances, not existing ones.
   *
   * @returns Success
   *
   * @throws {@link CapacityProviders.UpdateCapacityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCapacityProvider(
    request: CapacityProviders.UpdateCapacityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CapacityProviders.UpdateCapacityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCapacityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCapacityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CapacityProviders.UpdateCapacityProviderError,
      },
      options,
    );
  }
}

export namespace CapacityProviders {
  export type CreateCapacityProviderRequestParams = {
    xAmzTarget: XAmzTargetCreateCapacityProvider;
  };

  export class CreateCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCapacityProviderError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCapacityProviderRequestParams = {
    xAmzTarget: XAmzTargetDeleteCapacityProvider;
  };

  export class DeleteCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCapacityProviderError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCapacityProvidersRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi;
  };

  export class DescribeCapacityProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCapacityProvidersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCapacityProviderRequestParams = {
    xAmzTarget: XAmzTargetUpdateCapacityProvider;
  };

  export class UpdateCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCapacityProviderError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
