import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceGatewayApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceGatewayApi,
} from "../models/xamz-target-amazon-ec2-container-service-gateway-api.js";
import {
  xAmzTargetCreateGatewaySchema,
  type XAmzTargetCreateGateway,
} from "../models/xamz-target-create-gateway.js";
import {
  xAmzTargetDeleteGatewaySchema,
  type XAmzTargetDeleteGateway,
} from "../models/xamz-target-delete-gateway.js";
import {
  xAmzTargetDescribeGatewaySchema,
  type XAmzTargetDescribeGateway,
} from "../models/xamz-target-describe-gateway.js";
import {
  xAmzTargetDisassociateGatewayFromClusterSchema,
  type XAmzTargetDisassociateGatewayFromCluster,
} from "../models/xamz-target-disassociate-gateway-from-cluster.js";
import {
  xAmzTargetListGatewaysSchema,
  type XAmzTargetListGateways,
} from "../models/xamz-target-list-gateways.js";
import {
  xAmzTargetUpdateGatewaySchema,
  type XAmzTargetUpdateGateway,
} from "../models/xamz-target-update-gateway.js";
import type { Servers } from "../servers.js";

export class GatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Gateway With Cluster
   *
   * @remarks
   * Associates a gateway with an Amazon ECS cluster. After a cluster is associated with a gateway,
   * services in that cluster can use the gateway for ingress. No changes take effect until you
   * update a service in the cluster to use the gateway. A single cluster can be associated with up
   * to 5 gateways.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.AssociateGatewayWithClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateGatewayWithCluster(
    request: GatewayApi.AssociateGatewayWithClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.AssociateGatewayWithClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateGatewayWithCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceGatewayApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.AssociateGatewayWithClusterError,
      },
      options,
    );
  }

  /**
   * Create Gateway
   *
   * @remarks
   * Creates a gateway. A gateway defines and dynamically manages ingress paths for your Amazon ECS
   * services, handling traffic routing and infrastructure across multiple services while optimizing
   * infrastructure usage. CreateGateway is a synchronous operation and the gateway is returned with
   * a status of ACTIVE. The load balancers and other infrastructure that a gateway manages aren't
   * created until a service in an associated cluster begins using the gateway. To use this
   * operation, you must have the iam:PassRole permission for the infrastructure role that you
   * specify in infrastructureRoleArn.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.CreateGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGateway(
    request: GatewayApi.CreateGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.CreateGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGatewaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.CreateGatewayError,
      },
      options,
    );
  }

  /**
   * Delete Gateway
   *
   * @remarks
   * Deletes a gateway. Before you can delete a gateway, deletion protection must be disabled and
   * the gateway must not have any cluster associations that are in the ACTIVE or DISASSOCIATING
   * state. If associations exist, the operation fails; disassociate all clusters first.
   * DeleteGateway is a synchronous operation. After you delete a gateway, subsequent requests for
   * it return a GatewayNotFoundException.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.DeleteGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGateway(
    request: GatewayApi.DeleteGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.DeleteGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGatewaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.DeleteGatewayError,
      },
      options,
    );
  }

  /**
   * Describe Gateway
   *
   * @remarks
   * Describes a gateway, including its configuration, status, and the type-specific infrastructure
   * settings that it uses.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.DescribeGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGateway(
    request: GatewayApi.DescribeGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.DescribeGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGatewaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.DescribeGatewayError,
      },
      options,
    );
  }

  /**
   * Disassociate Gateway From Cluster
   *
   * @remarks
   * Removes the association between a gateway and an Amazon ECS cluster. The association remains in
   * the DISASSOCIATING state until you remove all of the gateway routes for the cluster by updating
   * the associated services. You can use ListGatewayRoutes with a cluster filter to determine which
   * routes are preventing disassociation. No infrastructure changes are made until the affected
   * services are updated.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.DisassociateGatewayFromClusterError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateGatewayFromCluster(
    request: GatewayApi.DisassociateGatewayFromClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.DisassociateGatewayFromClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateGatewayFromCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateGatewayFromClusterSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.DisassociateGatewayFromClusterError,
      },
      options,
    );
  }

  /**
   * List Gateways
   *
   * @remarks
   * Returns a list of gateways in your account. You can filter the results by gateway name and
   * status. The results are paginated. We recommend that you use pagination to ensure that the
   * operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.ListGatewaysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGateways(
    request: GatewayApi.ListGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.ListGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGatewaysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.ListGatewaysError,
      },
      options,
    );
  }

  /**
   * Update Gateway
   *
   * @remarks
   * Modifies the configuration of a gateway. You can change only the properties that can be applied
   * without interrupting traffic, and the configuration variant that you provide must match the
   * gateway's type. UpdateGateway is an asynchronous operation: the changes are applied to each
   * load balancer the gateway manages, and the gateway reports a status of UPDATE_IN_PROGRESS until
   * the update completes. If Amazon ECS can't update one or more resources, it makes a best effort
   * to update the rest and the gateway status changes to UPDATE_FAILED. Use DescribeGateway to
   * inspect the gateway's statusReason and failures list, which gives the ARN of each load balancer
   * that was not updated and the operation, error code, and message for each failure. If you
   * specify infrastructureRoleArn, you must have the iam:PassRole permission for that role.
   *
   * @returns Success
   *
   * @throws {@link GatewayApi.UpdateGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGateway(
    request: GatewayApi.UpdateGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GatewayApi.UpdateGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGatewaySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GatewayApi.UpdateGatewayError,
      },
      options,
    );
  }
}

export namespace GatewayApi {
  export type AssociateGatewayWithClusterRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceGatewayApi;
  };

  export class AssociateGatewayWithClusterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateGatewayWithClusterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGatewayRequestParams = {
    xAmzTarget: XAmzTargetCreateGateway;
  };

  export class CreateGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGatewayRequestParams = {
    xAmzTarget: XAmzTargetDeleteGateway;
  };

  export class DeleteGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGatewayRequestParams = {
    xAmzTarget: XAmzTargetDescribeGateway;
  };

  export class DescribeGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateGatewayFromClusterRequestParams = {
    xAmzTarget: XAmzTargetDisassociateGatewayFromCluster;
  };

  export class DisassociateGatewayFromClusterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateGatewayFromClusterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGatewaysRequestParams = {
    xAmzTarget: XAmzTargetListGateways;
  };

  export class ListGatewaysError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewaysError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGatewayRequestParams = {
    xAmzTarget: XAmzTargetUpdateGateway;
  };

  export class UpdateGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
