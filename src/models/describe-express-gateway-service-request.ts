import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type DescribeExpressGatewayServiceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the Express service to describe. The ARN uniquely identifies
   * the service within your Amazon Web Services account and region.
   */
  serviceArn: string;
  /**
   * Specifies additional information to include in the response. Valid values are TAGS to include
   * resource tags associated with the Express service.
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExpressGatewayServiceRequestSchema: Schema<DescribeExpressGatewayServiceRequest> =
  s.object<DescribeExpressGatewayServiceRequest>(
    {
      serviceArn: s.string(),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
    },
    { additionalProperties: s.json() },
  );
