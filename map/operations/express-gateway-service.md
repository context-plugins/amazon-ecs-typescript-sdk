<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExpressGatewayService — operations

Accessor: `client.expressGatewayService` · Source: `src/resources/express-gateway-service.ts` · 4 operations · Request and error types: namespace `ExpressGatewayService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createExpressGatewayService

- **Signature**: `createExpressGatewayService(request: ExpressGatewayService.CreateExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ExpressGatewayService.CreateExpressGatewayServiceError>`
- **Wire**: `POST /#CreateExpressGatewayService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ExpressGatewayService.CreateExpressGatewayServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExpressGatewayService.CreateExpressGatewayServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi` | `xAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-express-gateway-service-api.ts` |

### deleteExpressGatewayService

- **Signature**: `deleteExpressGatewayService(request: ExpressGatewayService.DeleteExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ExpressGatewayService.DeleteExpressGatewayServiceError>`
- **Wire**: `POST /#DeleteExpressGatewayService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ExpressGatewayService.DeleteExpressGatewayServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExpressGatewayService.DeleteExpressGatewayServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteExpressGatewayService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteExpressGatewayService` | `xAmzTargetDeleteExpressGatewayServiceSchema` | `src/models/xamz-target-delete-express-gateway-service.ts` |

### describeExpressGatewayService

- **Signature**: `describeExpressGatewayService(request: ExpressGatewayService.DescribeExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ExpressGatewayService.DescribeExpressGatewayServiceError>`
- **Wire**: `POST /#DescribeExpressGatewayService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ExpressGatewayService.DescribeExpressGatewayServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExpressGatewayService.DescribeExpressGatewayServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExpressGatewayService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExpressGatewayService` | `xAmzTargetDescribeExpressGatewayServiceSchema` | `src/models/xamz-target-describe-express-gateway-service.ts` |

### updateExpressGatewayService

- **Signature**: `updateExpressGatewayService(request: ExpressGatewayService.UpdateExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, ExpressGatewayService.UpdateExpressGatewayServiceError>`
- **Wire**: `POST /#UpdateExpressGatewayService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ExpressGatewayService.UpdateExpressGatewayServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExpressGatewayService.UpdateExpressGatewayServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateExpressGatewayService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateExpressGatewayService` | `xAmzTargetUpdateExpressGatewayServiceSchema` | `src/models/xamz-target-update-express-gateway-service.ts` |

