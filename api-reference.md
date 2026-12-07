# Reference

> Source: [AmazonEcsClient](src/client.ts)

## AccountSetting

> Source: [AccountSetting](src/resources/account-setting.ts)

<details>
<summary><code>deleteAccountSetting(request: AccountSetting.DeleteAccountSettingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountSetting.DeleteAccountSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables an account setting for a specified user, role, or the root user for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountSetting.deleteAccountSetting({
    xAmzTarget: XAmzTarget.AmazonEc2ContainerServiceV20141113DeleteAccountSetting,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountSetting.DeleteAccountSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountSetting
  .deleteAccountSetting({ xAmzTarget: XAmzTarget.AmazonEc2ContainerServiceV20141113DeleteAccountSetting })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountSetting.deleteAccountSetting(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountSetting.DeleteAccountSettingError](src/resources/account-setting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountSetting.deleteAccountSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountSetting.DeleteAccountSettingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountSettings(request: AccountSetting.ListAccountSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountSetting.ListAccountSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the account settings for a specified principal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountSetting.listAccountSettings({
    xAmzTarget: XAmzTargetListAccountSettings.AmazonEc2ContainerServiceV20141113ListAccountSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountSetting.ListAccountSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountSetting
  .listAccountSettings({
    xAmzTarget: XAmzTargetListAccountSettings.AmazonEc2ContainerServiceV20141113ListAccountSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountSettings](src/models/xamz-target-list-account-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountSetting.listAccountSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountSetting.ListAccountSettingsError](src/resources/account-setting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountSetting.listAccountSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountSetting.ListAccountSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountSetting(request: AccountSetting.PutAccountSettingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountSetting.PutAccountSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an account setting. Account settings are set on a per-Region basis. If you change the root user account setting, the default settings are reset for users and roles that do not have specified individual account settings. For more information, see Account Settings in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountSetting.putAccountSetting({
    xAmzTarget: XAmzTargetPutAccountSetting.AmazonEc2ContainerServiceV20141113PutAccountSetting,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccountSetting.PutAccountSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountSetting
  .putAccountSetting({
    xAmzTarget: XAmzTargetPutAccountSetting.AmazonEc2ContainerServiceV20141113PutAccountSetting,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAccountSetting](src/models/xamz-target-put-account-setting.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountSetting.putAccountSetting(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountSetting.PutAccountSettingError](src/resources/account-setting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountSetting.putAccountSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountSetting.PutAccountSettingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AmazonEcsAmazonElasticContainerServiceEcsApi

> Source: [AmazonEcsAmazonElasticContainerServiceEcsApi](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)

<details>
<summary><code>createService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs and maintains your desired number of tasks from a specified task definition. If the number of tasks running in a service drops below the desiredCount, Amazon ECS runs another copy of the task in the specified cluster. To update an existing service, use UpdateService. On March 21, 2024, a change was made to resolve the task definition revision before authorization. When a task definition revision is not specified, authorization will occur using the latest revision of a task definition. Amazon Elastic Inference (EI) is no longer available to customers. In addition to maintaining the desired count of tasks in your service, you can optionally run your service behind one or more load balancers. The load balancers distribute traffic across the tasks that are associated with the service. For more information, see Service load balancing in the Amazon Elastic Container Service Developer Guide. You can attach Amazon EBS volumes to Amazon ECS tasks by configuring the volume when creating or updating a service. volumeConfigurations is only supported for REPLICA service and not DAEMON service. For more information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer Gu

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcsAmazonElasticContainerServiceEcsApi.createService({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi.AmazonEc2ContainerServiceV20141113CreateService,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcsAmazonElasticContainerServiceEcsApi
  .createService({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi.AmazonEc2ContainerServiceV20141113CreateService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceAmazonEcsAmazonElasticContainerServiceEcsApiApi](src/models/xamz-target-amazon-ec2-container-service-amazon-ecs-amazon-elastic-container-service-ecs-api-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.createService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.createService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.CreateServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified service within a cluster. You can delete a service if you have no running tasks in it and the desired task count is zero. If the service is actively maintaining tasks, you can't delete it, and you must update the service to a desired task count of zero. For more information, see UpdateService. When you delete a service, if there are still running tasks that require cleanup, the service status moves from ACTIVE to DRAINING, and the service is no longer visible in the console or in the ListServices API operation. After all tasks have transitioned to either STOPPING or STOPPED status, the service status moves from DRAINING to INACTIVE. Services in the DRAINING or INACTIVE status can still be viewed with the DescribeServices API operation. However, in the future, INACTIVE services may be cleaned up and purged from Amazon ECS record keeping, and DescribeServices calls on those services return a ServiceNotFoundException error. If you attempt to create a new service with the same name as an existing service in either ACTIVE or DRAINING status, you receive an error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcsAmazonElasticContainerServiceEcsApi.deleteService({
    xAmzTarget: XAmzTargetDeleteService.AmazonEc2ContainerServiceV20141113DeleteService,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcsAmazonElasticContainerServiceEcsApi
  .deleteService({ xAmzTarget: XAmzTargetDeleteService.AmazonEc2ContainerServiceV20141113DeleteService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteService](src/models/xamz-target-delete-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.deleteService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.deleteService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DeleteServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeServices(request: AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified services running in your cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcsAmazonElasticContainerServiceEcsApi.describeServices({
    xAmzTarget: XAmzTargetDescribeServices.AmazonEc2ContainerServiceV20141113DescribeServices,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcsAmazonElasticContainerServiceEcsApi
  .describeServices({
    xAmzTarget: XAmzTargetDescribeServices.AmazonEc2ContainerServiceV20141113DescribeServices,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeServices](src/models/xamz-target-describe-services.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.describeServices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.describeServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.DescribeServicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServices(request: AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcsAmazonElasticContainerServiceEcsApi.listServices({
    xAmzTarget: XAmzTargetListServices.AmazonEc2ContainerServiceV20141113ListServices,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcsAmazonElasticContainerServiceEcsApi
  .listServices({ xAmzTarget: XAmzTargetListServices.AmazonEc2ContainerServiceV20141113ListServices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListServices](src/models/xamz-target-list-services.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.listServices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.listServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.ListServicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateService(request: AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a service. On March 21, 2024, a change was made to resolve the task definition revision before authorization. When a task definition revision is not specified, authorization will occur using the latest revision of a task definition. For services using the rolling update (ECS) you can update the desired count, deployment configuration, network configuration, load balancers, service registries, enable ECS managed tags option, propagate tags option, task placement constraints and strategies, and task definition. When you update any of these parameters, Amazon ECS starts new tasks with the new configuration. You can attach Amazon EBS volumes to Amazon ECS tasks by configuring the volume when starting or running a task, or when creating or updating a service. For more information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer Guide. You can update your volume configurations and trigger a new deployment. volumeConfigurations is only supported for REPLICA service and not DAEMON service. If you leave volumeConfigurations null, it doesn't trigger a new deployment. For more information on volumes, see Amazon EBS volumes in the Amazon Elas

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcsAmazonElasticContainerServiceEcsApi.updateService({
    xAmzTarget: XAmzTargetUpdateService.AmazonEc2ContainerServiceV20141113UpdateService,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcsAmazonElasticContainerServiceEcsApi
  .updateService({ xAmzTarget: XAmzTargetUpdateService.AmazonEc2ContainerServiceV20141113UpdateService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateService](src/models/xamz-target-update-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.updateService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError](src/resources/amazon-ecs-amazon-elastic-container-service-ecs-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcsAmazonElasticContainerServiceEcsApi.updateService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcsAmazonElasticContainerServiceEcsApi.UpdateServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AttributeApi

> Source: [AttributeApi](src/resources/attribute-api.ts)

<details>
<summary><code>deleteAttributes(request: AttributeApi.DeleteAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AttributeApi.DeleteAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more custom attributes from an Amazon ECS resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.attributeApi.deleteAttributes({
    xAmzTarget: XAmzTargetDeleteAttributes.AmazonEc2ContainerServiceV20141113DeleteAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AttributeApi.DeleteAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.attributeApi
  .deleteAttributes({
    xAmzTarget: XAmzTargetDeleteAttributes.AmazonEc2ContainerServiceV20141113DeleteAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAttributes](src/models/xamz-target-delete-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.attributeApi.deleteAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AttributeApi.DeleteAttributesError](src/resources/attribute-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.attributeApi.deleteAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AttributeApi.DeleteAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttributes(request: AttributeApi.ListAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AttributeApi.ListAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, ListAttributes returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (ecs.os-type=linux).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.attributeApi.listAttributes({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceAttributeApi.AmazonEc2ContainerServiceV20141113ListAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AttributeApi.ListAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.attributeApi
  .listAttributes({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceAttributeApi.AmazonEc2ContainerServiceV20141113ListAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceAttributeApi](src/models/xamz-target-amazon-ec2-container-service-attribute-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.attributeApi.listAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AttributeApi.ListAttributesError](src/resources/attribute-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.attributeApi.listAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AttributeApi.ListAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAttributes(request: AttributeApi.PutAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AttributeApi.PutAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create or update an attribute on an Amazon ECS resource. If the attribute doesn't exist, it's created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use DeleteAttributes. For more information, see Attributes in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.attributeApi.putAttributes({
    xAmzTarget: XAmzTargetPutAttributes.AmazonEc2ContainerServiceV20141113PutAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AttributeApi.PutAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.attributeApi
  .putAttributes({ xAmzTarget: XAmzTargetPutAttributes.AmazonEc2ContainerServiceV20141113PutAttributes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAttributes](src/models/xamz-target-put-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.attributeApi.putAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AttributeApi.PutAttributesError](src/resources/attribute-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.attributeApi.putAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AttributeApi.PutAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CapacityProviders

> Source: [CapacityProviders](src/resources/capacity-providers.ts)

<details>
<summary><code>createCapacityProvider(request: CapacityProviders.CreateCapacityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CapacityProviders.CreateCapacityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a capacity provider. Capacity providers are associated with a cluster and are used in capacity provider strategies to facilitate cluster auto scaling. You can create capacity providers for Amazon ECS Managed Instances and EC2 instances. Fargate has the predefined FARGATE and FARGATE_SPOT capacity providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityProviders.createCapacityProvider({
    xAmzTarget: XAmzTargetCreateCapacityProvider.AmazonEc2ContainerServiceV20141113CreateCapacityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityProviders.CreateCapacityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityProviders
  .createCapacityProvider({
    xAmzTarget: XAmzTargetCreateCapacityProvider.AmazonEc2ContainerServiceV20141113CreateCapacityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCapacityProvider](src/models/xamz-target-create-capacity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityProviders.createCapacityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityProviders.CreateCapacityProviderError](src/resources/capacity-providers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityProviders.createCapacityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityProviders.CreateCapacityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCapacityProvider(request: CapacityProviders.DeleteCapacityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CapacityProviders.DeleteCapacityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified capacity provider. The FARGATE and FARGATE_SPOT capacity providers are reserved and can't be deleted. You can disassociate them from a cluster using either PutClusterCapacityProviders or by deleting the cluster. Prior to a capacity provider being deleted, the capacity provider must be removed from the capacity provider strategy from all services. The UpdateService API can be used to remove a capacity provider from a service's capacity provider strategy. When updating a service, the forceNewDeployment option can be used to ensure that any tasks using the Amazon EC2 instance capacity provided by the capacity provider are transitioned to use the capacity from the remaining capacity providers. Only capacity providers that aren't associated with a cluster can be deleted. To remove a capacity provider from a cluster, you can either use PutClusterCapacityProviders or delete the cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityProviders.deleteCapacityProvider({
    xAmzTarget: XAmzTargetDeleteCapacityProvider.AmazonEc2ContainerServiceV20141113DeleteCapacityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityProviders.DeleteCapacityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityProviders
  .deleteCapacityProvider({
    xAmzTarget: XAmzTargetDeleteCapacityProvider.AmazonEc2ContainerServiceV20141113DeleteCapacityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCapacityProvider](src/models/xamz-target-delete-capacity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityProviders.deleteCapacityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityProviders.DeleteCapacityProviderError](src/resources/capacity-providers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityProviders.deleteCapacityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityProviders.DeleteCapacityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCapacityProviders(request: CapacityProviders.DescribeCapacityProvidersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CapacityProviders.DescribeCapacityProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your capacity providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityProviders.describeCapacityProviders({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi.AmazonEc2ContainerServiceV20141113DescribeCapacityProviders,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityProviders.DescribeCapacityProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityProviders
  .describeCapacityProviders({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi.AmazonEc2ContainerServiceV20141113DescribeCapacityProviders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceCapacityProvidersApi](src/models/xamz-target-amazon-ec2-container-service-capacity-providers-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityProviders.describeCapacityProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityProviders.DescribeCapacityProvidersError](src/resources/capacity-providers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityProviders.describeCapacityProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityProviders.DescribeCapacityProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCapacityProvider(request: CapacityProviders.UpdateCapacityProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CapacityProviders.UpdateCapacityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters for a capacity provider. These changes only apply to new Amazon ECS Managed Instances, or EC2 instances, not existing ones.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.capacityProviders.updateCapacityProvider({
    xAmzTarget: XAmzTargetUpdateCapacityProvider.AmazonEc2ContainerServiceV20141113UpdateCapacityProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type CapacityProviders.UpdateCapacityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacityProviders
  .updateCapacityProvider({
    xAmzTarget: XAmzTargetUpdateCapacityProvider.AmazonEc2ContainerServiceV20141113UpdateCapacityProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCapacityProvider](src/models/xamz-target-update-capacity-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacityProviders.updateCapacityProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CapacityProviders.UpdateCapacityProviderError](src/resources/capacity-providers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacityProviders.updateCapacityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CapacityProviders.UpdateCapacityProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Clusters

> Source: [Clusters](src/resources/clusters.ts)

<details>
<summary><code>createCluster(request: Clusters.CreateClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon ECS cluster. By default, your account receives a default cluster when you launch your first container instance. However, you can create your own cluster with a unique name. When you call the CreateCluster API operation, Amazon ECS attempts to create the Amazon ECS service-linked role for your account. This is so that it can manage required resources in other Amazon Web Services services on your behalf. However, if the user that makes the call doesn't have permissions to create the service-linked role, it isn't created. For more information, see Using service-linked roles for Amazon ECS in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.createCluster({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceClustersApi.AmazonEc2ContainerServiceV20141113CreateCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .createCluster({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceClustersApi.AmazonEc2ContainerServiceV20141113CreateCluster,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceClustersApi](src/models/xamz-target-amazon-ec2-container-service-clusters-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.createCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.CreateClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.CreateClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: Clusters.DeleteClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified cluster. The cluster transitions to the INACTIVE state. Clusters with an INACTIVE status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on INACTIVE clusters persisting. You must deregister all container instances from this cluster before you may delete it. You can list the container instances in a cluster with ListContainerInstances and deregister them with DeregisterContainerInstance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.deleteCluster({
    xAmzTarget: XAmzTargetDeleteCluster.AmazonEc2ContainerServiceV20141113DeleteCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .deleteCluster({ xAmzTarget: XAmzTargetDeleteCluster.AmazonEc2ContainerServiceV20141113DeleteCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCluster](src/models/xamz-target-delete-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.deleteCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.DeleteClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.DeleteClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeClusters(request: Clusters.DescribeClustersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.DescribeClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your clusters. For CLI examples, see describe-clusters.rst on GitHub.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.describeClusters({
    xAmzTarget: XAmzTargetDescribeClusters.AmazonEc2ContainerServiceV20141113DescribeClusters,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.DescribeClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .describeClusters({
    xAmzTarget: XAmzTargetDescribeClusters.AmazonEc2ContainerServiceV20141113DescribeClusters,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeClusters](src/models/xamz-target-describe-clusters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.describeClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.DescribeClustersError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.describeClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.DescribeClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters(request: Clusters.ListClustersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.ListClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of existing clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.listClusters({
    xAmzTarget: XAmzTargetListClusters.AmazonEc2ContainerServiceV20141113ListClusters,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ListClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .listClusters({ xAmzTarget: XAmzTargetListClusters.AmazonEc2ContainerServiceV20141113ListClusters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListClusters](src/models/xamz-target-list-clusters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.listClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.ListClustersError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.listClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.ListClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Clusters.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an Amazon ECS resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.ListTagsForResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Clusters.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.tagResource({
    xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.TagResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Clusters.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.UntagResourceError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCluster(request: Clusters.UpdateClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.UpdateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.updateCluster({
    xAmzTarget: XAmzTargetUpdateCluster.AmazonEc2ContainerServiceV20141113UpdateCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.UpdateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .updateCluster({ xAmzTarget: XAmzTargetUpdateCluster.AmazonEc2ContainerServiceV20141113UpdateCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCluster](src/models/xamz-target-update-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.updateCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.UpdateClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.updateCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.UpdateClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContainerInstances

> Source: [ContainerInstances](src/resources/container-instances.ts)

<details>
<summary><code>deregisterContainerInstance(request: ContainerInstances.DeregisterContainerInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerInstances.DeregisterContainerInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters an Amazon ECS container instance from the specified cluster. This instance is no longer available to run tasks. If you intend to use the container instance for some other purpose after deregistration, we recommend that you stop all of the tasks running on the container instance before deregistration. That prevents any orphaned tasks from consuming resources. Deregistering a container instance removes the instance from a cluster, but it doesn't terminate the EC2 instance. If you are finished using the instance, be sure to terminate it in the Amazon EC2 console to stop billing. If you terminate a running container instance, Amazon ECS automatically deregisters the instance from your cluster (stopped container instances or instances with disconnected agents aren't automatically deregistered when terminated).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerInstances.deregisterContainerInstance({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi.AmazonEc2ContainerServiceV20141113DeregisterContainerInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerInstances.DeregisterContainerInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerInstances
  .deregisterContainerInstance({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi.AmazonEc2ContainerServiceV20141113DeregisterContainerInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceContainerInstancesApi](src/models/xamz-target-amazon-ec2-container-service-container-instances-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerInstances.deregisterContainerInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerInstances.DeregisterContainerInstanceError](src/resources/container-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerInstances.deregisterContainerInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerInstances.DeregisterContainerInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContainerInstances(request: ContainerInstances.DescribeContainerInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerInstances.DescribeContainerInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more container instances. Returns metadata about each container instance requested.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerInstances.describeContainerInstances({
    xAmzTarget:
      XAmzTargetDescribeContainerInstances.AmazonEc2ContainerServiceV20141113DescribeContainerInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerInstances.DescribeContainerInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerInstances
  .describeContainerInstances({
    xAmzTarget:
      XAmzTargetDescribeContainerInstances.AmazonEc2ContainerServiceV20141113DescribeContainerInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContainerInstances](src/models/xamz-target-describe-container-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerInstances.describeContainerInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerInstances.DescribeContainerInstancesError](src/resources/container-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerInstances.describeContainerInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerInstances.DescribeContainerInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContainerInstances(request: ContainerInstances.ListContainerInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerInstances.ListContainerInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of container instances in a specified cluster. You can filter the results of a ListContainerInstances operation with cluster query language statements inside the filter parameter. For more information, see Cluster Query Language in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerInstances.listContainerInstances({
    xAmzTarget: XAmzTargetListContainerInstances.AmazonEc2ContainerServiceV20141113ListContainerInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerInstances.ListContainerInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerInstances
  .listContainerInstances({
    xAmzTarget: XAmzTargetListContainerInstances.AmazonEc2ContainerServiceV20141113ListContainerInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContainerInstances](src/models/xamz-target-list-container-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerInstances.listContainerInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerInstances.ListContainerInstancesError](src/resources/container-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerInstances.listContainerInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerInstances.ListContainerInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerContainerInstance(request: ContainerInstances.RegisterContainerInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerInstances.RegisterContainerInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. Registers an EC2 instance into the specified cluster. This instance becomes available to place containers on.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerInstances.registerContainerInstance({
    xAmzTarget:
      XAmzTargetRegisterContainerInstance.AmazonEc2ContainerServiceV20141113RegisterContainerInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerInstances.RegisterContainerInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerInstances
  .registerContainerInstance({
    xAmzTarget:
      XAmzTargetRegisterContainerInstance.AmazonEc2ContainerServiceV20141113RegisterContainerInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterContainerInstance](src/models/xamz-target-register-container-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerInstances.registerContainerInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerInstances.RegisterContainerInstanceError](src/resources/container-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerInstances.registerContainerInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerInstances.RegisterContainerInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Daemon

> Source: [Daemon](src/resources/daemon.ts)

<details>
<summary><code>createDaemon(request: Daemon.CreateDaemonRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Daemon.CreateDaemonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new daemon in the specified cluster and capacity providers. A daemon deploys cross-cutting software agents such as security monitoring, telemetry, and logging independently across your Amazon ECS infrastructure. Amazon ECS deploys exactly one daemon task on each container instance of the specified capacity providers. When a container instance registers with the cluster, Amazon ECS automatically starts daemon tasks. Amazon ECS starts a daemon task before scheduling other tasks. Daemons are essential for instance health - if a daemon task stops, Amazon ECS automatically drains and replaces that container instance. ECS Managed Daemons is only supported for Amazon ECS Managed Instances Capacity Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemon.createDaemon({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceDaemonApi.AmazonEc2ContainerServiceV20141113CreateDaemon,
  });
} catch (err) {
  // TODO: Handle 'err' of type Daemon.CreateDaemonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemon
  .createDaemon({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceDaemonApi.AmazonEc2ContainerServiceV20141113CreateDaemon,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceDaemonApi](src/models/xamz-target-amazon-ec2-container-service-daemon-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemon.createDaemon(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Daemon.CreateDaemonError](src/resources/daemon.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemon.createDaemon(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Daemon.CreateDaemonError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDaemon(request: Daemon.DeleteDaemonRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Daemon.DeleteDaemonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified daemon. The daemon must be in an ACTIVE state to be deleted. Deleting a daemon stops all running daemon tasks on the associated container instances. Amazon ECS drains existing container instances and provisions new instances without the deleted daemon. Amazon ECS automatically launches replacement tasks for your Amazon ECS services. ECS Managed Daemons is only supported for Amazon ECS Managed Instances Capacity Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemon.deleteDaemon({
    xAmzTarget: XAmzTargetDeleteDaemon.AmazonEc2ContainerServiceV20141113DeleteDaemon,
  });
} catch (err) {
  // TODO: Handle 'err' of type Daemon.DeleteDaemonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemon
  .deleteDaemon({ xAmzTarget: XAmzTargetDeleteDaemon.AmazonEc2ContainerServiceV20141113DeleteDaemon })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDaemon](src/models/xamz-target-delete-daemon.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemon.deleteDaemon(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Daemon.DeleteDaemonError](src/resources/daemon.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemon.deleteDaemon(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Daemon.DeleteDaemonError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDaemon(request: Daemon.DescribeDaemonRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Daemon.DescribeDaemonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified daemon.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemon.describeDaemon({
    xAmzTarget: XAmzTargetDescribeDaemon.AmazonEc2ContainerServiceV20141113DescribeDaemon,
  });
} catch (err) {
  // TODO: Handle 'err' of type Daemon.DescribeDaemonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemon
  .describeDaemon({ xAmzTarget: XAmzTargetDescribeDaemon.AmazonEc2ContainerServiceV20141113DescribeDaemon })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDaemon](src/models/xamz-target-describe-daemon.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemon.describeDaemon(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Daemon.DescribeDaemonError](src/resources/daemon.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemon.describeDaemon(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Daemon.DescribeDaemonError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDaemons(request: Daemon.ListDaemonsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Daemon.ListDaemonsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of daemons. You can filter the results by cluster or capacity provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemon.listDaemons({
    xAmzTarget: XAmzTargetListDaemons.AmazonEc2ContainerServiceV20141113ListDaemons,
  });
} catch (err) {
  // TODO: Handle 'err' of type Daemon.ListDaemonsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemon
  .listDaemons({ xAmzTarget: XAmzTargetListDaemons.AmazonEc2ContainerServiceV20141113ListDaemons })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDaemons](src/models/xamz-target-list-daemons.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemon.listDaemons(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Daemon.ListDaemonsError](src/resources/daemon.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemon.listDaemons(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Daemon.ListDaemonsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDaemon(request: Daemon.UpdateDaemonRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Daemon.UpdateDaemonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified daemon. When you update a daemon, a new deployment is triggered that progressively rolls out the changes to the container instances associated with the daemon's capacity providers. For more information, see Daemon deployments in the Amazon Elastic Container Service Developer Guide. Amazon ECS drains existing container instances and provisions new instances with the updated daemon. Amazon ECS automatically launches replacement tasks for your services. Updating a daemon triggers a rolling deployment that drains and replaces container instances. Plan updates during maintenance windows to minimize impact on running services. ECS Managed Daemons is only supported for Amazon ECS Managed Instances Capacity Providers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemon.updateDaemon({
    xAmzTarget: XAmzTargetUpdateDaemon.AmazonEc2ContainerServiceV20141113UpdateDaemon,
  });
} catch (err) {
  // TODO: Handle 'err' of type Daemon.UpdateDaemonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemon
  .updateDaemon({ xAmzTarget: XAmzTargetUpdateDaemon.AmazonEc2ContainerServiceV20141113UpdateDaemon })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDaemon](src/models/xamz-target-update-daemon.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemon.updateDaemon(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Daemon.UpdateDaemonError](src/resources/daemon.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemon.updateDaemon(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Daemon.UpdateDaemonError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DaemonTaskDefinitionApi

> Source: [DaemonTaskDefinitionApi](src/resources/daemon-task-definition-api.ts)

<details>
<summary><code>deleteDaemonTaskDefinition(request: DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified daemon task definition. After a daemon task definition is deleted, no new daemons can be created using this definition. Existing daemons that reference the deleted daemon task definition continue to run. A daemon task definition must be in an ACTIVE state to be deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemonTaskDefinitionApi.deleteDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi.AmazonEc2ContainerServiceV20141113DeleteDaemonTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemonTaskDefinitionApi
  .deleteDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi.AmazonEc2ContainerServiceV20141113DeleteDaemonTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceDaemonTaskDefinitionApi](src/models/xamz-target-amazon-ec2-container-service-daemon-task-definition-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemonTaskDefinitionApi.deleteDaemonTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError](src/resources/daemon-task-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemonTaskDefinitionApi.deleteDaemonTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DaemonTaskDefinitionApi.DeleteDaemonTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDaemonTaskDefinition(request: DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a daemon task definition. You can specify a family and revision to find information about a specific daemon task definition, or you can simply specify the family to find the latest ACTIVE revision in that family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemonTaskDefinitionApi.describeDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetDescribeDaemonTaskDefinition.AmazonEc2ContainerServiceV20141113DescribeDaemonTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemonTaskDefinitionApi
  .describeDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetDescribeDaemonTaskDefinition.AmazonEc2ContainerServiceV20141113DescribeDaemonTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDaemonTaskDefinition](src/models/xamz-target-describe-daemon-task-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemonTaskDefinitionApi.describeDaemonTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError](src/resources/daemon-task-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemonTaskDefinitionApi.describeDaemonTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DaemonTaskDefinitionApi.DescribeDaemonTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDaemonTaskDefinitions(request: DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of daemon task definitions that are registered to your account. You can filter the results by family name, status, or both to find daemon task definitions that match your criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemonTaskDefinitionApi.listDaemonTaskDefinitions({
    xAmzTarget:
      XAmzTargetListDaemonTaskDefinitions.AmazonEc2ContainerServiceV20141113ListDaemonTaskDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemonTaskDefinitionApi
  .listDaemonTaskDefinitions({
    xAmzTarget:
      XAmzTargetListDaemonTaskDefinitions.AmazonEc2ContainerServiceV20141113ListDaemonTaskDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDaemonTaskDefinitions](src/models/xamz-target-list-daemon-task-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemonTaskDefinitionApi.listDaemonTaskDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError](src/resources/daemon-task-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemonTaskDefinitionApi.listDaemonTaskDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DaemonTaskDefinitionApi.ListDaemonTaskDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerDaemonTaskDefinition(request: DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a new daemon task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information, see Daemon task definitions in the Amazon Elastic Container Service Developer Guide. A daemon task definition is a template that describes the containers that form a daemon. Daemons deploy cross-cutting software agents such as security monitoring, telemetry, and logging across your Amazon ECS infrastructure. Each time you call RegisterDaemonTaskDefinition, a new revision of the daemon task definition is created. You can't modify a revision after you register it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.daemonTaskDefinitionApi.registerDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetRegisterDaemonTaskDefinition.AmazonEc2ContainerServiceV20141113RegisterDaemonTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.daemonTaskDefinitionApi
  .registerDaemonTaskDefinition({
    xAmzTarget:
      XAmzTargetRegisterDaemonTaskDefinition.AmazonEc2ContainerServiceV20141113RegisterDaemonTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterDaemonTaskDefinition](src/models/xamz-target-register-daemon-task-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.daemonTaskDefinitionApi.registerDaemonTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError](src/resources/daemon-task-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.daemonTaskDefinitionApi.registerDaemonTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DaemonTaskDefinitionApi.RegisterDaemonTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExpressGatewayService

> Source: [ExpressGatewayService](src/resources/express-gateway-service.ts)

<details>
<summary><code>createExpressGatewayService(request: ExpressGatewayService.CreateExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExpressGatewayService.CreateExpressGatewayServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Express service that simplifies deploying containerized web applications on Amazon ECS with managed Amazon Web Services infrastructure. This operation provisions and configures Application Load Balancers, target groups, security groups, and auto-scaling policies automatically. Specify a primary container configuration with your application image and basic settings. Amazon ECS creates the necessary Amazon Web Services resources for traffic distribution, health monitoring, network access control, and capacity management. Provide an execution role for task operations and an infrastructure role for managing Amazon Web Services resources on your behalf.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.expressGatewayService.createExpressGatewayService({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi.AmazonEc2ContainerServiceV20141113CreateExpressGatewayService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExpressGatewayService.CreateExpressGatewayServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.expressGatewayService
  .createExpressGatewayService({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi.AmazonEc2ContainerServiceV20141113CreateExpressGatewayService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceExpressGatewayServiceApi](src/models/xamz-target-amazon-ec2-container-service-express-gateway-service-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.expressGatewayService.createExpressGatewayService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExpressGatewayService.CreateExpressGatewayServiceError](src/resources/express-gateway-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.expressGatewayService.createExpressGatewayService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExpressGatewayService.CreateExpressGatewayServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteExpressGatewayService(request: ExpressGatewayService.DeleteExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExpressGatewayService.DeleteExpressGatewayServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Express service and removes all associated Amazon Web Services resources. This operation stops service tasks, removes the Application Load Balancer, target groups, security groups, auto-scaling policies, and other managed infrastructure components. The service enters a DRAINING state where existing tasks complete current requests without starting new tasks. After all tasks stop, the service and infrastructure are permanently removed. This operation cannot be reversed. Back up important data and verify the service is no longer needed before deletion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.expressGatewayService.deleteExpressGatewayService({
    xAmzTarget:
      XAmzTargetDeleteExpressGatewayService.AmazonEc2ContainerServiceV20141113DeleteExpressGatewayService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExpressGatewayService.DeleteExpressGatewayServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.expressGatewayService
  .deleteExpressGatewayService({
    xAmzTarget:
      XAmzTargetDeleteExpressGatewayService.AmazonEc2ContainerServiceV20141113DeleteExpressGatewayService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteExpressGatewayService](src/models/xamz-target-delete-express-gateway-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.expressGatewayService.deleteExpressGatewayService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExpressGatewayService.DeleteExpressGatewayServiceError](src/resources/express-gateway-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.expressGatewayService.deleteExpressGatewayService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExpressGatewayService.DeleteExpressGatewayServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeExpressGatewayService(request: ExpressGatewayService.DescribeExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExpressGatewayService.DescribeExpressGatewayServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about an Express service, including current status, configuration, managed infrastructure, and service revisions. Returns comprehensive service details, active service revisions, ingress paths with endpoints, and managed Amazon Web Services resource status including load balancers and auto-scaling policies. Use the include parameter to retrieve additional information such as resource tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.expressGatewayService.describeExpressGatewayService({
    xAmzTarget:
      XAmzTargetDescribeExpressGatewayService.AmazonEc2ContainerServiceV20141113DescribeExpressGatewayService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExpressGatewayService.DescribeExpressGatewayServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.expressGatewayService
  .describeExpressGatewayService({
    xAmzTarget:
      XAmzTargetDescribeExpressGatewayService.AmazonEc2ContainerServiceV20141113DescribeExpressGatewayService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExpressGatewayService](src/models/xamz-target-describe-express-gateway-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.expressGatewayService.describeExpressGatewayService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExpressGatewayService.DescribeExpressGatewayServiceError](src/resources/express-gateway-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.expressGatewayService.describeExpressGatewayService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExpressGatewayService.DescribeExpressGatewayServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateExpressGatewayService(request: ExpressGatewayService.UpdateExpressGatewayServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExpressGatewayService.UpdateExpressGatewayServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Express service configuration. Modifies container settings, resource allocation, auto-scaling configuration, and other service parameters without recreating the service. Amazon ECS creates a new service revision with updated configuration and performs a rolling deployment to replace existing tasks. The service remains available during updates, ensuring zero-downtime deployments. Some parameters like the infrastructure role cannot be modified after service creation and require creating a new service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.expressGatewayService.updateExpressGatewayService({
    xAmzTarget:
      XAmzTargetUpdateExpressGatewayService.AmazonEc2ContainerServiceV20141113UpdateExpressGatewayService,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExpressGatewayService.UpdateExpressGatewayServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.expressGatewayService
  .updateExpressGatewayService({
    xAmzTarget:
      XAmzTargetUpdateExpressGatewayService.AmazonEc2ContainerServiceV20141113UpdateExpressGatewayService,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateExpressGatewayService](src/models/xamz-target-update-express-gateway-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.expressGatewayService.updateExpressGatewayService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExpressGatewayService.UpdateExpressGatewayServiceError](src/resources/express-gateway-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.expressGatewayService.updateExpressGatewayService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExpressGatewayService.UpdateExpressGatewayServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GatewayApi

> Source: [GatewayApi](src/resources/gateway-api.ts)

<details>
<summary><code>associateGatewayWithCluster(request: GatewayApi.AssociateGatewayWithClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.AssociateGatewayWithClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a gateway with an Amazon ECS cluster. After a cluster is associated with a gateway, services in that cluster can use the gateway for ingress. No changes take effect until you update a service in the cluster to use the gateway. A single cluster can be associated with up to 5 gateways.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.associateGatewayWithCluster({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceGatewayApi.AmazonEc2ContainerServiceV20141113AssociateGatewayWithCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.AssociateGatewayWithClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .associateGatewayWithCluster({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceGatewayApi.AmazonEc2ContainerServiceV20141113AssociateGatewayWithCluster,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceGatewayApi](src/models/xamz-target-amazon-ec2-container-service-gateway-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.associateGatewayWithCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.AssociateGatewayWithClusterError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.associateGatewayWithCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.AssociateGatewayWithClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGateway(request: GatewayApi.CreateGatewayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.CreateGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a gateway. A gateway defines and dynamically manages ingress paths for your Amazon ECS services, handling traffic routing and infrastructure across multiple services while optimizing infrastructure usage. CreateGateway is a synchronous operation and the gateway is returned with a status of ACTIVE. The load balancers and other infrastructure that a gateway manages aren't created until a service in an associated cluster begins using the gateway. To use this operation, you must have the iam:PassRole permission for the infrastructure role that you specify in infrastructureRoleArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.createGateway({
    xAmzTarget: XAmzTargetCreateGateway.AmazonEc2ContainerServiceV20141113CreateGateway,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.CreateGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .createGateway({ xAmzTarget: XAmzTargetCreateGateway.AmazonEc2ContainerServiceV20141113CreateGateway })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGateway](src/models/xamz-target-create-gateway.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.createGateway(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.CreateGatewayError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.createGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.CreateGatewayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGateway(request: GatewayApi.DeleteGatewayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.DeleteGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a gateway. Before you can delete a gateway, deletion protection must be disabled and the gateway must not have any cluster associations that are in the ACTIVE or DISASSOCIATING state. If associations exist, the operation fails; disassociate all clusters first. DeleteGateway is a synchronous operation. After you delete a gateway, subsequent requests for it return a GatewayNotFoundException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.deleteGateway({
    xAmzTarget: XAmzTargetDeleteGateway.AmazonEc2ContainerServiceV20141113DeleteGateway,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.DeleteGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .deleteGateway({ xAmzTarget: XAmzTargetDeleteGateway.AmazonEc2ContainerServiceV20141113DeleteGateway })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGateway](src/models/xamz-target-delete-gateway.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.deleteGateway(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.DeleteGatewayError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.deleteGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.DeleteGatewayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGateway(request: GatewayApi.DescribeGatewayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.DescribeGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a gateway, including its configuration, status, and the type-specific infrastructure settings that it uses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.describeGateway({
    xAmzTarget: XAmzTargetDescribeGateway.AmazonEc2ContainerServiceV20141113DescribeGateway,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.DescribeGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .describeGateway({
    xAmzTarget: XAmzTargetDescribeGateway.AmazonEc2ContainerServiceV20141113DescribeGateway,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGateway](src/models/xamz-target-describe-gateway.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.describeGateway(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.DescribeGatewayError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.describeGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.DescribeGatewayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateGatewayFromCluster(request: GatewayApi.DisassociateGatewayFromClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.DisassociateGatewayFromClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between a gateway and an Amazon ECS cluster. The association remains in the DISASSOCIATING state until you remove all of the gateway routes for the cluster by updating the associated services. You can use ListGatewayRoutes with a cluster filter to determine which routes are preventing disassociation. No infrastructure changes are made until the affected services are updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.disassociateGatewayFromCluster({
    xAmzTarget:
      XAmzTargetDisassociateGatewayFromCluster.AmazonEc2ContainerServiceV20141113DisassociateGatewayFromCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.DisassociateGatewayFromClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .disassociateGatewayFromCluster({
    xAmzTarget:
      XAmzTargetDisassociateGatewayFromCluster.AmazonEc2ContainerServiceV20141113DisassociateGatewayFromCluster,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateGatewayFromCluster](src/models/xamz-target-disassociate-gateway-from-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.disassociateGatewayFromCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.DisassociateGatewayFromClusterError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.disassociateGatewayFromCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.DisassociateGatewayFromClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGateways(request: GatewayApi.ListGatewaysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.ListGatewaysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of gateways in your account. You can filter the results by gateway name and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.listGateways({
    xAmzTarget: XAmzTargetListGateways.AmazonEc2ContainerServiceV20141113ListGateways,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.ListGatewaysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .listGateways({ xAmzTarget: XAmzTargetListGateways.AmazonEc2ContainerServiceV20141113ListGateways })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGateways](src/models/xamz-target-list-gateways.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.listGateways(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.ListGatewaysError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.listGateways(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.ListGatewaysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGateway(request: GatewayApi.UpdateGatewayRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GatewayApi.UpdateGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the configuration of a gateway. You can change only the properties that can be applied without interrupting traffic, and the configuration variant that you provide must match the gateway's type. UpdateGateway is an asynchronous operation: the changes are applied to each load balancer the gateway manages, and the gateway reports a status of UPDATE_IN_PROGRESS until the update completes. If Amazon ECS can't update one or more resources, it makes a best effort to update the rest and the gateway status changes to UPDATE_FAILED. Use DescribeGateway to inspect the gateway's statusReason and failures list, which gives the ARN of each load balancer that was not updated and the operation, error code, and message for each failure. If you specify infrastructureRoleArn, you must have the iam:PassRole permission for that role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.gatewayApi.updateGateway({
    xAmzTarget: XAmzTargetUpdateGateway.AmazonEc2ContainerServiceV20141113UpdateGateway,
  });
} catch (err) {
  // TODO: Handle 'err' of type GatewayApi.UpdateGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gatewayApi
  .updateGateway({ xAmzTarget: XAmzTargetUpdateGateway.AmazonEc2ContainerServiceV20141113UpdateGateway })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGateway](src/models/xamz-target-update-gateway.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gatewayApi.updateGateway(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GatewayApi.UpdateGatewayError](src/resources/gateway-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gatewayApi.updateGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GatewayApi.UpdateGatewayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>continueServiceDeployment(request: Operations.ContinueServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ContinueServiceDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Continues or rolls back an Amazon ECS service deployment that is paused at a lifecycle hook. When a service deployment reaches a lifecycle stage that has a PAUSE hook configured, the deployment pauses and waits for an explicit action. Use this API to either continue the deployment to the next stage or roll back to the previous service revision. To find the hookId of the paused hook, call DescribeServiceDeployments and inspect the lifecycleHookDetails field. For more information, see Continuing Amazon ECS service deployments in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.continueServiceDeployment({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceOperationsApi.AmazonEc2ContainerServiceV20141113ContinueServiceDeployment,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ContinueServiceDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .continueServiceDeployment({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceOperationsApi.AmazonEc2ContainerServiceV20141113ContinueServiceDeployment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceOperationsApi](src/models/xamz-target-amazon-ec2-container-service-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.continueServiceDeployment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ContinueServiceDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.continueServiceDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ContinueServiceDeploymentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDaemonDeployments(request: Operations.DescribeDaemonDeploymentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDaemonDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your daemon deployments. A daemon deployment orchestrates the progressive rollout of daemon task updates across container instances managed by the daemon's capacity providers. Each deployment includes circuit breaker and alarm-based rollback capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDaemonDeployments({
    xAmzTarget:
      XAmzTargetDescribeDaemonDeployments.AmazonEc2ContainerServiceV20141113DescribeDaemonDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDaemonDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDaemonDeployments({
    xAmzTarget:
      XAmzTargetDescribeDaemonDeployments.AmazonEc2ContainerServiceV20141113DescribeDaemonDeployments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDaemonDeployments](src/models/xamz-target-describe-daemon-deployments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDaemonDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDaemonDeploymentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDaemonDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDaemonDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDaemonRevisions(request: Operations.DescribeDaemonRevisionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDaemonRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your daemon revisions. A daemon revision is a snapshot of a daemon's configuration at the time a deployment was initiated. It captures the daemon task definition, container images, tag propagation, and execute command settings. Daemon revisions are immutable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDaemonRevisions({
    xAmzTarget: XAmzTargetDescribeDaemonRevisions.AmazonEc2ContainerServiceV20141113DescribeDaemonRevisions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDaemonRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDaemonRevisions({
    xAmzTarget: XAmzTargetDescribeDaemonRevisions.AmazonEc2ContainerServiceV20141113DescribeDaemonRevisions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDaemonRevisions](src/models/xamz-target-describe-daemon-revisions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDaemonRevisions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDaemonRevisionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDaemonRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDaemonRevisionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGatewayResources(request: Operations.DescribeGatewayResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeGatewayResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the infrastructure that a gateway has created and manages, so that you can follow the traffic path from top-level shared resources, such as load balancers, to the service-specific resources represented as gateway routes. Responses include only the Amazon Resource Names (ARNs) of gateway-managed infrastructure. For the current state of a resource, describe it with the corresponding Amazon Web Services service (Elastic Load Balancing, Amazon EC2, or Amazon Web Services Certificate Manager). The results are paginated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeGatewayResources({
    xAmzTarget: XAmzTargetDescribeGatewayResources.AmazonEc2ContainerServiceV20141113DescribeGatewayResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeGatewayResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeGatewayResources({
    xAmzTarget: XAmzTargetDescribeGatewayResources.AmazonEc2ContainerServiceV20141113DescribeGatewayResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGatewayResources](src/models/xamz-target-describe-gateway-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeGatewayResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeGatewayResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeGatewayResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeGatewayResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGatewayRoute(request: Operations.DescribeGatewayRouteRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeGatewayRouteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a gateway route, including its status, the service it routes traffic to, and the service-specific infrastructure, such as target groups and listener rules, that the gateway manages for it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeGatewayRoute({
    xAmzTarget: XAmzTargetDescribeGatewayRoute.AmazonEc2ContainerServiceV20141113DescribeGatewayRoute,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeGatewayRouteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeGatewayRoute({
    xAmzTarget: XAmzTargetDescribeGatewayRoute.AmazonEc2ContainerServiceV20141113DescribeGatewayRoute,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGatewayRoute](src/models/xamz-target-describe-gateway-route.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeGatewayRoute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeGatewayRouteError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeGatewayRoute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeGatewayRouteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeServiceRevisions(request: Operations.DescribeServiceRevisionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeServiceRevisionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more service revisions. A service revision is a version of the service that includes the values for the Amazon ECS resources (for example, task definition) and the environment resources (for example, load balancers, subnets, and security groups). For more information, see Amazon ECS service revisions. You can't describe a service revision that was created before October 25, 2024.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeServiceRevisions({
    xAmzTarget: XAmzTargetDescribeServiceRevisions.AmazonEc2ContainerServiceV20141113DescribeServiceRevisions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeServiceRevisionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeServiceRevisions({
    xAmzTarget: XAmzTargetDescribeServiceRevisions.AmazonEc2ContainerServiceV20141113DescribeServiceRevisions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeServiceRevisions](src/models/xamz-target-describe-service-revisions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeServiceRevisions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeServiceRevisionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeServiceRevisions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeServiceRevisionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>discoverPollEndpoint(request: Operations.DiscoverPollEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DiscoverPollEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. Returns an endpoint for the Amazon ECS agent to poll for updates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.discoverPollEndpoint({
    xAmzTarget: XAmzTargetDiscoverPollEndpoint.AmazonEc2ContainerServiceV20141113DiscoverPollEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DiscoverPollEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .discoverPollEndpoint({
    xAmzTarget: XAmzTargetDiscoverPollEndpoint.AmazonEc2ContainerServiceV20141113DiscoverPollEndpoint,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDiscoverPollEndpoint](src/models/xamz-target-discover-poll-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.discoverPollEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DiscoverPollEndpointError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.discoverPollEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DiscoverPollEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeCommand(request: Operations.ExecuteCommandRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExecuteCommandError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs a command remotely on a container within a task. If you use a condition key in your IAM policy to refine the conditions for the policy statement, for example limit the actions to a specific cluster, you receive an AccessDeniedException when there is a mismatch between the condition key value and the corresponding parameter value. For information about required permissions and considerations, see Using Amazon ECS Exec for debugging in the Amazon ECS Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.executeCommand({
    xAmzTarget: XAmzTargetExecuteCommand.AmazonEc2ContainerServiceV20141113ExecuteCommand,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExecuteCommandError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .executeCommand({ xAmzTarget: XAmzTargetExecuteCommand.AmazonEc2ContainerServiceV20141113ExecuteCommand })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteCommand](src/models/xamz-target-execute-command.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.executeCommand(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExecuteCommandError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.executeCommand(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExecuteCommandError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaskProtection(request: Operations.GetTaskProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTaskProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the protection status of tasks in an Amazon ECS service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTaskProtection({
    xAmzTarget: XAmzTargetGetTaskProtection.AmazonEc2ContainerServiceV20141113GetTaskProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTaskProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTaskProtection({
    xAmzTarget: XAmzTargetGetTaskProtection.AmazonEc2ContainerServiceV20141113GetTaskProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTaskProtection](src/models/xamz-target-get-task-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTaskProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTaskProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTaskProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTaskProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDaemonDeployments(request: Operations.ListDaemonDeploymentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListDaemonDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of daemon deployments for a specified daemon. You can filter the results by status or creation time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listDaemonDeployments({
    xAmzTarget: XAmzTargetListDaemonDeployments.AmazonEc2ContainerServiceV20141113ListDaemonDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDaemonDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDaemonDeployments({
    xAmzTarget: XAmzTargetListDaemonDeployments.AmazonEc2ContainerServiceV20141113ListDaemonDeployments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDaemonDeployments](src/models/xamz-target-list-daemon-deployments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDaemonDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListDaemonDeploymentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDaemonDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListDaemonDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGatewayClusterAssociations(request: Operations.ListGatewayClusterAssociationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListGatewayClusterAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the associations between gateways and clusters. You can filter the results by gateway, cluster, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listGatewayClusterAssociations({
    xAmzTarget:
      XAmzTargetListGatewayClusterAssociations.AmazonEc2ContainerServiceV20141113ListGatewayClusterAssociations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGatewayClusterAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listGatewayClusterAssociations({
    xAmzTarget:
      XAmzTargetListGatewayClusterAssociations.AmazonEc2ContainerServiceV20141113ListGatewayClusterAssociations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGatewayClusterAssociations](src/models/xamz-target-list-gateway-cluster-associations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGatewayClusterAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListGatewayClusterAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGatewayClusterAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListGatewayClusterAssociationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGatewayRoutes(request: Operations.ListGatewayRoutesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListGatewayRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of gateway routes. A gateway route represents the association between a service and a gateway and the service-specific infrastructure the gateway manages for it. You can filter the results by gateway, cluster, service, container port name, and status. The results are paginated. We recommend that you use pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listGatewayRoutes({
    xAmzTarget: XAmzTargetListGatewayRoutes.AmazonEc2ContainerServiceV20141113ListGatewayRoutes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGatewayRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listGatewayRoutes({
    xAmzTarget: XAmzTargetListGatewayRoutes.AmazonEc2ContainerServiceV20141113ListGatewayRoutes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGatewayRoutes](src/models/xamz-target-list-gateway-routes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGatewayRoutes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListGatewayRoutesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGatewayRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListGatewayRoutesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServicesByNamespace(request: Operations.ListServicesByNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListServicesByNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, ListServices can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use ListServices. For more information, see Service Connect in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listServicesByNamespace({
    xAmzTarget: XAmzTargetListServicesByNamespace.AmazonEc2ContainerServiceV20141113ListServicesByNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServicesByNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServicesByNamespace({
    xAmzTarget: XAmzTargetListServicesByNamespace.AmazonEc2ContainerServiceV20141113ListServicesByNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListServicesByNamespace](src/models/xamz-target-list-services-by-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServicesByNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListServicesByNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServicesByNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListServicesByNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource2(request: Operations.ListTagsForResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an Amazon ECS resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource2({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource2({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResource2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTaskDefinitionFamilies(request: Operations.ListTaskDefinitionFamiliesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTaskDefinitionFamiliesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any ACTIVE task definition revisions. You can filter out task definition families that don't contain any ACTIVE task definition revisions by setting the status parameter to ACTIVE. You can also filter the results with the familyPrefix parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTaskDefinitionFamilies({
    xAmzTarget:
      XAmzTargetListTaskDefinitionFamilies.AmazonEc2ContainerServiceV20141113ListTaskDefinitionFamilies,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTaskDefinitionFamiliesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTaskDefinitionFamilies({
    xAmzTarget:
      XAmzTargetListTaskDefinitionFamilies.AmazonEc2ContainerServiceV20141113ListTaskDefinitionFamilies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTaskDefinitionFamilies](src/models/xamz-target-list-task-definition-families.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTaskDefinitionFamilies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTaskDefinitionFamiliesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTaskDefinitionFamilies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTaskDefinitionFamiliesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountSettingDefault(request: Operations.PutAccountSettingDefaultRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutAccountSettingDefaultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putAccountSettingDefault({
    xAmzTarget: XAmzTargetPutAccountSettingDefault.AmazonEc2ContainerServiceV20141113PutAccountSettingDefault,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAccountSettingDefaultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putAccountSettingDefault({
    xAmzTarget: XAmzTargetPutAccountSettingDefault.AmazonEc2ContainerServiceV20141113PutAccountSettingDefault,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAccountSettingDefault](src/models/xamz-target-put-account-setting-default.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAccountSettingDefault(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutAccountSettingDefaultError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAccountSettingDefault(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutAccountSettingDefaultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putClusterCapacityProviders(request: Operations.PutClusterCapacityProvidersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutClusterCapacityProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the available capacity providers and the default capacity provider strategy for a cluster. You must specify both the available capacity providers and a default capacity provider strategy for the cluster. If the specified cluster has existing capacity providers associated with it, you must specify all existing capacity providers in addition to any new ones you want to add. Any existing capacity providers that are associated with a cluster that are omitted from a PutClusterCapacityProviders API call will be disassociated with the cluster. You can only disassociate an existing capacity provider from a cluster if it's not being used by any existing tasks. When creating a service or running a task on a cluster, if no capacity provider or launch type is specified, then the cluster's default capacity provider strategy is used. We recommend that you define a default capacity provider strategy for your cluster. However, you must specify an empty array ([]) to bypass defining a default strategy. Amazon ECS Managed Instances doesn't support this, because when you create a capacity provider with Amazon ECS Managed Instances, it becomes available only within the specified cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putClusterCapacityProviders({
    xAmzTarget:
      XAmzTargetPutClusterCapacityProviders.AmazonEc2ContainerServiceV20141113PutClusterCapacityProviders,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutClusterCapacityProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putClusterCapacityProviders({
    xAmzTarget:
      XAmzTargetPutClusterCapacityProviders.AmazonEc2ContainerServiceV20141113PutClusterCapacityProviders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutClusterCapacityProviders](src/models/xamz-target-put-cluster-capacity-providers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putClusterCapacityProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutClusterCapacityProvidersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putClusterCapacityProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutClusterCapacityProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitAttachmentStateChanges(request: Operations.SubmitAttachmentStateChangesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SubmitAttachmentStateChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. Sent to acknowledge that an attachment changed states.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.submitAttachmentStateChanges({
    xAmzTarget:
      XAmzTargetSubmitAttachmentStateChanges.AmazonEc2ContainerServiceV20141113SubmitAttachmentStateChanges,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubmitAttachmentStateChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .submitAttachmentStateChanges({
    xAmzTarget:
      XAmzTargetSubmitAttachmentStateChanges.AmazonEc2ContainerServiceV20141113SubmitAttachmentStateChanges,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSubmitAttachmentStateChanges](src/models/xamz-target-submit-attachment-state-changes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.submitAttachmentStateChanges(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SubmitAttachmentStateChangesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.submitAttachmentStateChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SubmitAttachmentStateChangesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitContainerStateChange(request: Operations.SubmitContainerStateChangeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SubmitContainerStateChangeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. Sent to acknowledge that a container changed states.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.submitContainerStateChange({
    xAmzTarget:
      XAmzTargetSubmitContainerStateChange.AmazonEc2ContainerServiceV20141113SubmitContainerStateChange,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubmitContainerStateChangeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .submitContainerStateChange({
    xAmzTarget:
      XAmzTargetSubmitContainerStateChange.AmazonEc2ContainerServiceV20141113SubmitContainerStateChange,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSubmitContainerStateChange](src/models/xamz-target-submit-container-state-change.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.submitContainerStateChange(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SubmitContainerStateChangeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.submitContainerStateChange(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SubmitContainerStateChangeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitTaskStateChange(request: Operations.SubmitTaskStateChangeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SubmitTaskStateChangeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent. Sent to acknowledge that a task changed states.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.submitTaskStateChange({
    xAmzTarget: XAmzTargetSubmitTaskStateChange.AmazonEc2ContainerServiceV20141113SubmitTaskStateChange,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubmitTaskStateChangeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .submitTaskStateChange({
    xAmzTarget: XAmzTargetSubmitTaskStateChange.AmazonEc2ContainerServiceV20141113SubmitTaskStateChange,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSubmitTaskStateChange](src/models/xamz-target-submit-task-state-change.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.submitTaskStateChange(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SubmitTaskStateChangeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.submitTaskStateChange(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SubmitTaskStateChangeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: Operations.TagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource2({
    xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource2({ xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResource2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: Operations.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource2({
    xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource2({ xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResource2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClusterSettings(request: Operations.UpdateClusterSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateClusterSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the settings to use for a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateClusterSettings({
    xAmzTarget: XAmzTargetUpdateClusterSettings.AmazonEc2ContainerServiceV20141113UpdateClusterSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateClusterSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateClusterSettings({
    xAmzTarget: XAmzTargetUpdateClusterSettings.AmazonEc2ContainerServiceV20141113UpdateClusterSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateClusterSettings](src/models/xamz-target-update-cluster-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateClusterSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateClusterSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateClusterSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateClusterSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerAgent(request: Operations.UpdateContainerAgentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateContainerAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn't interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system. The UpdateContainerAgent API isn't supported for container instances using the Amazon ECS-optimized Amazon Linux 2 (arm64) AMI. To update the container agent, you can update the ecs-init package. This updates the agent. For more information, see Updating the Amazon ECS container agent in the Amazon Elastic Container Service Developer Guide. Agent updates with the UpdateContainerAgent API operation do not apply to Windows container instances. We recommend that you launch new container instances to update the agent version in your Windows clusters. The UpdateContainerAgent API requires an Amazon ECS-optimized AMI or Amazon Linux AMI with the ecs-init service installed and running. For help updating the Amazon ECS container agent on other operating systems, see Manually updating the Amazon ECS container agent in the Amazon Elastic Container S

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateContainerAgent({
    xAmzTarget: XAmzTargetUpdateContainerAgent.AmazonEc2ContainerServiceV20141113UpdateContainerAgent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateContainerAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateContainerAgent({
    xAmzTarget: XAmzTargetUpdateContainerAgent.AmazonEc2ContainerServiceV20141113UpdateContainerAgent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerAgent](src/models/xamz-target-update-container-agent.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateContainerAgent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateContainerAgentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateContainerAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateContainerAgentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerInstancesState(request: Operations.UpdateContainerInstancesStateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateContainerInstancesStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the status of an Amazon ECS container instance. Once a container instance has reached an ACTIVE state, you can change the status of a container instance to DRAINING to manually remove an instance from a cluster, for example to perform system updates, update the Docker daemon, or scale down the cluster size. A container instance can't be changed to DRAINING until it has reached an ACTIVE status. If the instance is in any other status, an error will be received. When you set a container instance to DRAINING, Amazon ECS prevents new tasks from being scheduled for placement on the container instance and replacement service tasks are started on other container instances in the cluster if the resources are available. Service tasks on the container instance that are in the PENDING state are stopped immediately. Service tasks on the container instance that are in the RUNNING state are stopped and replaced according to the service's deployment configuration parameters, minimumHealthyPercent and maximumPercent. You can change the deployment configuration of your service using UpdateService. If minimumHealthyPercent is below 100%, the scheduler can ignore desiredCount temporarily dur

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateContainerInstancesState({
    xAmzTarget:
      XAmzTargetUpdateContainerInstancesState.AmazonEc2ContainerServiceV20141113UpdateContainerInstancesState,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateContainerInstancesStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateContainerInstancesState({
    xAmzTarget:
      XAmzTargetUpdateContainerInstancesState.AmazonEc2ContainerServiceV20141113UpdateContainerInstancesState,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerInstancesState](src/models/xamz-target-update-container-instances-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateContainerInstancesState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateContainerInstancesStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateContainerInstancesState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateContainerInstancesStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServicePrimaryTaskSet(request: Operations.UpdateServicePrimaryTaskSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateServicePrimaryTaskSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateServicePrimaryTaskSet({
    xAmzTarget:
      XAmzTargetUpdateServicePrimaryTaskSet.AmazonEc2ContainerServiceV20141113UpdateServicePrimaryTaskSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateServicePrimaryTaskSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateServicePrimaryTaskSet({
    xAmzTarget:
      XAmzTargetUpdateServicePrimaryTaskSet.AmazonEc2ContainerServiceV20141113UpdateServicePrimaryTaskSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateServicePrimaryTaskSet](src/models/xamz-target-update-service-primary-task-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateServicePrimaryTaskSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateServicePrimaryTaskSetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateServicePrimaryTaskSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateServicePrimaryTaskSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTaskProtection(request: Operations.UpdateTaskProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateTaskProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the protection status of a task. You can set protectionEnabled to true to protect your task from termination during scale-in events from Service Autoscaling or deployments. Task-protection, by default, expires after 2 hours at which point Amazon ECS clears the protectionEnabled property making the task eligible for termination by a subsequent scale-in event. You can specify a custom expiration period for task protection from 1 minute to up to 2,880 minutes (48 hours). To specify the custom expiration period, set the expiresInMinutes property. The expiresInMinutes property is always reset when you invoke this operation for a task that already has protectionEnabled set to true. You can keep extending the protection expiration period of a task by invoking this operation repeatedly. To learn more about Amazon ECS task protection, see Task scale-in protection in the Amazon Elastic Container Service Developer Guide . This operation is only supported for tasks belonging to an Amazon ECS service. Invoking this operation for a standalone task will result in an TASK_NOT_VALID failure. For more information, see API failure reasons. If you prefer to set task protection from within the 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateTaskProtection({
    xAmzTarget: XAmzTargetUpdateTaskProtection.AmazonEc2ContainerServiceV20141113UpdateTaskProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateTaskProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateTaskProtection({
    xAmzTarget: XAmzTargetUpdateTaskProtection.AmazonEc2ContainerServiceV20141113UpdateTaskProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTaskProtection](src/models/xamz-target-update-task-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateTaskProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateTaskProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateTaskProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateTaskProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServiceDeploymentApi

> Source: [ServiceDeploymentApi](src/resources/service-deployment-api.ts)

<details>
<summary><code>describeServiceDeployments(request: ServiceDeploymentApi.DescribeServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceDeploymentApi.DescribeServiceDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your service deployments. A service deployment happens when you release a software update for the service. For more information, see View service history using Amazon ECS service deployments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceDeploymentApi.describeServiceDeployments({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi.AmazonEc2ContainerServiceV20141113DescribeServiceDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceDeploymentApi.DescribeServiceDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceDeploymentApi
  .describeServiceDeployments({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi.AmazonEc2ContainerServiceV20141113DescribeServiceDeployments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceServiceDeploymentApi](src/models/xamz-target-amazon-ec2-container-service-service-deployment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceDeploymentApi.describeServiceDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceDeploymentApi.DescribeServiceDeploymentsError](src/resources/service-deployment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceDeploymentApi.describeServiceDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceDeploymentApi.DescribeServiceDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceDeployments(request: ServiceDeploymentApi.ListServiceDeploymentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceDeploymentApi.ListServiceDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation lists all the service deployments that meet the specified filter criteria. A service deployment happens when you release a software update for the service. You route traffic from the running service revisions to the new service revison and control the number of running tasks. This API returns the values that you use for the request parameters in DescribeServiceRevisions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceDeploymentApi.listServiceDeployments({
    xAmzTarget: XAmzTargetListServiceDeployments.AmazonEc2ContainerServiceV20141113ListServiceDeployments,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceDeploymentApi.ListServiceDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceDeploymentApi
  .listServiceDeployments({
    xAmzTarget: XAmzTargetListServiceDeployments.AmazonEc2ContainerServiceV20141113ListServiceDeployments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListServiceDeployments](src/models/xamz-target-list-service-deployments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceDeploymentApi.listServiceDeployments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceDeploymentApi.ListServiceDeploymentsError](src/resources/service-deployment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceDeploymentApi.listServiceDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceDeploymentApi.ListServiceDeploymentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopServiceDeployment(request: ServiceDeploymentApi.StopServiceDeploymentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceDeploymentApi.StopServiceDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an ongoing service deployment. The following stop types are avaiable: ROLLBACK - This option rolls back the service deployment to the previous service revision. You can use this option even if you didn't configure the service deployment for the rollback option. For more information, see Stopping Amazon ECS service deployments in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceDeploymentApi.stopServiceDeployment({
    xAmzTarget: XAmzTargetStopServiceDeployment.AmazonEc2ContainerServiceV20141113StopServiceDeployment,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceDeploymentApi.StopServiceDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceDeploymentApi
  .stopServiceDeployment({
    xAmzTarget: XAmzTargetStopServiceDeployment.AmazonEc2ContainerServiceV20141113StopServiceDeployment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopServiceDeployment](src/models/xamz-target-stop-service-deployment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceDeploymentApi.stopServiceDeployment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceDeploymentApi.StopServiceDeploymentError](src/resources/service-deployment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceDeploymentApi.stopServiceDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceDeploymentApi.StopServiceDeploymentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TaskDefinitions

> Source: [TaskDefinitions](src/resources/task-definitions.ts)

<details>
<summary><code>deleteTaskDefinitions(request: TaskDefinitions.DeleteTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.DeleteTaskDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more task definitions. You must deregister a task definition revision before you delete it. For more information, see DeregisterTaskDefinition. When you delete a task definition revision, it is immediately transitions from the INACTIVE to DELETE_IN_PROGRESS. Existing tasks and services that reference a DELETE_IN_PROGRESS task definition revision continue to run without disruption. Existing services that reference a DELETE_IN_PROGRESS task definition revision can still scale up or down by modifying the service's desired count. You can't use a DELETE_IN_PROGRESS task definition revision to run new tasks or create new services. You also can't update an existing service to reference a DELETE_IN_PROGRESS task definition revision. A task definition revision will stay in DELETE_IN_PROGRESS status until all the associated tasks and services have been terminated. When you delete all INACTIVE task definition revisions, the task definition name is not displayed in the console and not returned in the API. If a task definition revisions are in the DELETE_IN_PROGRESS state, the task definition name is displayed in the console and returned in the API. The task definition name is re

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.deleteTaskDefinitions({
    xAmzTarget: XAmzTargetDeleteTaskDefinitions.AmazonEc2ContainerServiceV20141113DeleteTaskDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.DeleteTaskDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .deleteTaskDefinitions({
    xAmzTarget: XAmzTargetDeleteTaskDefinitions.AmazonEc2ContainerServiceV20141113DeleteTaskDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTaskDefinitions](src/models/xamz-target-delete-task-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.deleteTaskDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.DeleteTaskDefinitionsError](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.deleteTaskDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.DeleteTaskDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterTaskDefinition(request: TaskDefinitions.DeregisterTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.DeregisterTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters the specified task definition by family and revision. Upon deregistration, the task definition is marked as INACTIVE. Existing tasks and services that reference an INACTIVE task definition continue to run without disruption. Existing services that reference an INACTIVE task definition can still scale up or down by modifying the service's desired count. If you want to delete a task definition revision, you must first deregister the task definition revision. You can't use an INACTIVE task definition to run new tasks or create new services, and you can't update an existing service to reference an INACTIVE task definition. However, there may be up to a 10-minute window following deregistration where these restrictions have not yet taken effect. At this time, INACTIVE task definitions remain discoverable in your account indefinitely. However, this behavior is subject to change in the future. We don't recommend that you rely on INACTIVE task definitions persisting beyond the lifecycle of any associated tasks and services. You must deregister a task definition revision before you delete it. For more information, see DeleteTaskDefinitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.deregisterTaskDefinition({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi.AmazonEc2ContainerServiceV20141113DeregisterTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.DeregisterTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .deregisterTaskDefinition({
    xAmzTarget:
      XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi.AmazonEc2ContainerServiceV20141113DeregisterTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceTaskDefinitionsApi](src/models/xamz-target-amazon-ec2-container-service-task-definitions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.deregisterTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.DeregisterTaskDefinitionError](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.deregisterTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.DeregisterTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTaskDefinition(request: TaskDefinitions.DescribeTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.DescribeTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a task definition. You can specify a family and revision to find information about a specific task definition, or you can simply specify the family to find the latest ACTIVE revision in that family. You can only describe INACTIVE task definitions while an active task or service references them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.describeTaskDefinition({
    xAmzTarget: XAmzTargetDescribeTaskDefinition.AmazonEc2ContainerServiceV20141113DescribeTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.DescribeTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .describeTaskDefinition({
    xAmzTarget: XAmzTargetDescribeTaskDefinition.AmazonEc2ContainerServiceV20141113DescribeTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTaskDefinition](src/models/xamz-target-describe-task-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.describeTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.DescribeTaskDefinitionError](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.describeTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.DescribeTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource3(request: TaskDefinitions.ListTagsForResource3Request, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.ListTagsForResource3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an Amazon ECS resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.listTagsForResource3({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.ListTagsForResource3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .listTagsForResource3({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.listTagsForResource3(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.ListTagsForResource3Error](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.listTagsForResource3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.ListTagsForResource3Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTaskDefinitionFamilies2(request: TaskDefinitions.ListTaskDefinitionFamilies2Request, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.ListTaskDefinitionFamilies2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any ACTIVE task definition revisions. You can filter out task definition families that don't contain any ACTIVE task definition revisions by setting the status parameter to ACTIVE. You can also filter the results with the familyPrefix parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.listTaskDefinitionFamilies2({
    xAmzTarget:
      XAmzTargetListTaskDefinitionFamilies.AmazonEc2ContainerServiceV20141113ListTaskDefinitionFamilies,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.ListTaskDefinitionFamilies2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .listTaskDefinitionFamilies2({
    xAmzTarget:
      XAmzTargetListTaskDefinitionFamilies.AmazonEc2ContainerServiceV20141113ListTaskDefinitionFamilies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTaskDefinitionFamilies](src/models/xamz-target-list-task-definition-families.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.listTaskDefinitionFamilies2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.ListTaskDefinitionFamilies2Error](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.listTaskDefinitionFamilies2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.ListTaskDefinitionFamilies2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTaskDefinitions(request: TaskDefinitions.ListTaskDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.ListTaskDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of task definitions that are registered to your account. You can filter the results by family name with the familyPrefix parameter or by status with the status parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.listTaskDefinitions({
    xAmzTarget: XAmzTargetListTaskDefinitions.AmazonEc2ContainerServiceV20141113ListTaskDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.ListTaskDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .listTaskDefinitions({
    xAmzTarget: XAmzTargetListTaskDefinitions.AmazonEc2ContainerServiceV20141113ListTaskDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTaskDefinitions](src/models/xamz-target-list-task-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.listTaskDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.ListTaskDefinitionsError](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.listTaskDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.ListTaskDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerTaskDefinition(request: TaskDefinitions.RegisterTaskDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.RegisterTaskDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a new task definition from the supplied family and containerDefinitions. Optionally, you can add data volumes to your containers with the volumes parameter. For more information about task definition parameters and defaults, see Amazon ECS Task Definitions in the Amazon Elastic Container Service Developer Guide. You can specify a role for your task with the taskRoleArn parameter. When you specify a role for a task, its containers can then use the latest versions of the CLI or SDKs to make API requests to the Amazon Web Services services that are specified in the policy that's associated with the role. For more information, see IAM Roles for Tasks in the Amazon Elastic Container Service Developer Guide. You can specify a Docker networking mode for the containers in your task definition with the networkMode parameter. If you specify the awsvpc network mode, the task is allocated an elastic network interface, and you must specify a NetworkConfiguration when you create a service or run a task with the task definition. For more information, see Task Networking in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.registerTaskDefinition({
    xAmzTarget: XAmzTargetRegisterTaskDefinition.AmazonEc2ContainerServiceV20141113RegisterTaskDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.RegisterTaskDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .registerTaskDefinition({
    xAmzTarget: XAmzTargetRegisterTaskDefinition.AmazonEc2ContainerServiceV20141113RegisterTaskDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterTaskDefinition](src/models/xamz-target-register-task-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.registerTaskDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.RegisterTaskDefinitionError](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.registerTaskDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.RegisterTaskDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource3(request: TaskDefinitions.TagResource3Request, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.TagResource3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.tagResource3({
    xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.TagResource3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .tagResource3({ xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.tagResource3(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.TagResource3Error](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.tagResource3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.TagResource3Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource3(request: TaskDefinitions.UntagResource3Request, options?: RequestOptions): ApiPromise&lt;undefined, TaskDefinitions.UntagResource3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskDefinitions.untagResource3({
    xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskDefinitions.UntagResource3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskDefinitions
  .untagResource3({ xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskDefinitions.untagResource3(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskDefinitions.UntagResource3Error](src/resources/task-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskDefinitions.untagResource3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskDefinitions.UntagResource3Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TaskSetApi

> Source: [TaskSetApi](src/resources/task-set-api.ts)

<details>
<summary><code>createTaskSet(request: TaskSetApi.CreateTaskSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskSetApi.CreateTaskSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a task set in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide. On March 21, 2024, a change was made to resolve the task definition revision before authorization. When a task definition revision is not specified, authorization will occur using the latest revision of a task definition. For information about the maximum number of task sets and other quotas, see Amazon ECS service quotas in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskSetApi.createTaskSet({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTaskSetApi.AmazonEc2ContainerServiceV20141113CreateTaskSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskSetApi.CreateTaskSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskSetApi
  .createTaskSet({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTaskSetApi.AmazonEc2ContainerServiceV20141113CreateTaskSet,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceTaskSetApi](src/models/xamz-target-amazon-ec2-container-service-task-set-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskSetApi.createTaskSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskSetApi.CreateTaskSetError](src/resources/task-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskSetApi.createTaskSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskSetApi.CreateTaskSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTaskSet(request: TaskSetApi.DeleteTaskSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskSetApi.DeleteTaskSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified task set within a service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS deployment types in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskSetApi.deleteTaskSet({
    xAmzTarget: XAmzTargetDeleteTaskSet.AmazonEc2ContainerServiceV20141113DeleteTaskSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskSetApi.DeleteTaskSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskSetApi
  .deleteTaskSet({ xAmzTarget: XAmzTargetDeleteTaskSet.AmazonEc2ContainerServiceV20141113DeleteTaskSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTaskSet](src/models/xamz-target-delete-task-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskSetApi.deleteTaskSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskSetApi.DeleteTaskSetError](src/resources/task-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskSetApi.deleteTaskSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskSetApi.DeleteTaskSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTaskSets(request: TaskSetApi.DescribeTaskSetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskSetApi.DescribeTaskSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the task sets in the specified cluster and service. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskSetApi.describeTaskSets({
    xAmzTarget: XAmzTargetDescribeTaskSets.AmazonEc2ContainerServiceV20141113DescribeTaskSets,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskSetApi.DescribeTaskSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskSetApi
  .describeTaskSets({
    xAmzTarget: XAmzTargetDescribeTaskSets.AmazonEc2ContainerServiceV20141113DescribeTaskSets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTaskSets](src/models/xamz-target-describe-task-sets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskSetApi.describeTaskSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskSetApi.DescribeTaskSetsError](src/resources/task-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskSetApi.describeTaskSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskSetApi.DescribeTaskSetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTaskSet(request: TaskSetApi.UpdateTaskSetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TaskSetApi.UpdateTaskSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies a task set. This is used when a service uses the EXTERNAL deployment controller type. For more information, see Amazon ECS Deployment Types in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.taskSetApi.updateTaskSet({
    xAmzTarget: XAmzTargetUpdateTaskSet.AmazonEc2ContainerServiceV20141113UpdateTaskSet,
  });
} catch (err) {
  // TODO: Handle 'err' of type TaskSetApi.UpdateTaskSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.taskSetApi
  .updateTaskSet({ xAmzTarget: XAmzTargetUpdateTaskSet.AmazonEc2ContainerServiceV20141113UpdateTaskSet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTaskSet](src/models/xamz-target-update-task-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.taskSetApi.updateTaskSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TaskSetApi.UpdateTaskSetError](src/resources/task-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.taskSetApi.updateTaskSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TaskSetApi.UpdateTaskSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tasks

> Source: [Tasks](src/resources/tasks.ts)

<details>
<summary><code>describeTasks(request: Tasks.DescribeTasksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.DescribeTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a specified task or tasks. Currently, stopped tasks appear in the returned results for at least one hour. If you have tasks with tags, and then delete the cluster, the tagged tasks are returned in the response. If you create a new cluster with the same name as the deleted cluster, the tagged tasks are not included in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.describeTasks({
    xAmzTarget: XAmzTargetDescribeTasks.AmazonEc2ContainerServiceV20141113DescribeTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.DescribeTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .describeTasks({ xAmzTarget: XAmzTargetDescribeTasks.AmazonEc2ContainerServiceV20141113DescribeTasks })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTasks](src/models/xamz-target-describe-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.describeTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.DescribeTasksError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.describeTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.DescribeTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeCommand2(request: Tasks.ExecuteCommand2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.ExecuteCommand2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs a command remotely on a container within a task. If you use a condition key in your IAM policy to refine the conditions for the policy statement, for example limit the actions to a specific cluster, you receive an AccessDeniedException when there is a mismatch between the condition key value and the corresponding parameter value. For information about required permissions and considerations, see Using Amazon ECS Exec for debugging in the Amazon ECS Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.executeCommand2({
    xAmzTarget: XAmzTargetExecuteCommand.AmazonEc2ContainerServiceV20141113ExecuteCommand,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ExecuteCommand2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .executeCommand2({ xAmzTarget: XAmzTargetExecuteCommand.AmazonEc2ContainerServiceV20141113ExecuteCommand })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteCommand](src/models/xamz-target-execute-command.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.executeCommand2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.ExecuteCommand2Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.executeCommand2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.ExecuteCommand2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource4(request: Tasks.ListTagsForResource4Request, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.ListTagsForResource4Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an Amazon ECS resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.listTagsForResource4({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListTagsForResource4Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .listTagsForResource4({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerServiceV20141113ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listTagsForResource4(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.ListTagsForResource4Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listTagsForResource4(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.ListTagsForResource4Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTasks(request: Tasks.ListTasksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.ListTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task. Recently stopped tasks might appear in the returned results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.listTasks({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTasksApi.AmazonEc2ContainerServiceV20141113ListTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .listTasks({
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceTasksApi.AmazonEc2ContainerServiceV20141113ListTasks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEc2ContainerServiceTasksApi](src/models/xamz-target-amazon-ec2-container-service-tasks-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.ListTasksError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.ListTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>runTask(request: Tasks.RunTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.RunTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a new task using the specified task definition. On March 21, 2024, a change was made to resolve the task definition revision before authorization. When a task definition revision is not specified, authorization will occur using the latest revision of a task definition. Amazon Elastic Inference (EI) is no longer available to customers. You can allow Amazon ECS to place tasks for you, or you can customize how Amazon ECS places tasks using placement constraints and placement strategies. For more information, see Scheduling Tasks in the Amazon Elastic Container Service Developer Guide. Alternatively, you can use StartTask to use your own scheduler or place tasks manually on specific container instances. You can attach Amazon EBS volumes to Amazon ECS tasks by configuring the volume when creating or updating a service. For more information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer Guide. The Amazon ECS API follows an eventual consistency model. This is because of the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your Amazon ECS resources might not be immediately visible to all

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.runTask({ xAmzTarget: XAmzTargetRunTask.AmazonEc2ContainerServiceV20141113RunTask });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.RunTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .runTask({ xAmzTarget: XAmzTargetRunTask.AmazonEc2ContainerServiceV20141113RunTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRunTask](src/models/xamz-target-run-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.runTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.RunTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.runTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.RunTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startTask(request: Tasks.StartTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.StartTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a new task from the specified task definition on the specified container instance or instances. On March 21, 2024, a change was made to resolve the task definition revision before authorization. When a task definition revision is not specified, authorization will occur using the latest revision of a task definition. Amazon Elastic Inference (EI) is no longer available to customers. Alternatively, you can useRunTask to place tasks for you. For more information, see Scheduling Tasks in the Amazon Elastic Container Service Developer Guide. You can attach Amazon EBS volumes to Amazon ECS tasks by configuring the volume when creating or updating a service. For more information, see Amazon EBS volumes in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.startTask({
    xAmzTarget: XAmzTargetStartTask.AmazonEc2ContainerServiceV20141113StartTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.StartTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .startTask({ xAmzTarget: XAmzTargetStartTask.AmazonEc2ContainerServiceV20141113StartTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartTask](src/models/xamz-target-start-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.startTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.StartTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.startTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.StartTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopTask(request: Tasks.StopTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.StopTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running task. Any tags associated with the task will be deleted. When you call StopTask on a task, the equivalent of docker stop is issued to the containers running in the task. This results in a stop signal value and a default 30-second timeout, after which the SIGKILL value is sent and the containers are forcibly stopped. This signal can be defined in your container image with the STOPSIGNAL instruction and will default to SIGTERM. If the container handles the SIGTERM value gracefully and exits within 30 seconds from receiving it, no SIGKILL value is sent. For Windows containers, POSIX signals do not work and runtime stops the container by sending a CTRL_SHUTDOWN_EVENT. For more information, see Unable to react to graceful shutdown of (Windows) container #25982 on GitHub. The default 30-second timeout can be configured on the Amazon ECS container agent with the ECS_CONTAINER_STOP_TIMEOUT variable. For more information, see Amazon ECS Container Agent Configuration in the Amazon Elastic Container Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.stopTask({ xAmzTarget: XAmzTargetStopTask.AmazonEc2ContainerServiceV20141113StopTask });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.StopTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .stopTask({ xAmzTarget: XAmzTargetStopTask.AmazonEc2ContainerServiceV20141113StopTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopTask](src/models/xamz-target-stop-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.stopTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.StopTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.stopTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.StopTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource4(request: Tasks.TagResource4Request, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.TagResource4Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.tagResource4({
    xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.TagResource4Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .tagResource4({ xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerServiceV20141113TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.tagResource4(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.TagResource4Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.tagResource4(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.TagResource4Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource4(request: Tasks.UntagResource4Request, options?: RequestOptions): ApiPromise&lt;undefined, Tasks.UntagResource4Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tasks.untagResource4({
    xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tasks.UntagResource4Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .untagResource4({ xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerServiceV20141113UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.untagResource4(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tasks.UntagResource4Error](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.untagResource4(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tasks.UntagResource4Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

