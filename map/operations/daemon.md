<!-- Generated file — do not edit; regenerated with the SDK. -->

# Daemon — operations

Accessor: `client.daemon` · Source: `src/resources/daemon.ts` · 5 operations · Request and error types: namespace `Daemon`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDaemon

- **Signature**: `createDaemon(request: Daemon.CreateDaemonRequestParams, options?: RequestOptions): ApiPromise<undefined, Daemon.CreateDaemonError>`
- **Wire**: `POST /#CreateDaemon`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Daemon.CreateDaemonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Daemon.CreateDaemonRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceDaemonApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceDaemonApi` | `xAmzTargetAmazonEc2ContainerServiceDaemonApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-daemon-api.ts` |

### deleteDaemon

- **Signature**: `deleteDaemon(request: Daemon.DeleteDaemonRequestParams, options?: RequestOptions): ApiPromise<undefined, Daemon.DeleteDaemonError>`
- **Wire**: `POST /#DeleteDaemon`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Daemon.DeleteDaemonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Daemon.DeleteDaemonRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDaemon` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDaemon` | `xAmzTargetDeleteDaemonSchema` | `src/models/xamz-target-delete-daemon.ts` |

### describeDaemon

- **Signature**: `describeDaemon(request: Daemon.DescribeDaemonRequestParams, options?: RequestOptions): ApiPromise<undefined, Daemon.DescribeDaemonError>`
- **Wire**: `POST /#DescribeDaemon`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Daemon.DescribeDaemonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Daemon.DescribeDaemonRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDaemon` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDaemon` | `xAmzTargetDescribeDaemonSchema` | `src/models/xamz-target-describe-daemon.ts` |

### listDaemons

- **Signature**: `listDaemons(request: Daemon.ListDaemonsRequestParams, options?: RequestOptions): ApiPromise<undefined, Daemon.ListDaemonsError>`
- **Wire**: `POST /#ListDaemons`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Daemon.ListDaemonsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Daemon.ListDaemonsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDaemons` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDaemons` | `xAmzTargetListDaemonsSchema` | `src/models/xamz-target-list-daemons.ts` |

### updateDaemon

- **Signature**: `updateDaemon(request: Daemon.UpdateDaemonRequestParams, options?: RequestOptions): ApiPromise<undefined, Daemon.UpdateDaemonError>`
- **Wire**: `POST /#UpdateDaemon`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `Daemon.UpdateDaemonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Daemon.UpdateDaemonRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDaemon` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDaemon` | `xAmzTargetUpdateDaemonSchema` | `src/models/xamz-target-update-daemon.ts` |

