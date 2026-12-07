<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContainerInstances — operations

Accessor: `client.containerInstances` · Source: `src/resources/container-instances.ts` · 4 operations · Request and error types: namespace `ContainerInstances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterContainerInstance

- **Signature**: `deregisterContainerInstance(request: ContainerInstances.DeregisterContainerInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerInstances.DeregisterContainerInstanceError>`
- **Wire**: `POST /#DeregisterContainerInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ContainerInstances.DeregisterContainerInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerInstances.DeregisterContainerInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi` | `xAmzTargetAmazonEc2ContainerServiceContainerInstancesApiSchema` | `src/models/xamz-target-amazon-ec2-container-service-container-instances-api.ts` |

### describeContainerInstances

- **Signature**: `describeContainerInstances(request: ContainerInstances.DescribeContainerInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerInstances.DescribeContainerInstancesError>`
- **Wire**: `POST /#DescribeContainerInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ContainerInstances.DescribeContainerInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerInstances.DescribeContainerInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContainerInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContainerInstances` | `xAmzTargetDescribeContainerInstancesSchema` | `src/models/xamz-target-describe-container-instances.ts` |

### listContainerInstances

- **Signature**: `listContainerInstances(request: ContainerInstances.ListContainerInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerInstances.ListContainerInstancesError>`
- **Wire**: `POST /#ListContainerInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ContainerInstances.ListContainerInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerInstances.ListContainerInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContainerInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContainerInstances` | `xAmzTargetListContainerInstancesSchema` | `src/models/xamz-target-list-container-instances.ts` |

### registerContainerInstance

- **Signature**: `registerContainerInstance(request: ContainerInstances.RegisterContainerInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerInstances.RegisterContainerInstanceError>`
- **Wire**: `POST /#RegisterContainerInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `ContainerInstances.RegisterContainerInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerInstances.RegisterContainerInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterContainerInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterContainerInstance` | `xAmzTargetRegisterContainerInstanceSchema` | `src/models/xamz-target-register-container-instance.ts` |

