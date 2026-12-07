<!-- Generated file — do not edit; regenerated with the SDK. -->

# DaemonTaskDefinitionApi — operations

Accessor: `client.daemonTaskDefinitionApi` · Source: `src/resources/daemon-task-definition-api.ts` · 4 operations · Request and error types: namespace `DaemonTaskDefinitionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteDaemonTaskDefinition

- **Signature**: `deleteDaemonTaskDefinition(request: DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError>`
- **Wire**: `POST /#DeleteDaemonTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi` | `xAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-daemon-task-definition-api.ts` |

### describeDaemonTaskDefinition

- **Signature**: `describeDaemonTaskDefinition(request: DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError>`
- **Wire**: `POST /#DescribeDaemonTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDaemonTaskDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDaemonTaskDefinition` | `xAmzTargetDescribeDaemonTaskDefinitionSchema` | `src/models/xamz-target-describe-daemon-task-definition.ts` |

### listDaemonTaskDefinitions

- **Signature**: `listDaemonTaskDefinitions(request: DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError>`
- **Wire**: `POST /#ListDaemonTaskDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDaemonTaskDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDaemonTaskDefinitions` | `xAmzTargetListDaemonTaskDefinitionsSchema` | `src/models/xamz-target-list-daemon-task-definitions.ts` |

### registerDaemonTaskDefinition

- **Signature**: `registerDaemonTaskDefinition(request: DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError>`
- **Wire**: `POST /#RegisterDaemonTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterDaemonTaskDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterDaemonTaskDefinition` | `xAmzTargetRegisterDaemonTaskDefinitionSchema` | `src/models/xamz-target-register-daemon-task-definition.ts` |

