import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The application protocol that's used for the port mapping. This parameter only applies to Service
 * Connect. We recommend that you set this parameter to be consistent with the protocol that your
 * application uses. If you set this parameter, Amazon ECS adds protocol-specific connection
 * handling to the Service Connect proxy. If you set this parameter, Amazon ECS adds
 * protocol-specific telemetry in the Amazon ECS console and CloudWatch. If you don't set a value
 * for this parameter, then TCP is used. However, Amazon ECS doesn't add protocol-specific telemetry
 * for TCP. appProtocol is immutable in a Ser
 */
export const AppProtocol = {
  Http: "http",
  Http2: "http2",
  Grpc: "grpc",
} as const;
export type AppProtocol = (typeof AppProtocol)[keyof typeof AppProtocol] | (string & {});

export const appProtocolSchema: EnumSchema<AppProtocol> = s.enumOf<AppProtocol>(AppProtocol);
