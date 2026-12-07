<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServiceDeploymentApi — operations

Accessor: `client.serviceDeploymentApi` · Source: `src/resources/service-deployment-api.ts` · 3 operations · Request and error types: namespace `ServiceDeploymentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeServiceDeployments

- **Signature**: `describeServiceDeployments(request: ServiceDeploymentApi.DescribeServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceDeploymentApi.DescribeServiceDeploymentsError>`
- **Wire**: `POST /#DescribeServiceDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ServiceDeploymentApi.DescribeServiceDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceDeploymentApi.DescribeServiceDeploymentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi` | `xAmzTargetAmazonEc2ContainerServiceServiceDeploymentApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-service-deployment-api.ts` |

### listServiceDeployments

- **Signature**: `listServiceDeployments(request: ServiceDeploymentApi.ListServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceDeploymentApi.ListServiceDeploymentsError>`
- **Wire**: `POST /#ListServiceDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ServiceDeploymentApi.ListServiceDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceDeploymentApi.ListServiceDeploymentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListServiceDeployments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListServiceDeployments` | `xAmzTargetListServiceDeploymentsSchema` | `src/models/xamz-target-list-service-deployments.ts` |

### stopServiceDeployment

- **Signature**: `stopServiceDeployment(request: ServiceDeploymentApi.StopServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceDeploymentApi.StopServiceDeploymentError>`
- **Wire**: `POST /#StopServiceDeployment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ServiceDeploymentApi.StopServiceDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceDeploymentApi.StopServiceDeploymentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopServiceDeployment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopServiceDeployment` | `xAmzTargetStopServiceDeploymentSchema` | `src/models/xamz-target-stop-service-deployment.ts` |

