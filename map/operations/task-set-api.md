<!-- Generated file — do not edit; regenerated with the SDK. -->

# TaskSetApi — operations

Accessor: `client.taskSetApi` · Source: `src/resources/task-set-api.ts` · 4 operations · Request and error types: namespace `TaskSetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTaskSet

- **Signature**: `createTaskSet(request: TaskSetApi.CreateTaskSetRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskSetApi.CreateTaskSetError>`
- **Wire**: `POST /#CreateTaskSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskSetApi.CreateTaskSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskSetApi.CreateTaskSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceTaskSetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceTaskSetApi` | `xAmzTargetAmazonEc2ContainerServiceTaskSetApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-task-set-api.ts` |

### deleteTaskSet

- **Signature**: `deleteTaskSet(request: TaskSetApi.DeleteTaskSetRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskSetApi.DeleteTaskSetError>`
- **Wire**: `POST /#DeleteTaskSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskSetApi.DeleteTaskSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskSetApi.DeleteTaskSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTaskSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTaskSet` | `xAmzTargetDeleteTaskSetSchema` | `src/models/xamz-target-delete-task-set.ts` |

### describeTaskSets

- **Signature**: `describeTaskSets(request: TaskSetApi.DescribeTaskSetsRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskSetApi.DescribeTaskSetsError>`
- **Wire**: `POST /#DescribeTaskSets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskSetApi.DescribeTaskSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskSetApi.DescribeTaskSetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTaskSets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTaskSets` | `xAmzTargetDescribeTaskSetsSchema` | `src/models/xamz-target-describe-task-sets.ts` |

### updateTaskSet

- **Signature**: `updateTaskSet(request: TaskSetApi.UpdateTaskSetRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskSetApi.UpdateTaskSetError>`
- **Wire**: `POST /#UpdateTaskSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskSetApi.UpdateTaskSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskSetApi.UpdateTaskSetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTaskSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTaskSet` | `xAmzTargetUpdateTaskSetSchema` | `src/models/xamz-target-update-task-set.ts` |

