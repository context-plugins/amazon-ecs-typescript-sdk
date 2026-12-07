import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi,
} from "../models/xamz-target-amazon-ec2-container-service-amazon-ecs-amazon-elastic-container-service-ecs-api-api.js";
import {
  xAmzTargetDeleteServiceSchema,
  type XAmzTargetDeleteService,
} from "../models/xamz-target-delete-service.js";
import {
  xAmzTargetDescribeServicesSchema,
  type XAmzTargetDescribeServices,
} from "../models/xamz-target-describe-services.js";
import {
  xAmzTargetListServicesSchema,
  type XAmzTargetListServices,
} from "../models/xamz-target-list-services.js";
import {
  xAmzTargetUpdateServiceSchema,
  type XAmzTargetUpdateService,
} from "../models/xamz-target-update-service.js";
import type { Servers } from "../servers.js";

export class AmazonEcsAmazonElasticContainerServiceEcsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Service
   *
   * @remarks
   * Runs and maintains your desired number of tasks from a specified task definition. If the number
   * of tasks running in a service drops below the desiredCount, Amazon ECS runs another copy of the
   * task in the specified cluster. To update an existing service, use UpdateService. On March 21,
   * 2024, a change was made to resolve the task definition revision before authorization. When a
   * task definition revision is not specified, authorization will occur using the latest revision
   * of a task definition. Amazon Elastic Inference (EI) is no longer available to customers. In
   * addition to maintaining the desired count of tasks in your service, you can optionally run your
   * service behind one or more load balancers. The load balancers distribute traffic across the
   * tasks that are associated with the service. For more information, see Service load balancing in
   * the Amazon Elastic Container Service Developer Guide. You can attach Amazon EBS volumes to
   * Amazon ECS tasks by configuring the volume when creating or updating a service.
   * volumeConfigurations is only supported for REPLICA service and not DAEMON service. For more
   * information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer Gu
   *
   * @returns Success
   *
   * @throws {@link AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createService(
    request: AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError,
      },
      options,
    );
  }

  /**
   * Delete Service
   *
   * @remarks
   * Deletes a specified service within a cluster. You can delete a service if you have no running
   * tasks in it and the desired task count is zero. If the service is actively maintaining tasks,
   * you can't delete it, and you must update the service to a desired task count of zero. For more
   * information, see UpdateService. When you delete a service, if there are still running tasks
   * that require cleanup, the service status moves from ACTIVE to DRAINING, and the service is no
   * longer visible in the console or in the ListServices API operation. After all tasks have
   * transitioned to either STOPPING or STOPPED status, the service status moves from DRAINING to
   * INACTIVE. Services in the DRAINING or INACTIVE status can still be viewed with the
   * DescribeServices API operation. However, in the future, INACTIVE services may be cleaned up and
   * purged from Amazon ECS record keeping, and DescribeServices calls on those services return a
   * ServiceNotFoundException error. If you attempt to create a new service with the same name as an
   * existing service in either ACTIVE or DRAINING status, you receive an error.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteService(
    request: AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError,
      },
      options,
    );
  }

  /**
   * Describe Services
   *
   * @remarks
   * Describes the specified services running in your cluster.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeServices(
    request: AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeServicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError,
      },
      options,
    );
  }

  /**
   * List Services
   *
   * @remarks
   * Returns a list of services. You can filter the results by cluster, launch type, and scheduling
   * strategy.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServices(
    request: AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListServicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError,
      },
      options,
    );
  }

  /**
   * Update Service
   *
   * @remarks
   * Modifies the parameters of a service. On March 21, 2024, a change was made to resolve the task
   * definition revision before authorization. When a task definition revision is not specified,
   * authorization will occur using the latest revision of a task definition. For services using the
   * rolling update (ECS) you can update the desired count, deployment configuration, network
   * configuration, load balancers, service registries, enable ECS managed tags option, propagate
   * tags option, task placement constraints and strategies, and task definition. When you update
   * any of these parameters, Amazon ECS starts new tasks with the new configuration. You can attach
   * Amazon EBS volumes to Amazon ECS tasks by configuring the volume when starting or running a
   * task, or when creating or updating a service. For more information, see Amazon EBS volumes in
   * the Amazon Elastic Container Service Developer Guide. You can update your volume configurations
   * and trigger a new deployment. volumeConfigurations is only supported for REPLICA service and
   * not DAEMON service. If you leave volumeConfigurations null, it doesn't trigger a new
   * deployment. For more information on volumes, see Amazon EBS volumes in the Amazon Elas
   *
   * @returns Success
   *
   * @throws {@link AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateService(
    request: AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError,
      },
      options,
    );
  }
}

export namespace AmazonEcsAmazonElasticContainerServiceEcsApi {
  export type CreateServiceRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi;
  };

  export class CreateServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteServiceRequestParams = {
    xAmzTarget: XAmzTargetDeleteService;
  };

  export class DeleteServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeServicesRequestParams = {
    xAmzTarget: XAmzTargetDescribeServices;
  };

  export class DescribeServicesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeServicesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListServicesRequestParams = {
    xAmzTarget: XAmzTargetListServices;
  };

  export class ListServicesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServicesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServiceRequestParams = {
    xAmzTarget: XAmzTargetUpdateService;
  };

  export class UpdateServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
