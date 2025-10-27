/**
 * @types AppointmentFormTypes
 * @summary Type definitions for AppointmentForm component
 * @domain appointment
 * @category components
 */

import type { CreateAppointmentDto } from '../../types';

export interface AppointmentFormProps {
  onSubmit: (data: CreateAppointmentDto) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export interface AppointmentFormData {
  idClient: string;
  idBarber: string;
  idService: string;
  appointmentDate: string;
  startTime: string;
  observations: string;
}
