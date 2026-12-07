import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log router to use. The valid values are fluentd or fluentbit. */
export const TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi = {
  Fluentd: "fluentd",
  Fluentbit: "fluentbit",
} as const;
export type TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi =
  | (typeof TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi)[keyof typeof TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi]
  | (string & {});

export const typeAmazonEc2ContainerServiceDaemonTaskDefinitionApiSchema: EnumSchema<TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi> =
  s.enumOf<TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi>(
    TypeAmazonEc2ContainerServiceDaemonTaskDefinitionApi,
  );
