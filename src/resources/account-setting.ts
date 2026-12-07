import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetListAccountSettingsSchema,
  type XAmzTargetListAccountSettings,
} from "../models/xamz-target-list-account-settings.js";
import {
  xAmzTargetPutAccountSettingSchema,
  type XAmzTargetPutAccountSetting,
} from "../models/xamz-target-put-account-setting.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AccountSetting {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Account Setting
   *
   * @remarks
   * Disables an account setting for a specified user, role, or the root user for an account.
   *
   * @returns Success
   *
   * @throws {@link AccountSetting.DeleteAccountSettingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccountSetting(
    request: AccountSetting.DeleteAccountSettingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountSetting.DeleteAccountSettingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAccountSetting"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountSetting.DeleteAccountSettingError,
      },
      options,
    );
  }

  /**
   * List Account Settings
   *
   * @remarks
   * Lists the account settings for a specified principal.
   *
   * @returns Success
   *
   * @throws {@link AccountSetting.ListAccountSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccountSettings(
    request: AccountSetting.ListAccountSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountSetting.ListAccountSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccountSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAccountSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountSetting.ListAccountSettingsError,
      },
      options,
    );
  }

  /**
   * Put Account Setting
   *
   * @remarks
   * Modifies an account setting. Account settings are set on a per-Region basis. If you change the
   * root user account setting, the default settings are reset for users and roles that do not have
   * specified individual account settings. For more information, see Account Settings in the Amazon
   * Elastic Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AccountSetting.PutAccountSettingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountSetting(
    request: AccountSetting.PutAccountSettingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountSetting.PutAccountSettingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAccountSetting"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAccountSettingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountSetting.PutAccountSettingError,
      },
      options,
    );
  }
}

export namespace AccountSetting {
  export type DeleteAccountSettingRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeleteAccountSettingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountSettingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountSettingsRequestParams = {
    xAmzTarget: XAmzTargetListAccountSettings;
  };

  export class ListAccountSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountSettingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountSettingRequestParams = {
    xAmzTarget: XAmzTargetPutAccountSetting;
  };

  export class PutAccountSettingError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountSettingError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
