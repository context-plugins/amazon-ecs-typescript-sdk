import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityProviderSchema, type CapacityProvider } from "./capacity-provider.js";

export type UpdateCapacityProviderResponse = {
  capacityProvider?: CapacityProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityProviderResponseSchema: Schema<UpdateCapacityProviderResponse> =
  s.object<UpdateCapacityProviderResponse>(
    {
      capacityProvider: s.optional(s.lazy(() => capacityProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
