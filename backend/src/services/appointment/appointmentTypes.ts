/**
 * @types AppointmentTypes
 * @summary Type definitions for appointment domain
 * @domain appointment
 * @category business-logic
 */

export interface AppointmentEntity {
  id: string;
  idAccount: number;
  idClient: number;
  idBarber: number;
  idService: number;
  appointmentDate: Date;
  startTime: string;
  endTime: string;
  duration: number;
  status: AppointmentStatus;
  observations: string | null;
  dateCreated: Date;
  dateModified: Date;
  deleted: boolean;
}

export enum AppointmentStatus {
  Scheduled = 'agendado',
  Confirmed = 'confirmado',
  Completed = 'concluído',
  Cancelled = 'cancelado',
  NoShow = 'faltou',
}

export interface AppointmentCreateRequest {
  idAccount: number;
  idUser: number;
  idClient: number;
  idBarber: number;
  idService: number;
  appointmentDate: string;
  startTime: string;
  observations?: string | null;
}

export interface AppointmentUpdateRequest {
  idAccount: number;
  idUser: number;
  id: string;
  idClient?: number;
  idBarber?: number;
  idService?: number;
  appointmentDate?: string;
  startTime?: string;
  observations?: string | null;
}

export interface AppointmentCancelRequest {
  idAccount: number;
  idUser: number;
  id: string;
  cancellationReason: string;
}

export interface AppointmentListRequest {
  idAccount: number;
  idUser: number;
  startDate?: string;
  endDate?: string;
  idBarber?: number;
  idClient?: number;
  status?: AppointmentStatus;
}

export interface AvailabilityRequest {
  idAccount: number;
  idBarber: number;
  date: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BlockScheduleRequest {
  idAccount: number;
  idUser: number;
  idBarber: number;
  blockDate: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export interface ScheduleBlock {
  id: string;
  idBarber: number;
  blockDate: Date;
  startTime: string;
  endTime: string;
  reason: string;
  idUserCreated: number;
  dateCreated: Date;
}

export interface ReminderEntity {
  id: string;
  idAppointment: string;
  reminderType: '24h' | '2h';
  channels: string[];
  status: 'pendente' | 'enviado' | 'falha';
  dateSent: Date | null;
  message: string;
}
