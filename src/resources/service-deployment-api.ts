import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceServiceDeploymentApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi,
} from "../models/xamz-target-amazon-ec2-container-service-service-deployment-api.js";
import {
  xAmzTargetListServiceDeploymentsSchema,
  type XAmzTargetListServiceDeployments,
} from "../models/xamz-target-list-service-deployments.js";
import {
  xAmzTargetStopServiceDeploymentSchema,
  type XAmzTargetStopServiceDeployment,
} from "../models/xamz-target-stop-service-deployment.js";
import type { Servers } from "../servers.js";

export class ServiceDeploymentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Service Deployments
   *
   * @remarks
   * Describes one or more of your service deployments. A service deployment happens when you
   * release a software update for the service. For more information, see View service history using
   * Amazon ECS service deployments.
   *
   * @returns Success
   *
   * @throws {@link ServiceDeploymentApi.DescribeServiceDeploymentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeServiceDeployments(
    request: ServiceDeploymentApi.DescribeServiceDeploymentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceDeploymentApi.DescribeServiceDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeServiceDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceServiceDeploymentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceDeploymentApi.DescribeServiceDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Service Deployments
   *
   * @remarks
   * This operation lists all the service deployments that meet the specified filter criteria. A
   * service deployment happens when you release a software update for the service. You route
   * traffic from the running service revisions to the new service revison and control the number of
   * running tasks. This API returns the values that you use for the request parameters in
   * DescribeServiceRevisions.
   *
   * @returns Success
   *
   * @throws {@link ServiceDeploymentApi.ListServiceDeploymentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServiceDeployments(
    request: ServiceDeploymentApi.ListServiceDeploymentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceDeploymentApi.ListServiceDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListServiceDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListServiceDeploymentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceDeploymentApi.ListServiceDeploymentsError,
      },
      options,
    );
  }

  /**
   * Stop Service Deployment
   *
   * @remarks
   * Stops an ongoing service deployment. The following stop types are avaiable: ROLLBACK - This
   * option rolls back the service deployment to the previous service revision. You can use this
   * option even if you didn't configure the service deployment for the rollback option. For more
   * information, see Stopping Amazon ECS service deployments in the Amazon Elastic Container
   * Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link ServiceDeploymentApi.StopServiceDeploymentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopServiceDeployment(
    request: ServiceDeploymentApi.StopServiceDeploymentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceDeploymentApi.StopServiceDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopServiceDeployment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopServiceDeploymentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceDeploymentApi.StopServiceDeploymentError,
      },
      options,
    );
  }
}

export namespace ServiceDeploymentApi {
  export type DescribeServiceDeploymentsRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi;
  };

  export class DescribeServiceDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeServiceDeploymentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListServiceDeploymentsRequestParams = {
    xAmzTarget: XAmzTargetListServiceDeployments;
  };

  export class ListServiceDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServiceDeploymentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopServiceDeploymentRequestParams = {
    xAmzTarget: XAmzTargetStopServiceDeployment;
  };

  export class StopServiceDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopServiceDeploymentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
