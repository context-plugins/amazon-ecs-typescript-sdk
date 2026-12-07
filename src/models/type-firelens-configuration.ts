import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log router to use. The valid values are fluentd or fluentbit. */
export const TypeFirelensConfiguration = {
  Fluentd: "fluentd",
  Fluentbit: "fluentbit",
} as const;
export type TypeFirelensConfiguration =
  | (typeof TypeFirelensConfiguration)[keyof typeof TypeFirelensConfiguration]
  | (string & {});

export const typeFirelensConfigurationSchema: EnumSchema<TypeFirelensConfiguration> =
  s.enumOf<TypeFirelensConfiguration>(TypeFirelensConfiguration);
