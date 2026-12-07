import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccountSetting } from "./resources/account-setting.js";
import { AmazonEcsAmazonElasticContainerServiceEcsApi } from "./resources/amazon-ecs-amazon-elastic-container-service-ecs-api.js";
import { AttributeApi } from "./resources/attribute-api.js";
import { CapacityProviders } from "./resources/capacity-providers.js";
import { Clusters } from "./resources/clusters.js";
import { ContainerInstances } from "./resources/container-instances.js";
import { DaemonTaskDefinitionApi } from "./resources/daemon-task-definition-api.js";
import { Daemon } from "./resources/daemon.js";
import { ExpressGatewayService } from "./resources/express-gateway-service.js";
import { GatewayApi } from "./resources/gateway-api.js";
import { Operations } from "./resources/operations.js";
import { ServiceDeploymentApi } from "./resources/service-deployment-api.js";
import { TaskDefinitions } from "./resources/task-definitions.js";
import { TaskSetApi } from "./resources/task-set-api.js";
import { Tasks } from "./resources/tasks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon EC2 Container Service. 3 operation(s).
 */
export class AmazonEcsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accountSetting?: AccountSetting;
  #amazonEcsAmazonElasticContainerServiceEcsApi?: AmazonEcsAmazonElasticContainerServiceEcsApi;
  #attributeApi?: AttributeApi;
  #capacityProviders?: CapacityProviders;
  #clusters?: Clusters;
  #containerInstances?: ContainerInstances;
  #daemon?: Daemon;
  #daemonTaskDefinitionApi?: DaemonTaskDefinitionApi;
  #expressGatewayService?: ExpressGatewayService;
  #gatewayApi?: GatewayApi;
  #operations?: Operations;
  #serviceDeploymentApi?: ServiceDeploymentApi;
  #taskDefinitions?: TaskDefinitions;
  #taskSetApi?: TaskSetApi;
  #tasks?: Tasks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_ECS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEcsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accountSetting(): AccountSetting {
    return (this.#accountSetting ??= new AccountSetting(this.#rawClient, this.#servers, this.#auth));
  }

  get amazonEcsAmazonElasticContainerServiceEcsApi(): AmazonEcsAmazonElasticContainerServiceEcsApi {
    return (this.#amazonEcsAmazonElasticContainerServiceEcsApi ??=
      new AmazonEcsAmazonElasticContainerServiceEcsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get attributeApi(): AttributeApi {
    return (this.#attributeApi ??= new AttributeApi(this.#rawClient, this.#servers, this.#auth));
  }

  get capacityProviders(): CapacityProviders {
    return (this.#capacityProviders ??= new CapacityProviders(this.#rawClient, this.#servers, this.#auth));
  }

  get clusters(): Clusters {
    return (this.#clusters ??= new Clusters(this.#rawClient, this.#servers, this.#auth));
  }

  get containerInstances(): ContainerInstances {
    return (this.#containerInstances ??= new ContainerInstances(this.#rawClient, this.#servers, this.#auth));
  }

  get daemon(): Daemon {
    return (this.#daemon ??= new Daemon(this.#rawClient, this.#servers, this.#auth));
  }

  get daemonTaskDefinitionApi(): DaemonTaskDefinitionApi {
    return (this.#daemonTaskDefinitionApi ??= new DaemonTaskDefinitionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get expressGatewayService(): ExpressGatewayService {
    return (this.#expressGatewayService ??= new ExpressGatewayService(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get gatewayApi(): GatewayApi {
    return (this.#gatewayApi ??= new GatewayApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get serviceDeploymentApi(): ServiceDeploymentApi {
    return (this.#serviceDeploymentApi ??= new ServiceDeploymentApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get taskDefinitions(): TaskDefinitions {
    return (this.#taskDefinitions ??= new TaskDefinitions(this.#rawClient, this.#servers, this.#auth));
  }

  get taskSetApi(): TaskSetApi {
    return (this.#taskSetApi ??= new TaskSetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }
}
