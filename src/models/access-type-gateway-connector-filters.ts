import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AccessTypeGatewayConnectorFilters = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type AccessTypeGatewayConnectorFilters =
  | (typeof AccessTypeGatewayConnectorFilters)[keyof typeof AccessTypeGatewayConnectorFilters]
  | (string & {});

export const accessTypeGatewayConnectorFiltersSchema: EnumSchema<AccessTypeGatewayConnectorFilters> =
  s.enumOf<AccessTypeGatewayConnectorFilters>(AccessTypeGatewayConnectorFilters);
