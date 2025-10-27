/**
 * @types AppointmentTypes
 * @summary Type definitions for appointment domain
 * @domain appointment
 * @category types
 */

export interface Appointment {
  id: string;
  idClient: number;
  idBarber: number;
  idService: number;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: 'agendado' | 'confirmado' | 'concluído' | 'cancelado' | 'faltou';
  observations?: string;
  createdAt: string;
  clientName?: string;
  barberName?: string;
  serviceName?: string;
}

export interface CreateAppointmentDto {
  idClient: number;
  idBarber: number;
  idService: number;
  appointmentDate: string;
  startTime: string;
  observations?: string;
}

export interface UpdateAppointmentDto {
  idClient?: number;
  idBarber?: number;
  idService?: number;
  appointmentDate?: string;
  startTime?: string;
  observations?: string;
}

export interface AppointmentListParams {
  startDate?: string;
  endDate?: string;
  idBarber?: number;
  idClient?: number;
  status?: 'agendado' | 'confirmado' | 'concluído' | 'cancelado' | 'faltou';
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

export interface AvailabilityParams {
  idBarber: number;
  date: string;
}

export interface ScheduleBlock {
  id: string;
  idBarber: number;
  blockDate: string;
  startTime: string;
  endTime: string;
  reason: string;
  createdAt: string;
}

export interface CreateScheduleBlockDto {
  idBarber: number;
  blockDate: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export interface CancelAppointmentDto {
  cancellationReason: string;
}
