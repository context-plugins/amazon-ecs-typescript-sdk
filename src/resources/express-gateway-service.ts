import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi,
} from "../models/xamz-target-amazon-ec2-container-service-express-gateway-service-api.js";
import {
  xAmzTargetDeleteExpressGatewayServiceSchema,
  type XAmzTargetDeleteExpressGatewayService,
} from "../models/xamz-target-delete-express-gateway-service.js";
import {
  xAmzTargetDescribeExpressGatewayServiceSchema,
  type XAmzTargetDescribeExpressGatewayService,
} from "../models/xamz-target-describe-express-gateway-service.js";
import {
  xAmzTargetUpdateExpressGatewayServiceSchema,
  type XAmzTargetUpdateExpressGatewayService,
} from "../models/xamz-target-update-express-gateway-service.js";
import type { Servers } from "../servers.js";

export class ExpressGatewayService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Express Gateway Service
   *
   * @remarks
   * Creates an Express service that simplifies deploying containerized web applications on Amazon
   * ECS with managed Amazon Web Services infrastructure. This operation provisions and configures
   * Application Load Balancers, target groups, security groups, and auto-scaling policies
   * automatically. Specify a primary container configuration with your application image and basic
   * settings. Amazon ECS creates the necessary Amazon Web Services resources for traffic
   * distribution, health monitoring, network access control, and capacity management. Provide an
   * execution role for task operations and an infrastructure role for managing Amazon Web Services
   * resources on your behalf.
   *
   * @returns Success
   *
   * @throws {@link ExpressGatewayService.CreateExpressGatewayServiceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createExpressGatewayService(
    request: ExpressGatewayService.CreateExpressGatewayServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExpressGatewayService.CreateExpressGatewayServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateExpressGatewayService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExpressGatewayService.CreateExpressGatewayServiceError,
      },
      options,
    );
  }

  /**
   * Delete Express Gateway Service
   *
   * @remarks
   * Deletes an Express service and removes all associated Amazon Web Services resources. This
   * operation stops service tasks, removes the Application Load Balancer, target groups, security
   * groups, auto-scaling policies, and other managed infrastructure components. The service enters
   * a DRAINING state where existing tasks complete current requests without starting new tasks.
   * After all tasks stop, the service and infrastructure are permanently removed. This operation
   * cannot be reversed. Back up important data and verify the service is no longer needed before
   * deletion.
   *
   * @returns Success
   *
   * @throws {@link ExpressGatewayService.DeleteExpressGatewayServiceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteExpressGatewayService(
    request: ExpressGatewayService.DeleteExpressGatewayServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExpressGatewayService.DeleteExpressGatewayServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteExpressGatewayService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteExpressGatewayServiceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExpressGatewayService.DeleteExpressGatewayServiceError,
      },
      options,
    );
  }

  /**
   * Describe Express Gateway Service
   *
   * @remarks
   * Retrieves detailed information about an Express service, including current status,
   * configuration, managed infrastructure, and service revisions. Returns comprehensive service
   * details, active service revisions, ingress paths with endpoints, and managed Amazon Web
   * Services resource status including load balancers and auto-scaling policies. Use the include
   * parameter to retrieve additional information such as resource tags.
   *
   * @returns Success
   *
   * @throws {@link ExpressGatewayService.DescribeExpressGatewayServiceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExpressGatewayService(
    request: ExpressGatewayService.DescribeExpressGatewayServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExpressGatewayService.DescribeExpressGatewayServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeExpressGatewayService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeExpressGatewayServiceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExpressGatewayService.DescribeExpressGatewayServiceError,
      },
      options,
    );
  }

  /**
   * Update Express Gateway Service
   *
   * @remarks
   * Updates an existing Express service configuration. Modifies container settings, resource
   * allocation, auto-scaling configuration, and other service parameters without recreating the
   * service. Amazon ECS creates a new service revision with updated configuration and performs a
   * rolling deployment to replace existing tasks. The service remains available during updates,
   * ensuring zero-downtime deployments. Some parameters like the infrastructure role cannot be
   * modified after service creation and require creating a new service.
   *
   * @returns Success
   *
   * @throws {@link ExpressGatewayService.UpdateExpressGatewayServiceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateExpressGatewayService(
    request: ExpressGatewayService.UpdateExpressGatewayServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExpressGatewayService.UpdateExpressGatewayServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateExpressGatewayService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateExpressGatewayServiceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExpressGatewayService.UpdateExpressGatewayServiceError,
      },
      options,
    );
  }
}

export namespace ExpressGatewayService {
  export type CreateExpressGatewayServiceRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi;
  };

  export class CreateExpressGatewayServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateExpressGatewayServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteExpressGatewayServiceRequestParams = {
    xAmzTarget: XAmzTargetDeleteExpressGatewayService;
  };

  export class DeleteExpressGatewayServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteExpressGatewayServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeExpressGatewayServiceRequestParams = {
    xAmzTarget: XAmzTargetDescribeExpressGatewayService;
  };

  export class DescribeExpressGatewayServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExpressGatewayServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateExpressGatewayServiceRequestParams = {
    xAmzTarget: XAmzTargetUpdateExpressGatewayService;
  };

  export class UpdateExpressGatewayServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateExpressGatewayServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
