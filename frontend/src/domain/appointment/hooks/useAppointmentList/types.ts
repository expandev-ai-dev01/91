/**
 * @types UseAppointmentListTypes
 * @summary Type definitions for useAppointmentList hook
 * @domain appointment
 * @category hooks
 */

import type { Appointment, AppointmentListParams } from '../../types';

export interface UseAppointmentListOptions {
  filters?: AppointmentListParams;
  enabled?: boolean;
}

export interface UseAppointmentListReturn {
  appointments: Appointment[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
