<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccountSetting — operations

Accessor: `client.accountSetting` · Source: `src/resources/account-setting.ts` · 3 operations · Request and error types: namespace `AccountSetting`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ecs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccountSetting

- **Signature**: `deleteAccountSetting(request: AccountSetting.DeleteAccountSettingRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountSetting.DeleteAccountSettingError>`
- **Wire**: `POST /#DeleteAccountSetting`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AccountSetting.DeleteAccountSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountSetting.DeleteAccountSettingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### listAccountSettings

- **Signature**: `listAccountSettings(request: AccountSetting.ListAccountSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountSetting.ListAccountSettingsError>`
- **Wire**: `POST /#ListAccountSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AccountSetting.ListAccountSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountSetting.ListAccountSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountSettings` | `xAmzTargetListAccountSettingsSchema` | `src/models/xamz-target-list-account-settings.ts` |

### putAccountSetting

- **Signature**: `putAccountSetting(request: AccountSetting.PutAccountSettingRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountSetting.PutAccountSettingError>`
- **Wire**: `POST /#PutAccountSetting`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEcsError` with `kind: "api"`, an instance of `AccountSetting.PutAccountSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountSetting.PutAccountSettingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAccountSetting` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAccountSetting` | `xAmzTargetPutAccountSettingSchema` | `src/models/xamz-target-put-account-setting.ts` |

