import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureSchema, type Failure } from "./failure.js";
import { serviceSchema, type Service } from "./service.js";

export type DescribeServicesResponse = {
  /** The list of services described. */
  services?: Service[];
  /** Any failures associated with the call. */
  failures?: Failure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServicesResponseSchema: Schema<DescribeServicesResponse> =
  s.object<DescribeServicesResponse>(
    {
      services: s.optional(s.array(s.lazy(() => serviceSchema))),
      failures: s.optional(s.array(s.lazy(() => failureSchema))),
    },
    { additionalProperties: s.json() },
  );
