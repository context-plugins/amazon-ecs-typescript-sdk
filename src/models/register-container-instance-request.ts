import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { platformDeviceSchema, type PlatformDevice } from "./platform-device.js";
import { resourceSchema, type Resource } from "./resource.js";
import { tagSchema, type Tag } from "./tag.js";
import { versionInfoSchema, type VersionInfo } from "./version-info.js";

export type RegisterContainerInstanceRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to register your container
   * instance with. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The instance identity document for the EC2 instance to register. This document can be found by
   * running the following command from the instance: curl
   * http://169.254.169.254/latest/dynamic/instance-identity/document/
   */
  instanceIdentityDocument?: string;
  /**
   * The instance identity document signature for the EC2 instance to register. This signature can
   * be found by running the following command from the instance: curl
   * http://169.254.169.254/latest/dynamic/instance-identity/signature/
   */
  instanceIdentityDocumentSignature?: string;
  /** The resources available on the instance. */
  totalResources?: Resource[];
  versionInfo?: VersionInfo;
  /** The ARN of the container instance (if it was previously registered). */
  containerInstanceArn?: string;
  /** The container instance attributes that this container instance supports. */
  attributes?: Attribute[];
  /**
   * The devices that are available on the container instance. The supported device types are GPUs
   * and Neuron devices.
   */
  platformDevices?: PlatformDevice[];
  /**
   * The metadata that you apply to the container instance to help you categorize and organize them.
   * Each tag consists of a key and an optional value. You define both. The following basic
   * restrictions apply to tags: Maximum number of tags per resource - 50 For each resource, each
   * tag key must be unique, and each tag key can have only one value. Maximum key length - 128
   * Unicode characters in UTF-8 Maximum value length - 256 Unicode characters in UTF-8 If your
   * tagging schema is used across multiple services and resources, remember that other services may
   * have restrictions on allowed characters. Gener
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerContainerInstanceRequestSchema: Schema<RegisterContainerInstanceRequest> =
  s.object<RegisterContainerInstanceRequest>(
    {
      cluster: s.optional(s.string()),
      instanceIdentityDocument: s.optional(s.string()),
      instanceIdentityDocumentSignature: s.optional(s.string()),
      totalResources: s.optional(s.array(s.lazy(() => resourceSchema))),
      versionInfo: s.optional(s.lazy(() => versionInfoSchema)),
      containerInstanceArn: s.optional(s.string()),
      attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
      platformDevices: s.optional(s.array(s.lazy(() => platformDeviceSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
