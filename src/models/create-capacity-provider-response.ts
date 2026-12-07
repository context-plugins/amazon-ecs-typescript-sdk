import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityProviderSchema, type CapacityProvider } from "./capacity-provider.js";

export type CreateCapacityProviderResponse = {
  capacityProvider?: CapacityProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityProviderResponseSchema: Schema<CreateCapacityProviderResponse> =
  s.object<CreateCapacityProviderResponse>(
    {
      capacityProvider: s.optional(s.lazy(() => capacityProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
