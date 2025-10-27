/**
 * @types AppointmentListTypes
 * @summary Type definitions for AppointmentList component
 * @domain appointment
 * @category components
 */

import type { Appointment } from '../../types';

export interface AppointmentListProps {
  appointments: Appointment[];
  isLoading?: boolean;
  onView?: (appointment: Appointment) => void;
  onCancel?: (appointment: Appointment) => void;
}
