<!-- Generated file — do not edit; regenerated with the SDK. -->

# GatewayApi — operations

Accessor: `client.gatewayApi` · Source: `src/resources/gateway-api.ts` · 7 operations · Request and error types: namespace `GatewayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateGatewayWithCluster

- **Signature**: `associateGatewayWithCluster(request: GatewayApi.AssociateGatewayWithClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.AssociateGatewayWithClusterError>`
- **Wire**: `POST /#AssociateGatewayWithCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.AssociateGatewayWithClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.AssociateGatewayWithClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceGatewayApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceGatewayApi` | `xAmzTargetAmazonEc2ContainerServiceGatewayApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-gateway-api.ts` |

### createGateway

- **Signature**: `createGateway(request: GatewayApi.CreateGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.CreateGatewayError>`
- **Wire**: `POST /#CreateGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.CreateGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.CreateGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGateway` | `xAmzTargetCreateGatewaySchema` | `src/models/xamz-target-create-gateway.ts` |

### deleteGateway

- **Signature**: `deleteGateway(request: GatewayApi.DeleteGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.DeleteGatewayError>`
- **Wire**: `POST /#DeleteGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.DeleteGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.DeleteGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGateway` | `xAmzTargetDeleteGatewaySchema` | `src/models/xamz-target-delete-gateway.ts` |

### describeGateway

- **Signature**: `describeGateway(request: GatewayApi.DescribeGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.DescribeGatewayError>`
- **Wire**: `POST /#DescribeGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.DescribeGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.DescribeGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGateway` | `xAmzTargetDescribeGatewaySchema` | `src/models/xamz-target-describe-gateway.ts` |

### disassociateGatewayFromCluster

- **Signature**: `disassociateGatewayFromCluster(request: GatewayApi.DisassociateGatewayFromClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.DisassociateGatewayFromClusterError>`
- **Wire**: `POST /#DisassociateGatewayFromCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.DisassociateGatewayFromClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.DisassociateGatewayFromClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateGatewayFromCluster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateGatewayFromCluster` | `xAmzTargetDisassociateGatewayFromClusterSchema` | `src/models/xamz-target-disassociate-gateway-from-cluster.ts` |

### listGateways

- **Signature**: `listGateways(request: GatewayApi.ListGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.ListGatewaysError>`
- **Wire**: `POST /#ListGateways`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.ListGatewaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.ListGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGateways` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGateways` | `xAmzTargetListGatewaysSchema` | `src/models/xamz-target-list-gateways.ts` |

### updateGateway

- **Signature**: `updateGateway(request: GatewayApi.UpdateGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, GatewayApi.UpdateGatewayError>`
- **Wire**: `POST /#UpdateGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `GatewayApi.UpdateGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayApi.UpdateGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGateway` | `xAmzTargetUpdateGatewaySchema` | `src/models/xamz-target-update-gateway.ts` |

