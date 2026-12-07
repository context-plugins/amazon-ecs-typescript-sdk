import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the association. */
export const StatusGatewayClusterAssociationSummary = {
  Active: "ACTIVE",
  Disassociating: "DISASSOCIATING",
  Inactive: "INACTIVE",
} as const;
export type StatusGatewayClusterAssociationSummary =
  | (typeof StatusGatewayClusterAssociationSummary)[keyof typeof StatusGatewayClusterAssociationSummary]
  | (string & {});

export const statusGatewayClusterAssociationSummarySchema: EnumSchema<StatusGatewayClusterAssociationSummary> =
  s.enumOf<StatusGatewayClusterAssociationSummary>(StatusGatewayClusterAssociationSummary);
