import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resource = {
  /**
   * The name of the resource, such as CPU, MEMORY, PORTS, PORTS_UDP, or a user-defined resource.
   */
  name?: string;
  /** The type of the resource. Valid values: INTEGER, DOUBLE, LONG, or STRINGSET. */
  type?: string;
  /**
   * When the doubleValue type is set, the value of the resource must be a double precision
   * floating-point type.
   */
  doubleValue?: number;
  /**
   * When the longValue type is set, the value of the resource must be an extended precision
   * floating-point type.
   */
  longValue?: number;
  /** When the integerValue type is set, the value of the resource must be an integer. */
  integerValue?: number;
  /** When the stringSetValue type is set, the value of the resource must be a string type. */
  stringSetValue?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    doubleValue: s.optional(s.float64()),
    longValue: s.optional(s.int()),
    integerValue: s.optional(s.int()),
    stringSetValue: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
