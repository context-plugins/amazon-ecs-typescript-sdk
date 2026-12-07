import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The proxy type. The only supported value is APPMESH. */
export const TypeProxyConfiguration = {
  Appmesh: "APPMESH",
} as const;
export type TypeProxyConfiguration =
  | (typeof TypeProxyConfiguration)[keyof typeof TypeProxyConfiguration]
  | (string & {});

export const typeProxyConfigurationSchema: EnumSchema<TypeProxyConfiguration> =
  s.enumOf<TypeProxyConfiguration>(TypeProxyConfiguration);
