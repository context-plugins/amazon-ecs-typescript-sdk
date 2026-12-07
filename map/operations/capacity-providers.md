<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityProviders — operations

Accessor: `client.capacityProviders` · Source: `src/resources/capacity-providers.ts` · 4 operations · Request and error types: namespace `CapacityProviders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCapacityProvider

- **Signature**: `createCapacityProvider(request: CapacityProviders.CreateCapacityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, CapacityProviders.CreateCapacityProviderError>`
- **Wire**: `POST /#CreateCapacityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `CapacityProviders.CreateCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.CreateCapacityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCapacityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCapacityProvider` | `xAmzTargetCreateCapacityProviderSchema` | `src/models/xamz-target-create-capacity-provider.ts` |

### deleteCapacityProvider

- **Signature**: `deleteCapacityProvider(request: CapacityProviders.DeleteCapacityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, CapacityProviders.DeleteCapacityProviderError>`
- **Wire**: `POST /#DeleteCapacityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `CapacityProviders.DeleteCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.DeleteCapacityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCapacityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCapacityProvider` | `xAmzTargetDeleteCapacityProviderSchema` | `src/models/xamz-target-delete-capacity-provider.ts` |

### describeCapacityProviders

- **Signature**: `describeCapacityProviders(request: CapacityProviders.DescribeCapacityProvidersRequestParams, options?: RequestOptions): ApiPromise<undefined, CapacityProviders.DescribeCapacityProvidersError>`
- **Wire**: `POST /#DescribeCapacityProviders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `CapacityProviders.DescribeCapacityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.DescribeCapacityProvidersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi` | `xAmzTargetAmazonEc2ContainerServiceCapacityProvidersApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-capacity-providers-api.ts` |

### updateCapacityProvider

- **Signature**: `updateCapacityProvider(request: CapacityProviders.UpdateCapacityProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, CapacityProviders.UpdateCapacityProviderError>`
- **Wire**: `POST /#UpdateCapacityProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `CapacityProviders.UpdateCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.UpdateCapacityProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCapacityProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCapacityProvider` | `xAmzTargetUpdateCapacityProviderSchema` | `src/models/xamz-target-update-capacity-provider.ts` |

