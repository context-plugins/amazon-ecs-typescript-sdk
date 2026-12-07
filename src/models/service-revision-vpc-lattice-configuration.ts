import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceRevisionVpcLatticeConfiguration = {
  /** The Amazon Resource Name (ARN) of the target group associated with the service revision. */
  targetGroupArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the production listener rule or listener that directs traffic
   * to the target group associated with the service revision.
   */
  productionListenerRule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceRevisionVpcLatticeConfigurationSchema: Schema<ServiceRevisionVpcLatticeConfiguration> =
  s.object<ServiceRevisionVpcLatticeConfiguration>(
    {
      targetGroupArn: s.optional(s.string()),
      productionListenerRule: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
