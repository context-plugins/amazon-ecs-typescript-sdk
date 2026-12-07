<!-- Generated file — do not edit; regenerated with the SDK. -->

# TaskDefinitions — operations

Accessor: `client.taskDefinitions` · Source: `src/resources/task-definitions.ts` · 9 operations · Request and error types: namespace `TaskDefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTaskDefinitions

- **Signature**: `deleteTaskDefinitions(request: TaskDefinitions.DeleteTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.DeleteTaskDefinitionsError>`
- **Wire**: `POST /#DeleteTaskDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.DeleteTaskDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.DeleteTaskDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTaskDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTaskDefinitions` | `xAmzTargetDeleteTaskDefinitionsSchema` | `src/models/xamz-target-delete-task-definitions.ts` |

### deregisterTaskDefinition

- **Signature**: `deregisterTaskDefinition(request: TaskDefinitions.DeregisterTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.DeregisterTaskDefinitionError>`
- **Wire**: `POST /#DeregisterTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.DeregisterTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.DeregisterTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi` | `xAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-task-definitions-api.ts` |

### describeTaskDefinition

- **Signature**: `describeTaskDefinition(request: TaskDefinitions.DescribeTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.DescribeTaskDefinitionError>`
- **Wire**: `POST /#DescribeTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.DescribeTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.DescribeTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTaskDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTaskDefinition` | `xAmzTargetDescribeTaskDefinitionSchema` | `src/models/xamz-target-describe-task-definition.ts` |

### listTagsForResource3

- **Signature**: `listTagsForResource3(request: TaskDefinitions.ListTagsForResource3Request, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.ListTagsForResource3Error>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.ListTagsForResource3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.ListTagsForResource3Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTaskDefinitionFamilies2

- **Signature**: `listTaskDefinitionFamilies2(request: TaskDefinitions.ListTaskDefinitionFamilies2Request, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.ListTaskDefinitionFamilies2Error>`
- **Wire**: `POST /#ListTaskDefinitionFamilies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.ListTaskDefinitionFamilies2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.ListTaskDefinitionFamilies2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTaskDefinitionFamilies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTaskDefinitionFamilies` | `xAmzTargetListTaskDefinitionFamiliesSchema` | `src/models/xamz-target-list-task-definition-families.ts` |

### listTaskDefinitions

- **Signature**: `listTaskDefinitions(request: TaskDefinitions.ListTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.ListTaskDefinitionsError>`
- **Wire**: `POST /#ListTaskDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.ListTaskDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.ListTaskDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTaskDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTaskDefinitions` | `xAmzTargetListTaskDefinitionsSchema` | `src/models/xamz-target-list-task-definitions.ts` |

### registerTaskDefinition

- **Signature**: `registerTaskDefinition(request: TaskDefinitions.RegisterTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.RegisterTaskDefinitionError>`
- **Wire**: `POST /#RegisterTaskDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.RegisterTaskDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.RegisterTaskDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterTaskDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterTaskDefinition` | `xAmzTargetRegisterTaskDefinitionSchema` | `src/models/xamz-target-register-task-definition.ts` |

### tagResource3

- **Signature**: `tagResource3(request: TaskDefinitions.TagResource3Request, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.TagResource3Error>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.TagResource3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.TagResource3Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource3

- **Signature**: `untagResource3(request: TaskDefinitions.UntagResource3Request, options?: RequestOptions): ApiPromise<undefined, TaskDefinitions.UntagResource3Error>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `TaskDefinitions.UntagResource3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskDefinitions.UntagResource3Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

