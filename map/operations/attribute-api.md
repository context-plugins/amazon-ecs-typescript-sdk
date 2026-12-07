<!-- Generated file — do not edit; regenerated with the SDK. -->

# AttributeApi — operations

Accessor: `client.attributeApi` · Source: `src/resources/attribute-api.ts` · 3 operations · Request and error types: namespace `AttributeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAttributes

- **Signature**: `deleteAttributes(request: AttributeApi.DeleteAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AttributeApi.DeleteAttributesError>`
- **Wire**: `POST /#DeleteAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AttributeApi.DeleteAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttributeApi.DeleteAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAttributes` | `xAmzTargetDeleteAttributesSchema` | `src/models/xamz-target-delete-attributes.ts` |

### listAttributes

- **Signature**: `listAttributes(request: AttributeApi.ListAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AttributeApi.ListAttributesError>`
- **Wire**: `POST /#ListAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AttributeApi.ListAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttributeApi.ListAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceAttributeApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceAttributeApi` | `xAmzTargetAmazonEc2ContainerServiceAttributeApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-attribute-api.ts` |

### putAttributes

- **Signature**: `putAttributes(request: AttributeApi.PutAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AttributeApi.PutAttributesError>`
- **Wire**: `POST /#PutAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AttributeApi.PutAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AttributeApi.PutAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAttributes` | `xAmzTargetPutAttributesSchema` | `src/models/xamz-target-put-attributes.ts` |

