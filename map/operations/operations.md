<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 27 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### continueServiceDeployment

- **Signature**: `continueServiceDeployment(request: Operations.ContinueServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ContinueServiceDeploymentError>`
- **Wire**: `POST /#ContinueServiceDeployment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ContinueServiceDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ContinueServiceDeploymentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceOperationsApi` | `xAmzTargetAmazonEc2ContainerServiceOperationsApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-operations-api.ts` |

### describeDaemonDeployments

- **Signature**: `describeDaemonDeployments(request: Operations.DescribeDaemonDeploymentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDaemonDeploymentsError>`
- **Wire**: `POST /#DescribeDaemonDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DescribeDaemonDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDaemonDeploymentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDaemonDeployments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDaemonDeployments` | `xAmzTargetDescribeDaemonDeploymentsSchema` | `src/models/xamz-target-describe-daemon-deployments.ts` |

### describeDaemonRevisions

- **Signature**: `describeDaemonRevisions(request: Operations.DescribeDaemonRevisionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDaemonRevisionsError>`
- **Wire**: `POST /#DescribeDaemonRevisions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DescribeDaemonRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDaemonRevisionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDaemonRevisions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDaemonRevisions` | `xAmzTargetDescribeDaemonRevisionsSchema` | `src/models/xamz-target-describe-daemon-revisions.ts` |

### describeGatewayResources

- **Signature**: `describeGatewayResources(request: Operations.DescribeGatewayResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeGatewayResourcesError>`
- **Wire**: `POST /#DescribeGatewayResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DescribeGatewayResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeGatewayResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGatewayResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGatewayResources` | `xAmzTargetDescribeGatewayResourcesSchema` | `src/models/xamz-target-describe-gateway-resources.ts` |

### describeGatewayRoute

- **Signature**: `describeGatewayRoute(request: Operations.DescribeGatewayRouteRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeGatewayRouteError>`
- **Wire**: `POST /#DescribeGatewayRoute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DescribeGatewayRouteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeGatewayRouteRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGatewayRoute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGatewayRoute` | `xAmzTargetDescribeGatewayRouteSchema` | `src/models/xamz-target-describe-gateway-route.ts` |

### describeServiceRevisions

- **Signature**: `describeServiceRevisions(request: Operations.DescribeServiceRevisionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeServiceRevisionsError>`
- **Wire**: `POST /#DescribeServiceRevisions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DescribeServiceRevisionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeServiceRevisionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeServiceRevisions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeServiceRevisions` | `xAmzTargetDescribeServiceRevisionsSchema` | `src/models/xamz-target-describe-service-revisions.ts` |

### discoverPollEndpoint

- **Signature**: `discoverPollEndpoint(request: Operations.DiscoverPollEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DiscoverPollEndpointError>`
- **Wire**: `POST /#DiscoverPollEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.DiscoverPollEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DiscoverPollEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDiscoverPollEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDiscoverPollEndpoint` | `xAmzTargetDiscoverPollEndpointSchema` | `src/models/xamz-target-discover-poll-endpoint.ts` |

### executeCommand

- **Signature**: `executeCommand(request: Operations.ExecuteCommandRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ExecuteCommandError>`
- **Wire**: `POST /#ExecuteCommand`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ExecuteCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExecuteCommandRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExecuteCommand` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExecuteCommand` | `xAmzTargetExecuteCommandSchema` | `src/models/xamz-target-execute-command.ts` |

### getTaskProtection

- **Signature**: `getTaskProtection(request: Operations.GetTaskProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetTaskProtectionError>`
- **Wire**: `POST /#GetTaskProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.GetTaskProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTaskProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTaskProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTaskProtection` | `xAmzTargetGetTaskProtectionSchema` | `src/models/xamz-target-get-task-protection.ts` |

### listDaemonDeployments

- **Signature**: `listDaemonDeployments(request: Operations.ListDaemonDeploymentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListDaemonDeploymentsError>`
- **Wire**: `POST /#ListDaemonDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListDaemonDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDaemonDeploymentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDaemonDeployments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDaemonDeployments` | `xAmzTargetListDaemonDeploymentsSchema` | `src/models/xamz-target-list-daemon-deployments.ts` |

### listGatewayClusterAssociations

- **Signature**: `listGatewayClusterAssociations(request: Operations.ListGatewayClusterAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListGatewayClusterAssociationsError>`
- **Wire**: `POST /#ListGatewayClusterAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListGatewayClusterAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGatewayClusterAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGatewayClusterAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGatewayClusterAssociations` | `xAmzTargetListGatewayClusterAssociationsSchema` | `src/models/xamz-target-list-gateway-cluster-associations.ts` |

### listGatewayRoutes

- **Signature**: `listGatewayRoutes(request: Operations.ListGatewayRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListGatewayRoutesError>`
- **Wire**: `POST /#ListGatewayRoutes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListGatewayRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListGatewayRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGatewayRoutes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGatewayRoutes` | `xAmzTargetListGatewayRoutesSchema` | `src/models/xamz-target-list-gateway-routes.ts` |

### listServicesByNamespace

- **Signature**: `listServicesByNamespace(request: Operations.ListServicesByNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListServicesByNamespaceError>`
- **Wire**: `POST /#ListServicesByNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListServicesByNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServicesByNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListServicesByNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListServicesByNamespace` | `xAmzTargetListServicesByNamespaceSchema` | `src/models/xamz-target-list-services-by-namespace.ts` |

### listTagsForResource2

- **Signature**: `listTagsForResource2(request: Operations.ListTagsForResource2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResource2Error>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListTagsForResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTaskDefinitionFamilies

- **Signature**: `listTaskDefinitionFamilies(request: Operations.ListTaskDefinitionFamiliesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTaskDefinitionFamiliesError>`
- **Wire**: `POST /#ListTaskDefinitionFamilies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.ListTaskDefinitionFamiliesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTaskDefinitionFamiliesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTaskDefinitionFamilies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTaskDefinitionFamilies` | `xAmzTargetListTaskDefinitionFamiliesSchema` | `src/models/xamz-target-list-task-definition-families.ts` |

### putAccountSettingDefault

- **Signature**: `putAccountSettingDefault(request: Operations.PutAccountSettingDefaultRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutAccountSettingDefaultError>`
- **Wire**: `POST /#PutAccountSettingDefault`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.PutAccountSettingDefaultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountSettingDefaultRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAccountSettingDefault` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAccountSettingDefault` | `xAmzTargetPutAccountSettingDefaultSchema` | `src/models/xamz-target-put-account-setting-default.ts` |

### putClusterCapacityProviders

- **Signature**: `putClusterCapacityProviders(request: Operations.PutClusterCapacityProvidersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutClusterCapacityProvidersError>`
- **Wire**: `POST /#PutClusterCapacityProviders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.PutClusterCapacityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutClusterCapacityProvidersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutClusterCapacityProviders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutClusterCapacityProviders` | `xAmzTargetPutClusterCapacityProvidersSchema` | `src/models/xamz-target-put-cluster-capacity-providers.ts` |

### submitAttachmentStateChanges

- **Signature**: `submitAttachmentStateChanges(request: Operations.SubmitAttachmentStateChangesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SubmitAttachmentStateChangesError>`
- **Wire**: `POST /#SubmitAttachmentStateChanges`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.SubmitAttachmentStateChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitAttachmentStateChangesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSubmitAttachmentStateChanges` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSubmitAttachmentStateChanges` | `xAmzTargetSubmitAttachmentStateChangesSchema` | `src/models/xamz-target-submit-attachment-state-changes.ts` |

### submitContainerStateChange

- **Signature**: `submitContainerStateChange(request: Operations.SubmitContainerStateChangeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SubmitContainerStateChangeError>`
- **Wire**: `POST /#SubmitContainerStateChange`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.SubmitContainerStateChangeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitContainerStateChangeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSubmitContainerStateChange` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSubmitContainerStateChange` | `xAmzTargetSubmitContainerStateChangeSchema` | `src/models/xamz-target-submit-container-state-change.ts` |

### submitTaskStateChange

- **Signature**: `submitTaskStateChange(request: Operations.SubmitTaskStateChangeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SubmitTaskStateChangeError>`
- **Wire**: `POST /#SubmitTaskStateChange`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.SubmitTaskStateChangeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitTaskStateChangeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSubmitTaskStateChange` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSubmitTaskStateChange` | `xAmzTargetSubmitTaskStateChangeSchema` | `src/models/xamz-target-submit-task-state-change.ts` |

### tagResource2

- **Signature**: `tagResource2(request: Operations.TagResource2Request, options?: RequestOptions): ApiPromise<undefined, Operations.TagResource2Error>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.TagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource2

- **Signature**: `untagResource2(request: Operations.UntagResource2Request, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResource2Error>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UntagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateClusterSettings

- **Signature**: `updateClusterSettings(request: Operations.UpdateClusterSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateClusterSettingsError>`
- **Wire**: `POST /#UpdateClusterSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UpdateClusterSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateClusterSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateClusterSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateClusterSettings` | `xAmzTargetUpdateClusterSettingsSchema` | `src/models/xamz-target-update-cluster-settings.ts` |

### updateContainerAgent

- **Signature**: `updateContainerAgent(request: Operations.UpdateContainerAgentRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateContainerAgentError>`
- **Wire**: `POST /#UpdateContainerAgent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UpdateContainerAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateContainerAgentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerAgent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerAgent` | `xAmzTargetUpdateContainerAgentSchema` | `src/models/xamz-target-update-container-agent.ts` |

### updateContainerInstancesState

- **Signature**: `updateContainerInstancesState(request: Operations.UpdateContainerInstancesStateRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateContainerInstancesStateError>`
- **Wire**: `POST /#UpdateContainerInstancesState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UpdateContainerInstancesStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateContainerInstancesStateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerInstancesState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerInstancesState` | `xAmzTargetUpdateContainerInstancesStateSchema` | `src/models/xamz-target-update-container-instances-state.ts` |

### updateServicePrimaryTaskSet

- **Signature**: `updateServicePrimaryTaskSet(request: Operations.UpdateServicePrimaryTaskSetRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateServicePrimaryTaskSetError>`
- **Wire**: `POST /#UpdateServicePrimaryTaskSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UpdateServicePrimaryTaskSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateServicePrimaryTaskSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateServicePrimaryTaskSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateServicePrimaryTaskSet` | `xAmzTargetUpdateServicePrimaryTaskSetSchema` | `src/models/xamz-target-update-service-primary-task-set.ts` |

### updateTaskProtection

- **Signature**: `updateTaskProtection(request: Operations.UpdateTaskProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateTaskProtectionError>`
- **Wire**: `POST /#UpdateTaskProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Operations.UpdateTaskProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateTaskProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTaskProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTaskProtection` | `xAmzTargetUpdateTaskProtectionSchema` | `src/models/xamz-target-update-task-protection.ts` |

