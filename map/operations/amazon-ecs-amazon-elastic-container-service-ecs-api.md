<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonEcsAmazonElasticContainerServiceEcsApi — operations

Accessor: `client.amazonEcsAmazonElasticContainerServiceEcsApi` · Source: `src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts` · 5 operations · Request and error types: namespace `AmazonEcsAmazonElasticContainerServiceEcsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createService

- **Signature**: `createService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError>`
- **Wire**: `POST /#CreateService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi` | `xAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-amazon-ecs-amazon-elastic-container-service-ecs-api-api.ts` |

### deleteService

- **Signature**: `deleteService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError>`
- **Wire**: `POST /#DeleteService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteService` | `xAmzTargetDeleteServiceSchema` | `src/models/xamz-target-delete-service.ts` |

### describeServices

- **Signature**: `describeServices(request: AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError>`
- **Wire**: `POST /#DescribeServices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeServices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeServices` | `xAmzTargetDescribeServicesSchema` | `src/models/xamz-target-describe-services.ts` |

### listServices

- **Signature**: `listServices(request: AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError>`
- **Wire**: `POST /#ListServices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListServices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListServices` | `xAmzTargetListServicesSchema` | `src/models/xamz-target-list-services.ts` |

### updateService

- **Signature**: `updateService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError>`
- **Wire**: `POST /#UpdateService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateService` | `xAmzTargetUpdateServiceSchema` | `src/models/xamz-target-update-service.ts` |

