import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEc2ContainerServiceAttributeApiSchema,
  type XAmzTargetAmazonEc2ContainerServiceAttributeApi,
} from "../models/xamz-target-amazon-ec2-container-service-attribute-api.js";
import {
  xAmzTargetDeleteAttributesSchema,
  type XAmzTargetDeleteAttributes,
} from "../models/xamz-target-delete-attributes.js";
import {
  xAmzTargetPutAttributesSchema,
  type XAmzTargetPutAttributes,
} from "../models/xamz-target-put-attributes.js";
import type { Servers } from "../servers.js";

export class AttributeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Attributes
   *
   * @remarks
   * Deletes one or more custom attributes from an Amazon ECS resource.
   *
   * @returns Success
   *
   * @throws {@link AttributeApi.DeleteAttributesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAttributes(
    request: AttributeApi.DeleteAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AttributeApi.DeleteAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AttributeApi.DeleteAttributesError,
      },
      options,
    );
  }

  /**
   * List Attributes
   *
   * @remarks
   * Lists the attributes for Amazon ECS resources within a specified target type and cluster. When
   * you specify a target type and cluster, ListAttributes returns a list of attribute objects, one
   * for each attribute on each resource. You can filter the list of results to a single attribute
   * name to only return results that have that name. You can also filter the results by attribute
   * name and value. You can do this, for example, to see which container instances in a cluster are
   * running a Linux AMI (ecs.os-type=linux).
   *
   * @returns Success
   *
   * @throws {@link AttributeApi.ListAttributesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttributes(
    request: AttributeApi.ListAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AttributeApi.ListAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEc2ContainerServiceAttributeApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AttributeApi.ListAttributesError,
      },
      options,
    );
  }

  /**
   * Put Attributes
   *
   * @remarks
   * Create or update an attribute on an Amazon ECS resource. If the attribute doesn't exist, it's
   * created. If the attribute exists, its value is replaced with the specified value. To delete an
   * attribute, use DeleteAttributes. For more information, see Attributes in the Amazon Elastic
   * Container Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AttributeApi.PutAttributesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAttributes(
    request: AttributeApi.PutAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AttributeApi.PutAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AttributeApi.PutAttributesError,
      },
      options,
    );
  }
}

export namespace AttributeApi {
  export type DeleteAttributesRequestParams = {
    xAmzTarget: XAmzTargetDeleteAttributes;
  };

  export class DeleteAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAttributesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAttributesRequestParams = {
    xAmzTarget: XAmzTargetAmazonEc2ContainerServiceAttributeApi;
  };

  export class ListAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttributesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAttributesRequestParams = {
    xAmzTarget: XAmzTargetPutAttributes;
  };

  export class PutAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAttributesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
