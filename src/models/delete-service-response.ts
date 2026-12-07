import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type DeleteServiceResponse = {
  service?: Service;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceResponseSchema: Schema<DeleteServiceResponse> = s.object<DeleteServiceResponse>(
  {
    service: s.optional(s.lazy(() => serviceSchema)),
  },
  { additionalProperties: s.json() },
);
