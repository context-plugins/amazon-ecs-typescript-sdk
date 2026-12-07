import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredStatusSchema, type DesiredStatus } from "./desired-status.js";
import {
  launchTypeListTasksRequestSchema,
  type LaunchTypeListTasksRequest,
} from "./launch-type-list-tasks-request.js";

export type ListTasksRequest = {
  /**
   * The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the
   * ListTasks results. If you do not specify a cluster, the default cluster is assumed.
   */
  cluster?: string;
  /**
   * The container instance ID or full ARN of the container instance to use when filtering the
   * ListTasks results. Specifying a containerInstance limits the results to tasks that belong to
   * that container instance.
   */
  containerInstance?: string;
  /**
   * The name of the task definition family to use when filtering the ListTasks results. Specifying
   * a family limits the results to tasks that belong to that family.
   */
  family?: string;
  /**
   * The nextToken value returned from a ListTasks request indicating that more results are
   * available to fulfill the request and further calls will be needed. If maxResults was provided,
   * it's possible the number of results to be fewer than maxResults. This token should be treated
   * as an opaque identifier that is only used to retrieve the next items in a list and not for
   * other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of task results that ListTasks returned in paginated output. When this
   * parameter is used, ListTasks only returns maxResults results in a single page along with a
   * nextToken response element. The remaining results of the initial request can be seen by sending
   * another ListTasks request with the returned nextToken value. This value can be between 1 and
   * 100. If this parameter isn't used, then ListTasks returns up to 100 results and a nextToken
   * value if applicable.
   */
  maxResults?: number;
  /**
   * The startedBy value to filter the task results with. Specifying a startedBy value limits the
   * results to tasks that were started with that value. When you specify startedBy as the filter,
   * it must be the only filter that you use.
   */
  startedBy?: string;
  /**
   * The name of the service to use when filtering the ListTasks results. Specifying a serviceName
   * limits the results to tasks that belong to that service.
   */
  serviceName?: string;
  /**
   * The task desired status to use when filtering the ListTasks results. Specifying a desiredStatus
   * of STOPPED limits the results to tasks that Amazon ECS has set the desired status to STOPPED.
   * This can be useful for debugging tasks that aren't starting properly or have died or finished.
   * The default status filter is RUNNING, which shows tasks that Amazon ECS has set the desired
   * status to RUNNING. Although you can filter results based on a desired status of PENDING, this
   * doesn't return any results. Amazon ECS never sets the desired status of a task to that value
   * (only a task's lastStatus may have a
   */
  desiredStatus?: DesiredStatus;
  /** The launch type to use when filtering the ListTasks results. */
  launchType?: LaunchTypeListTasksRequest;
  /**
   * The name of the daemon to use when filtering the ListTasks results. Specifying a daemonName
   * limits the results to tasks that belong to that daemon.
   */
  daemonName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTasksRequestSchema: Schema<ListTasksRequest> = s.object<ListTasksRequest>(
  {
    cluster: s.optional(s.string()),
    containerInstance: s.optional(s.string()),
    family: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    startedBy: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    desiredStatus: s.optional(s.lazy(() => desiredStatusSchema)),
    launchType: s.optional(s.lazy(() => launchTypeListTasksRequestSchema)),
    daemonName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
