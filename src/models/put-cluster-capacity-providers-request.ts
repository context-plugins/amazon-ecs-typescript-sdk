import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";

export type PutClusterCapacityProvidersRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to modify the capacity
   * provider settings for. If you don't specify a cluster, the default cluster is assumed.
   */
  cluster: string;
  /**
   * The name of one or more capacity providers to associate with the cluster. If specifying a
   * capacity provider that uses an Auto Scaling group, the capacity provider must already be
   * created. New capacity providers can be created with the CreateCapacityProvider API operation.
   * To use a Fargate capacity provider, specify either the FARGATE or FARGATE_SPOT capacity
   * providers. The Fargate capacity providers are available to all accounts and only need to be
   * associated with a cluster to be used.
   */
  capacityProviders: string[];
  /**
   * The capacity provider strategy to use by default for the cluster. When creating a service or
   * running a task on a cluster, if no capacity provider or launch type is specified then the
   * default capacity provider strategy for the cluster is used. A capacity provider strategy
   * consists of one or more capacity providers along with the base and weight to assign to them. A
   * capacity provider must be associated with the cluster to be used in a capacity provider
   * strategy. The PutClusterCapacityProviders API is used to associate a capacity provider with a
   * cluster. Only capacity providers with an ACTIVE or
   */
  defaultCapacityProviderStrategy: CapacityProviderStrategyItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putClusterCapacityProvidersRequestSchema: Schema<PutClusterCapacityProvidersRequest> =
  s.object<PutClusterCapacityProvidersRequest>(
    {
      cluster: s.string(),
      capacityProviders: s.array(s.string()),
      defaultCapacityProviderStrategy: s.array(s.lazy(() => capacityProviderStrategyItemSchema)),
    },
    { additionalProperties: s.json() },
  );
