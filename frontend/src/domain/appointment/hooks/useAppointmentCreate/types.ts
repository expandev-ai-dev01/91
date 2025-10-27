/**
 * @types UseAppointmentCreateTypes
 * @summary Type definitions for useAppointmentCreate hook
 * @domain appointment
 * @category hooks
 */

import type { Appointment, CreateAppointmentDto } from '../../types';

export interface UseAppointmentCreateOptions {
  onSuccess?: (appointment: Appointment) => void;
  onError?: (error: Error) => void;
}

export interface UseAppointmentCreateReturn {
  create: (data: CreateAppointmentDto) => Promise<Appointment>;
  isCreating: boolean;
  error: Error | null;
}
