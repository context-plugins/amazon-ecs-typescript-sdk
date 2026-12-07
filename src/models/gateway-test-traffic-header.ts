import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayTestTrafficHeader = {
  /** The name of the header to match for test traffic routing. */
  name: string;
  /** The header values to match for test traffic routing. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayTestTrafficHeaderSchema: Schema<GatewayTestTrafficHeader> =
  s.object<GatewayTestTrafficHeader>(
    {
      name: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
