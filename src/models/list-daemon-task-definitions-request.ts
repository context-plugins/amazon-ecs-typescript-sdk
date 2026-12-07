import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revisionSchema, type Revision } from "./revision.js";
import { sortSchema, type Sort } from "./sort.js";
import {
  statusListDaemonTaskDefinitionsRequestSchema,
  type StatusListDaemonTaskDefinitionsRequest,
} from "./status-list-daemon-task-definitions-request.js";

export type ListDaemonTaskDefinitionsRequest = {
  /**
   * The full family name to filter the ListDaemonTaskDefinitions results with. Specifying a
   * familyPrefix limits the listed daemon task definitions to daemon task definition families that
   * start with the familyPrefix string.
   */
  familyPrefix?: string;
  /** The exact name of the daemon task definition family to filter results with. */
  family?: string;
  /**
   * The revision filter to apply. Specify LAST_REGISTERED to return only the last registered
   * revision for each daemon task definition family.
   */
  revision?: Revision;
  /**
   * The daemon task definition status to filter the ListDaemonTaskDefinitions results with. By
   * default, only ACTIVE daemon task definitions are listed. If you set this parameter to
   * DELETE_IN_PROGRESS, only daemon task definitions that are in the process of being deleted are
   * listed. If you set this parameter to ALL, all daemon task definitions are listed regardless of
   * status.
   */
  status?: StatusListDaemonTaskDefinitionsRequest;
  /**
   * The order to sort the results. Valid values are ASC and DESC. By default (ASC), daemon task
   * definitions are listed in ascending order by family name and revision number.
   */
  sort?: Sort;
  /**
   * The nextToken value returned from a ListDaemonTaskDefinitions request indicating that more
   * results are available to fulfill the request and further calls will be needed. If maxResults
   * was provided, it's possible for the number of results to be fewer than maxResults. This token
   * should be treated as an opaque identifier that is only used to retrieve the next items in a
   * list and not for other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of daemon task definition results that ListDaemonTaskDefinitions returned in
   * paginated output. When this parameter is used, ListDaemonTaskDefinitions only returns
   * maxResults results in a single page along with a nextToken response element. The remaining
   * results of the initial request can be seen by sending another ListDaemonTaskDefinitions request
   * with the returned nextToken value. This value can be between 1 and 100. If this parameter isn't
   * used, then ListDaemonTaskDefinitions returns up to 100 results and a nextToken value if
   * applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDaemonTaskDefinitionsRequestSchema: Schema<ListDaemonTaskDefinitionsRequest> =
  s.object<ListDaemonTaskDefinitionsRequest>(
    {
      familyPrefix: s.optional(s.string()),
      family: s.optional(s.string()),
      revision: s.optional(s.lazy(() => revisionSchema)),
      status: s.optional(s.lazy(() => statusListDaemonTaskDefinitionsRequestSchema)),
      sort: s.optional(s.lazy(() => sortSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
