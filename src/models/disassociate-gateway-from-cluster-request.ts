import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateGatewayFromClusterRequest = {
  /** The name or Amazon Resource Name (ARN) of the gateway to disassociate. */
  gateway: string;
  /** The name or Amazon Resource Name (ARN) of the cluster to disassociate the gateway from. */
  cluster: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateGatewayFromClusterRequestSchema: Schema<DisassociateGatewayFromClusterRequest> =
  s.object<DisassociateGatewayFromClusterRequest>(
    {
      gateway: s.string(),
      cluster: s.string(),
    },
    { additionalProperties: s.json() },
  );
