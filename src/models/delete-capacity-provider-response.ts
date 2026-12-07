import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityProviderSchema, type CapacityProvider } from "./capacity-provider.js";

export type DeleteCapacityProviderResponse = {
  capacityProvider?: CapacityProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapacityProviderResponseSchema: Schema<DeleteCapacityProviderResponse> =
  s.object<DeleteCapacityProviderResponse>(
    {
      capacityProvider: s.optional(s.lazy(() => capacityProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
