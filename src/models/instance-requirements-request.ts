import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceleratorCountRequestSchema, type AcceleratorCountRequest } from "./accelerator-count-request.js";
import { acceleratorManufacturerSchema, type AcceleratorManufacturer } from "./accelerator-manufacturer.js";
import { acceleratorNameSchema, type AcceleratorName } from "./accelerator-name.js";
import {
  acceleratorTotalMemoryMiBRequestSchema,
  type AcceleratorTotalMemoryMiBRequest,
} from "./accelerator-total-memory-mi-brequest.js";
import { acceleratorTypeSchema, type AcceleratorType } from "./accelerator-type.js";
import { bareMetalSchema, type BareMetal } from "./bare-metal.js";
import {
  baselineEbsBandwidthMbpsRequestSchema,
  type BaselineEbsBandwidthMbpsRequest,
} from "./baseline-ebs-bandwidth-mbps-request.js";
import { burstablePerformanceSchema, type BurstablePerformance } from "./burstable-performance.js";
import { cpuManufacturerSchema, type CpuManufacturer } from "./cpu-manufacturer.js";
import { instanceGenerationSchema, type InstanceGeneration } from "./instance-generation.js";
import { localStorageTypeSchema, type LocalStorageType } from "./local-storage-type.js";
import { localStorageSchema, type LocalStorage } from "./local-storage.js";
import {
  memoryGiBPerVCpuRequestSchema,
  type MemoryGiBPerVCpuRequest,
} from "./memory-gi-bper-vcpu-request.js";
import { memoryMiBRequestSchema, type MemoryMiBRequest } from "./memory-mi-brequest.js";
import {
  networkBandwidthGbpsRequestSchema,
  type NetworkBandwidthGbpsRequest,
} from "./network-bandwidth-gbps-request.js";
import {
  networkInterfaceCountRequestSchema,
  type NetworkInterfaceCountRequest,
} from "./network-interface-count-request.js";
import {
  totalLocalStorageGbRequestSchema,
  type TotalLocalStorageGbRequest,
} from "./total-local-storage-gb-request.js";
import { vCpuCountRangeRequestSchema, type VCpuCountRangeRequest } from "./vcpu-count-range-request.js";

export type InstanceRequirementsRequest = {
  vCpuCount: VCpuCountRangeRequest;
  memoryMiB: MemoryMiBRequest;
  /**
   * The CPU manufacturers to include or exclude. You can specify intel, amd, or amazon-web-services
   * to control which CPU types are used for your workloads.
   */
  cpuManufacturers?: CpuManufacturer[];
  memoryGiBPerVCpu?: MemoryGiBPerVCpuRequest;
  /**
   * The instance types to exclude from selection. Use this to prevent Amazon ECS from selecting
   * specific instance types that may not be suitable for your workloads.
   */
  excludedInstanceTypes?: string[];
  /**
   * The instance generations to include. You can specify current to use the latest generation
   * instances, or previous to include previous generation instances for cost optimization.
   */
  instanceGenerations?: InstanceGeneration[];
  /**
   * The maximum price for Spot instances as a percentage over the lowest priced On-Demand instance.
   * This helps control Spot instance costs while maintaining access to capacity.
   */
  spotMaxPricePercentageOverLowestPrice?: number;
  /**
   * The price protection threshold for On-Demand Instances, as a percentage higher than an
   * identified On-Demand price. The identified On-Demand price is the price of the lowest priced
   * current generation C, M, or R instance type with your specified attributes. If no current
   * generation C, M, or R instance type matches your attributes, then the identified price is from
   * either the lowest priced current generation instance types or, failing that, the lowest priced
   * previous generation instance types that match your attributes. When Amazon ECS selects instance
   * types with your attributes, we will exclude
   */
  onDemandMaxPricePercentageOverLowestPrice?: number;
  /**
   * Indicates whether to include bare metal instance types. Set to included to allow bare metal
   * instances, excluded to exclude them, or required to use only bare metal instances.
   */
  bareMetal?: BareMetal;
  /**
   * Indicates whether to include burstable performance instance types (T2, T3, T3a, T4g). Set to
   * included to allow burstable instances, excluded to exclude them, or required to use only
   * burstable instances.
   */
  burstablePerformance?: BurstablePerformance;
  /**
   * Indicates whether the instance types must support hibernation. When set to true, only instance
   * types that support hibernation are selected.
   */
  requireHibernateSupport?: boolean;
  networkInterfaceCount?: NetworkInterfaceCountRequest;
  /**
   * Indicates whether to include instance types with local storage. Set to included to allow local
   * storage, excluded to exclude it, or required to use only instances with local storage.
   */
  localStorage?: LocalStorage;
  /**
   * The local storage types to include. You can specify hdd for hard disk drives, ssd for solid
   * state drives, or both.
   */
  localStorageTypes?: LocalStorageType[];
  totalLocalStorageGb?: TotalLocalStorageGbRequest;
  baselineEbsBandwidthMbps?: BaselineEbsBandwidthMbpsRequest;
  /**
   * The accelerator types to include. You can specify gpu for graphics processing units, fpga for
   * field programmable gate arrays, or inference for machine learning inference accelerators.
   */
  acceleratorTypes?: AcceleratorType[];
  acceleratorCount?: AcceleratorCountRequest;
  /**
   * The accelerator manufacturers to include. You can specify nvidia, amd, amazon-web-services, or
   * xilinx depending on your accelerator requirements.
   */
  acceleratorManufacturers?: AcceleratorManufacturer[];
  /**
   * The specific accelerator names to include. For example, you can specify a100, v100, k80, or
   * other specific accelerator models.
   */
  acceleratorNames?: AcceleratorName[];
  acceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRequest;
  networkBandwidthGbps?: NetworkBandwidthGbpsRequest;
  /**
   * The instance types to include in the selection. When specified, Amazon ECS only considers these
   * instance types, subject to the other requirements specified.
   */
  allowedInstanceTypes?: string[];
  /**
   * The maximum price for Spot instances as a percentage of the optimal On-Demand price. This
   * provides more precise cost control for Spot instance selection.
   */
  maxSpotPriceAsPercentageOfOptimalOnDemandPrice?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRequirementsRequestSchema: Schema<InstanceRequirementsRequest> =
  s.object<InstanceRequirementsRequest>(
    {
      vCpuCount: vCpuCountRangeRequestSchema,
      memoryMiB: memoryMiBRequestSchema,
      cpuManufacturers: s.optional(s.array(s.lazy(() => cpuManufacturerSchema))),
      memoryGiBPerVCpu: s.optional(s.lazy(() => memoryGiBPerVCpuRequestSchema)),
      excludedInstanceTypes: s.optional(s.array(s.string())),
      instanceGenerations: s.optional(s.array(s.lazy(() => instanceGenerationSchema))),
      spotMaxPricePercentageOverLowestPrice: s.optional(s.int()),
      onDemandMaxPricePercentageOverLowestPrice: s.optional(s.int()),
      bareMetal: s.optional(s.lazy(() => bareMetalSchema)),
      burstablePerformance: s.optional(s.lazy(() => burstablePerformanceSchema)),
      requireHibernateSupport: s.optional(s.boolean()),
      networkInterfaceCount: s.optional(s.lazy(() => networkInterfaceCountRequestSchema)),
      localStorage: s.optional(s.lazy(() => localStorageSchema)),
      localStorageTypes: s.optional(s.array(s.lazy(() => localStorageTypeSchema))),
      totalLocalStorageGb: s.optional(s.lazy(() => totalLocalStorageGbRequestSchema)),
      baselineEbsBandwidthMbps: s.optional(s.lazy(() => baselineEbsBandwidthMbpsRequestSchema)),
      acceleratorTypes: s.optional(s.array(s.lazy(() => acceleratorTypeSchema))),
      acceleratorCount: s.optional(s.lazy(() => acceleratorCountRequestSchema)),
      acceleratorManufacturers: s.optional(s.array(s.lazy(() => acceleratorManufacturerSchema))),
      acceleratorNames: s.optional(s.array(s.lazy(() => acceleratorNameSchema))),
      acceleratorTotalMemoryMiB: s.optional(s.lazy(() => acceleratorTotalMemoryMiBRequestSchema)),
      networkBandwidthGbps: s.optional(s.lazy(() => networkBandwidthGbpsRequestSchema)),
      allowedInstanceTypes: s.optional(s.array(s.string())),
      maxSpotPriceAsPercentageOfOptimalOnDemandPrice: s.optional(s.int()),
      _keysMap: {
        totalLocalStorageGb: "totalLocalStorageGB",
      },
    },
    { additionalProperties: s.json() },
  );
