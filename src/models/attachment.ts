import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyValuePairSchema, type KeyValuePair } from "./key-value-pair.js";

export type Attachment = {
  /** The unique identifier for the attachment. */
  id?: string;
  /**
   * The type of the attachment, such as ElasticNetworkInterface, Service Connect, and
   * AmazonElasticBlockStorage.
   */
  type?: string;
  /**
   * The status of the attachment. Valid values are PRECREATED, CREATED, ATTACHING, ATTACHED,
   * DETACHING, DETACHED, DELETED, and FAILED.
   */
  status?: string;
  /**
   * Details of the attachment. For elastic network interfaces, this includes the network interface
   * ID, the MAC address, the subnet ID, and the private IPv4 address. For Service Connect services,
   * this includes portName, clientAliases, discoveryName, and ingressPortOverride. For Elastic
   * Block Storage, this includes roleArn, deleteOnTermination, volumeName, volumeId, and
   * statusReason (only when the attachment fails to create or attach).
   */
  details?: KeyValuePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentSchema: Schema<Attachment> = s.object<Attachment>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    status: s.optional(s.string()),
    details: s.optional(s.array(s.lazy(() => keyValuePairSchema))),
  },
  { additionalProperties: s.json() },
);
