import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceOperationsApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceOperationsApi,
} from "../models/xamz-target-amazon-ec2-container-service-operations-api.js";
import {
  xAmzTargetDescribeDaemonDeploymentsSchema,
  type XAmzTargetDescribeDaemonDeployments,
} from "../models/xamz-target-describe-daemon-deployments.js";
import {
  xAmzTargetDescribeDaemonRevisionsSchema,
  type XAmzTargetDescribeDaemonRevisions,
} from "../models/xamz-target-describe-daemon-revisions.js";
import {
  xAmzTargetDescribeGatewayResourcesSchema,
  type XAmzTargetDescribeGatewayResources,
} from "../models/xamz-target-describe-gateway-resources.js";
import {
  xAmzTargetDescribeGatewayRouteSchema,
  type XAmzTargetDescribeGatewayRoute,
} from "../models/xamz-target-describe-gateway-route.js";
import {
  xAmzTargetDescribeServiceRevisionsSchema,
  type XAmzTargetDescribeServiceRevisions,
} from "../models/xamz-target-describe-service-revisions.js";
import {
  xAmzTargetDiscoverPollEndpointSchema,
  type XAmzTargetDiscoverPollEndpoint,
} from "../models/xamz-target-discover-poll-endpoint.js";
import {
  xAmzTargetExecuteCommandSchema,
  type XAmzTargetExecuteCommand,
} from "../models/xamz-target-execute-command.js";
import {
  xAmzTargetGetTaskProtectionSchema,
  type XAmzTargetGetTaskProtection,
} from "../models/xamz-target-get-task-protection.js";
import {
  xAmzTargetListDaemonDeploymentsSchema,
  type XAmzTargetListDaemonDeployments,
} from "../models/xamz-target-list-daemon-deployments.js";
import {
  xAmzTargetListGatewayClusterAssociationsSchema,
  type XAmzTargetListGatewayClusterAssociations,
} from "../models/xamz-target-list-gateway-cluster-associations.js";
import {
  xAmzTargetListGatewayRoutesSchema,
  type XAmzTargetListGatewayRoutes,
} from "../models/xamz-target-list-gateway-routes.js";
import {
  xAmzTargetListServicesByNamespaceSchema,
  type XAmzTargetListServicesByNamespace,
} from "../models/xamz-target-list-services-by-namespace.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListTaskDefinitionFamiliesSchema,
  type XAmzTargetListTaskDefinitionFamilies,
} from "../models/xamz-target-list-task-definition-families.js";
import {
  xAmzTargetPutAccountSettingDefaultSchema,
  type XAmzTargetPutAccountSettingDefault,
} from "../models/xamz-target-put-account-setting-default.js";
import {
  xAmzTargetPutClusterCapacityProvidersSchema,
  type XAmzTargetPutClusterCapacityProviders,
} from "../models/xamz-target-put-cluster-capacity-providers.js";
import {
  xAmzTargetSubmitAttachmentStateChangesSchema,
  type XAmzTargetSubmitAttachmentStateChanges,
} from "../models/xamz-target-submit-attachment-state-changes.js";
import {
  xAmzTargetSubmitContainerStateChangeSchema,
  type XAmzTargetSubmitContainerStateChange,
} from "../models/xamz-target-submit-container-state-change.js";
import {
  xAmzTargetSubmitTaskStateChangeSchema,
  type XAmzTargetSubmitTaskStateChange,
} from "../models/xamz-target-submit-task-state-change.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateClusterSettingsSchema,
  type XAmzTargetUpdateClusterSettings,
} from "../models/xamz-target-update-cluster-settings.js";
import {
  xAmzTargetUpdateContainerAgentSchema,
  type XAmzTargetUpdateContainerAgent,
} from "../models/xamz-target-update-container-agent.js";
import {
  xAmzTargetUpdateContainerInstancesStateSchema,
  type XAmzTargetUpdateContainerInstancesState,
} from "../models/xamz-target-update-container-instances-state.js";
import {
  xAmzTargetUpdateServicePrimaryTaskSetSchema,
  type XAmzTargetUpdateServicePrimaryTaskSet,
} from "../models/xamz-target-update-service-primary-task-set.js";
import {
  xAmzTargetUpdateTaskProtectionSchema,
  type XAmzTargetUpdateTaskProtection,
} from "../models/xamz-target-update-task-protection.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Continue Service Deployment
   *
   * @remarks
   * Continues or rolls back an Amazon ECS service deployment that is paused at a lifecycle hook.
   * When a service deployment reaches a lifecycle stage that has a PAUSE hook configured, the
   * deployment pauses and waits for an explicit action. Use this API to either continue the
   * deployment to the next stage or roll back to the previous service revision. To find the hookId
   * of the paused hook, call DescribeServiceDeployments and inspect the lifecycleHookDetails field.
   * For more information, see Continuing Amazon ECS service deployments in the Amazon Elastic
   * Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ContinueServiceDeploymentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  continueServiceDeployment(
    request: Operations.ContinueServiceDeploymentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ContinueServiceDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ContinueServiceDeployment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ContinueServiceDeploymentError,
      },
      options,
    );
  }

  /**
   * Describe Daemon Deployments
   *
   * @remarks
   * Describes one or more of your daemon deployments. A daemon deployment orchestrates the
   * progressive rollout of daemon task updates across container instances managed by the daemon's
   * capacity providers. Each deployment includes circuit breaker and alarm-based rollback
   * capabilities.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDaemonDeploymentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDaemonDeployments(
    request: Operations.DescribeDaemonDeploymentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDaemonDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDaemonDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDaemonDeploymentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDaemonDeploymentsError,
      },
      options,
    );
  }

  /**
   * Describe Daemon Revisions
   *
   * @remarks
   * Describes one or more of your daemon revisions. A daemon revision is a snapshot of a daemon's
   * configuration at the time a deployment was initiated. It captures the daemon task definition,
   * container images, tag propagation, and execute command settings. Daemon revisions are
   * immutable.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDaemonRevisionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDaemonRevisions(
    request: Operations.DescribeDaemonRevisionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDaemonRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDaemonRevisions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDaemonRevisionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDaemonRevisionsError,
      },
      options,
    );
  }

  /**
   * Describe Gateway Resources
   *
   * @remarks
   * Returns the infrastructure that a gateway has created and manages, so that you can follow the
   * traffic path from top-level shared resources, such as load balancers, to the service-specific
   * resources represented as gateway routes. Responses include only the Amazon Resource Names
   * (ARNs) of gateway-managed infrastructure. For the current state of a resource, describe it with
   * the corresponding Amazon Web Services service (Elastic Load Balancing, Amazon EC2, or Amazon
   * Web Services Certificate Manager). The results are paginated.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeGatewayResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGatewayResources(
    request: Operations.DescribeGatewayResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeGatewayResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGatewayResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGatewayResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeGatewayResourcesError,
      },
      options,
    );
  }

  /**
   * Describe Gateway Route
   *
   * @remarks
   * Describes a gateway route, including its status, the service it routes traffic to, and the
   * service-specific infrastructure, such as target groups and listener rules, that the gateway
   * manages for it.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeGatewayRouteError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGatewayRoute(
    request: Operations.DescribeGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeGatewayRouteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGatewayRouteSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeGatewayRouteError,
      },
      options,
    );
  }

  /**
   * Describe Service Revisions
   *
   * @remarks
   * Describes one or more service revisions. A service revision is a version of the service that
   * includes the values for the Amazon ECS resources (for example, task definition) and the
   * environment resources (for example, load balancers, subnets, and security groups). For more
   * information, see Amazon ECS service revisions. You can't describe a service revision that was
   * created before October 25, 2024.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeServiceRevisionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeServiceRevisions(
    request: Operations.DescribeServiceRevisionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeServiceRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeServiceRevisions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeServiceRevisionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeServiceRevisionsError,
      },
      options,
    );
  }

  /**
   * Discover Poll Endpoint
   *
   * @remarks
   * This action is only used by the Amazon ECS agent, and it is not intended for use outside of the
   * agent. Returns an endpoint for the Amazon ECS agent to poll for updates.
   *
   * @returns Success
   *
   * @throws {@link Operations.DiscoverPollEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discoverPollEndpoint(
    request: Operations.DiscoverPollEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DiscoverPollEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DiscoverPollEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDiscoverPollEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DiscoverPollEndpointError,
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
   * @throws {@link Operations.ExecuteCommandError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeCommand(
    request: Operations.ExecuteCommandRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExecuteCommandError> {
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
        errorFactory: Operations.ExecuteCommandError,
      },
      options,
    );
  }

  /**
   * Get Task Protection
   *
   * @remarks
   * Retrieves the protection status of tasks in an Amazon ECS service.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTaskProtectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTaskProtection(
    request: Operations.GetTaskProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTaskProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTaskProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTaskProtectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTaskProtectionError,
      },
      options,
    );
  }

  /**
   * List Daemon Deployments
   *
   * @remarks
   * Returns a list of daemon deployments for a specified daemon. You can filter the results by
   * status or creation time.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDaemonDeploymentsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDaemonDeployments(
    request: Operations.ListDaemonDeploymentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListDaemonDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDaemonDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDaemonDeploymentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListDaemonDeploymentsError,
      },
      options,
    );
  }

  /**
   * List Gateway Cluster Associations
   *
   * @remarks
   * Returns a list of the associations between gateways and clusters. You can filter the results by
   * gateway, cluster, and status. The results are paginated. We recommend that you use pagination
   * to ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGatewayClusterAssociationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGatewayClusterAssociations(
    request: Operations.ListGatewayClusterAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListGatewayClusterAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGatewayClusterAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListGatewayClusterAssociationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListGatewayClusterAssociationsError,
      },
      options,
    );
  }

  /**
   * List Gateway Routes
   *
   * @remarks
   * Returns a list of gateway routes. A gateway route represents the association between a service
   * and a gateway and the service-specific infrastructure the gateway manages for it. You can
   * filter the results by gateway, cluster, service, container port name, and status. The results
   * are paginated. We recommend that you use pagination to ensure that the operation returns
   * quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListGatewayRoutesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGatewayRoutes(
    request: Operations.ListGatewayRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListGatewayRoutesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGatewayRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGatewayRoutesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListGatewayRoutesError,
      },
      options,
    );
  }

  /**
   * List Services By Namespace
   *
   * @remarks
   * This operation lists all of the services that are associated with a Cloud Map namespace. This
   * list might include services in different clusters. In contrast, ListServices can only list
   * services in one cluster at a time. If you need to filter the list of services in a single
   * cluster by various parameters, use ListServices. For more information, see Service Connect in
   * the Amazon Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServicesByNamespaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServicesByNamespace(
    request: Operations.ListServicesByNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListServicesByNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListServicesByNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListServicesByNamespaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListServicesByNamespaceError,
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
   * @throws {@link Operations.ListTagsForResource2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource2(
    request: Operations.ListTagsForResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResource2Error> {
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
        errorFactory: Operations.ListTagsForResource2Error,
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
   * @throws {@link Operations.ListTaskDefinitionFamiliesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTaskDefinitionFamilies(
    request: Operations.ListTaskDefinitionFamiliesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTaskDefinitionFamiliesError> {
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
        errorFactory: Operations.ListTaskDefinitionFamiliesError,
      },
      options,
    );
  }

  /**
   * Put Account Setting Default
   *
   * @remarks
   * Modifies an account setting for all users on an account for whom no individual account setting
   * has been specified. Account settings are set on a per-Region basis.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAccountSettingDefaultError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountSettingDefault(
    request: Operations.PutAccountSettingDefaultRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutAccountSettingDefaultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAccountSettingDefault"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutAccountSettingDefaultSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutAccountSettingDefaultError,
      },
      options,
    );
  }

  /**
   * Put Cluster Capacity Providers
   *
   * @remarks
   * Modifies the available capacity providers and the default capacity provider strategy for a
   * cluster. You must specify both the available capacity providers and a default capacity provider
   * strategy for the cluster. If the specified cluster has existing capacity providers associated
   * with it, you must specify all existing capacity providers in addition to any new ones you want
   * to add. Any existing capacity providers that are associated with a cluster that are omitted
   * from a PutClusterCapacityProviders API call will be disassociated with the cluster. You can
   * only disassociate an existing capacity provider from a cluster if it's not being used by any
   * existing tasks. When creating a service or running a task on a cluster, if no capacity provider
   * or launch type is specified, then the cluster's default capacity provider strategy is used. We
   * recommend that you define a default capacity provider strategy for your cluster. However, you
   * must specify an empty array ([]) to bypass defining a default strategy. Amazon ECS Managed
   * Instances doesn't support this, because when you create a capacity provider with Amazon ECS
   * Managed Instances, it becomes available only within the specified cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutClusterCapacityProvidersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putClusterCapacityProviders(
    request: Operations.PutClusterCapacityProvidersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutClusterCapacityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutClusterCapacityProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutClusterCapacityProvidersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutClusterCapacityProvidersError,
      },
      options,
    );
  }

  /**
   * Submit Attachment State Changes
   *
   * @remarks
   * This action is only used by the Amazon ECS agent, and it is not intended for use outside of the
   * agent. Sent to acknowledge that an attachment changed states.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitAttachmentStateChangesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitAttachmentStateChanges(
    request: Operations.SubmitAttachmentStateChangesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SubmitAttachmentStateChangesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SubmitAttachmentStateChanges"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSubmitAttachmentStateChangesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SubmitAttachmentStateChangesError,
      },
      options,
    );
  }

  /**
   * Submit Container State Change
   *
   * @remarks
   * This action is only used by the Amazon ECS agent, and it is not intended for use outside of the
   * agent. Sent to acknowledge that a container changed states.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitContainerStateChangeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitContainerStateChange(
    request: Operations.SubmitContainerStateChangeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SubmitContainerStateChangeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SubmitContainerStateChange"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSubmitContainerStateChangeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SubmitContainerStateChangeError,
      },
      options,
    );
  }

  /**
   * Submit Task State Change
   *
   * @remarks
   * This action is only used by the Amazon ECS agent, and it is not intended for use outside of the
   * agent. Sent to acknowledge that a task changed states.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitTaskStateChangeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitTaskStateChange(
    request: Operations.SubmitTaskStateChangeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SubmitTaskStateChangeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SubmitTaskStateChange"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSubmitTaskStateChangeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SubmitTaskStateChangeError,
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
   * @throws {@link Operations.TagResource2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource2(
    request: Operations.TagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResource2Error> {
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
        errorFactory: Operations.TagResource2Error,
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
   * @throws {@link Operations.UntagResource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource2(
    request: Operations.UntagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResource2Error> {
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
        errorFactory: Operations.UntagResource2Error,
      },
      options,
    );
  }

  /**
   * Update Cluster Settings
   *
   * @remarks
   * Modifies the settings to use for a cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateClusterSettingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateClusterSettings(
    request: Operations.UpdateClusterSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateClusterSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateClusterSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateClusterSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateClusterSettingsError,
      },
      options,
    );
  }

  /**
   * Update Container Agent
   *
   * @remarks
   * Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon
   * ECS container agent doesn't interrupt running tasks or services on the container instance. The
   * process for updating the agent differs depending on whether your container instance was
   * launched with the Amazon ECS-optimized AMI or another operating system. The
   * UpdateContainerAgent API isn't supported for container instances using the Amazon ECS-optimized
   * Amazon Linux 2 (arm64) AMI. To update the container agent, you can update the ecs-init package.
   * This updates the agent. For more information, see Updating the Amazon ECS container agent in
   * the Amazon Elastic Container Service Developer Guide. Agent updates with the
   * UpdateContainerAgent API operation do not apply to Windows container instances. We recommend
   * that you launch new container instances to update the agent version in your Windows clusters.
   * The UpdateContainerAgent API requires an Amazon ECS-optimized AMI or Amazon Linux AMI with the
   * ecs-init service installed and running. For help updating the Amazon ECS container agent on
   * other operating systems, see Manually updating the Amazon ECS container agent in the Amazon
   * Elastic Container S
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateContainerAgentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContainerAgent(
    request: Operations.UpdateContainerAgentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateContainerAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerAgent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateContainerAgentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateContainerAgentError,
      },
      options,
    );
  }

  /**
   * Update Container Instances State
   *
   * @remarks
   * Modifies the status of an Amazon ECS container instance. Once a container instance has reached
   * an ACTIVE state, you can change the status of a container instance to DRAINING to manually
   * remove an instance from a cluster, for example to perform system updates, update the Docker
   * daemon, or scale down the cluster size. A container instance can't be changed to DRAINING until
   * it has reached an ACTIVE status. If the instance is in any other status, an error will be
   * received. When you set a container instance to DRAINING, Amazon ECS prevents new tasks from
   * being scheduled for placement on the container instance and replacement service tasks are
   * started on other container instances in the cluster if the resources are available. Service
   * tasks on the container instance that are in the PENDING state are stopped immediately. Service
   * tasks on the container instance that are in the RUNNING state are stopped and replaced
   * according to the service's deployment configuration parameters, minimumHealthyPercent and
   * maximumPercent. You can change the deployment configuration of your service using
   * UpdateService. If minimumHealthyPercent is below 100%, the scheduler can ignore desiredCount
   * temporarily dur
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateContainerInstancesStateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContainerInstancesState(
    request: Operations.UpdateContainerInstancesStateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateContainerInstancesStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerInstancesState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateContainerInstancesStateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateContainerInstancesStateError,
      },
      options,
    );
  }

  /**
   * Update Service Primary Task Set
   *
   * @remarks
   * Modifies which task set in a service is the primary task set. Any parameters that are updated
   * on the primary task set in a service will transition to the service. This is used when a
   * service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS
   * Deployment Types in the Amazon Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateServicePrimaryTaskSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateServicePrimaryTaskSet(
    request: Operations.UpdateServicePrimaryTaskSetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateServicePrimaryTaskSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateServicePrimaryTaskSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateServicePrimaryTaskSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateServicePrimaryTaskSetError,
      },
      options,
    );
  }

  /**
   * Update Task Protection
   *
   * @remarks
   * Updates the protection status of a task. You can set protectionEnabled to true to protect your
   * task from termination during scale-in events from Service Autoscaling or deployments.
   * Task-protection, by default, expires after 2 hours at which point Amazon ECS clears the
   * protectionEnabled property making the task eligible for termination by a subsequent scale-in
   * event. You can specify a custom expiration period for task protection from 1 minute to up to
   * 2,880 minutes (48 hours). To specify the custom expiration period, set the expiresInMinutes
   * property. The expiresInMinutes property is always reset when you invoke this operation for a
   * task that already has protectionEnabled set to true. You can keep extending the protection
   * expiration period of a task by invoking this operation repeatedly. To learn more about Amazon
   * ECS task protection, see Task scale-in protection in the Amazon Elastic Container Service
   * Developer Guide . This operation is only supported for tasks belonging to an Amazon ECS
   * service. Invoking this operation for a standalone task will result in an TASK_NOT_VALID
   * failure. For more information, see API failure reasons. If you prefer to set task protection
   * from within the
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateTaskProtectionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTaskProtection(
    request: Operations.UpdateTaskProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateTaskProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTaskProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTaskProtectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateTaskProtectionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ContinueServiceDeploymentRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceOperationsApi;
  };

  export class ContinueServiceDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContinueServiceDeploymentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDaemonDeploymentsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDaemonDeployments;
  };

  export class DescribeDaemonDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDaemonDeploymentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDaemonRevisionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDaemonRevisions;
  };

  export class DescribeDaemonRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDaemonRevisionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGatewayResourcesRequestParams = {
    xAmzTarget: XAmzTargetDescribeGatewayResources;
  };

  export class DescribeGatewayResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayResourcesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGatewayRouteRequestParams = {
    xAmzTarget: XAmzTargetDescribeGatewayRoute;
  };

  export class DescribeGatewayRouteError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayRouteError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeServiceRevisionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeServiceRevisions;
  };

  export class DescribeServiceRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeServiceRevisionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DiscoverPollEndpointRequestParams = {
    xAmzTarget: XAmzTargetDiscoverPollEndpoint;
  };

  export class DiscoverPollEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DiscoverPollEndpointError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteCommandRequestParams = {
    xAmzTarget: XAmzTargetExecuteCommand;
  };

  export class ExecuteCommandError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteCommandError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetTaskProtectionRequestParams = {
    xAmzTarget: XAmzTargetGetTaskProtection;
  };

  export class GetTaskProtectionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaskProtectionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDaemonDeploymentsRequestParams = {
    xAmzTarget: XAmzTargetListDaemonDeployments;
  };

  export class ListDaemonDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDaemonDeploymentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGatewayClusterAssociationsRequestParams = {
    xAmzTarget: XAmzTargetListGatewayClusterAssociations;
  };

  export class ListGatewayClusterAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayClusterAssociationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGatewayRoutesRequestParams = {
    xAmzTarget: XAmzTargetListGatewayRoutes;
  };

  export class ListGatewayRoutesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayRoutesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListServicesByNamespaceRequestParams = {
    xAmzTarget: XAmzTargetListServicesByNamespace;
  };

  export class ListServicesByNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServicesByNamespaceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource2Request = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTaskDefinitionFamiliesRequestParams = {
    xAmzTarget: XAmzTargetListTaskDefinitionFamilies;
  };

  export class ListTaskDefinitionFamiliesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaskDefinitionFamiliesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountSettingDefaultRequestParams = {
    xAmzTarget: XAmzTargetPutAccountSettingDefault;
  };

  export class PutAccountSettingDefaultError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountSettingDefaultError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutClusterCapacityProvidersRequestParams = {
    xAmzTarget: XAmzTargetPutClusterCapacityProviders;
  };

  export class PutClusterCapacityProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutClusterCapacityProvidersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SubmitAttachmentStateChangesRequestParams = {
    xAmzTarget: XAmzTargetSubmitAttachmentStateChanges;
  };

  export class SubmitAttachmentStateChangesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitAttachmentStateChangesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SubmitContainerStateChangeRequestParams = {
    xAmzTarget: XAmzTargetSubmitContainerStateChange;
  };

  export class SubmitContainerStateChangeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitContainerStateChangeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SubmitTaskStateChangeRequestParams = {
    xAmzTarget: XAmzTargetSubmitTaskStateChange;
  };

  export class SubmitTaskStateChangeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitTaskStateChangeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResource2Request = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource2Request = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateClusterSettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateClusterSettings;
  };

  export class UpdateClusterSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClusterSettingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerAgentRequestParams = {
    xAmzTarget: XAmzTargetUpdateContainerAgent;
  };

  export class UpdateContainerAgentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerAgentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerInstancesStateRequestParams = {
    xAmzTarget: XAmzTargetUpdateContainerInstancesState;
  };

  export class UpdateContainerInstancesStateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerInstancesStateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServicePrimaryTaskSetRequestParams = {
    xAmzTarget: XAmzTargetUpdateServicePrimaryTaskSet;
  };

  export class UpdateServicePrimaryTaskSetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServicePrimaryTaskSetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTaskProtectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateTaskProtection;
  };

  export class UpdateTaskProtectionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskProtectionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
