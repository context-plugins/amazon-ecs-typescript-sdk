import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type UpdateServiceResponse = {
  service?: Service;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceResponseSchema: Schema<UpdateServiceResponse> = s.object<UpdateServiceResponse>(
  {
    service: s.optional(s.lazy(() => serviceSchema)),
  },
  { additionalProperties: s.json() },
);
