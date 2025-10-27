/**
 * @types UseAppointmentCancelTypes
 * @summary Type definitions for useAppointmentCancel hook
 * @domain appointment
 * @category hooks
 */

import type { Appointment, CancelAppointmentDto } from '../../types';

export interface UseAppointmentCancelOptions {
  onSuccess?: (appointment: Appointment) => void;
  onError?: (error: Error) => void;
}

export interface UseAppointmentCancelReturn {
  cancel: (id: string, data: CancelAppointmentDto) => Promise<Appointment>;
  isCanceling: boolean;
  error: Error | null;
}
