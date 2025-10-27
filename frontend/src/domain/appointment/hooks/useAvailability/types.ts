/**
 * @types UseAvailabilityTypes
 * @summary Type definitions for useAvailability hook
 * @domain appointment
 * @category hooks
 */

import type { TimeSlot, AvailabilityParams } from '../../types';

export interface UseAvailabilityOptions extends AvailabilityParams {
  enabled?: boolean;
}

export interface UseAvailabilityReturn {
  slots: TimeSlot[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
