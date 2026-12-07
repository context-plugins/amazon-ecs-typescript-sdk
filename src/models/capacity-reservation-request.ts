import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationPreferenceSchema, type ReservationPreference } from "./reservation-preference.js";

export type CapacityReservationRequest = {
  /** The ARN of the Capacity Reservation resource group in which to run the instance. */
  reservationGroupArn?: string;
  /**
   * The preference on when capacity reservations should be used. Valid values are:
   * RESERVATIONS_ONLY - Exclusively launch instances into capacity reservations that match the
   * instance requirements configured for the capacity provider. If none exist, instances will fail
   * to provision. RESERVATIONS_FIRST - Prefer to launch instances into a capacity reservation if
   * any exist that match the instance requirements configured for the capacity provider. If none
   * exist, fall back to launching instances On-Demand. RESERVATIONS_EXCLUDED - Avoid using capacity
   * reservations and launch exclusively On-Demand.
   */
  reservationPreference?: ReservationPreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationRequestSchema: Schema<CapacityReservationRequest> =
  s.object<CapacityReservationRequest>(
    {
      reservationGroupArn: s.optional(s.string()),
      reservationPreference: s.optional(s.lazy(() => reservationPreferenceSchema)),
    },
    { additionalProperties: s.json() },
  );
