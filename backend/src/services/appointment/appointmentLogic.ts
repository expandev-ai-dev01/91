/**
 * @summary
 * Business logic for appointment management without database persistence
 *
 * @module services/appointment
 */

import { v4 as uuidv4 } from 'uuid';
import {
  AppointmentEntity,
  AppointmentStatus,
  AppointmentCreateRequest,
  AppointmentUpdateRequest,
  AppointmentCancelRequest,
  AppointmentListRequest,
  AvailabilityRequest,
  TimeSlot,
  BlockScheduleRequest,
  ScheduleBlock,
  ReminderEntity,
} from './appointmentTypes';

// In-memory storage
const appointments: AppointmentEntity[] = [];
const scheduleBlocks: ScheduleBlock[] = [];
const reminders: ReminderEntity[] = [];

// Mock services data (would come from services module in real implementation)
const mockServices = new Map<number, { duration: number }>([
  [1, { duration: 30 }],
  [2, { duration: 60 }],
  [3, { duration: 90 }],
]);

/**
 * @summary
 * Get available time slots for a barber on a specific date
 *
 * @function getAvailableSlots
 * @module services/appointment
 *
 * @param {AvailabilityRequest} params - Availability request parameters
 *
 * @returns {Promise<TimeSlot[]>} Array of time slots with availability status
 *
 * @throws {Error} When date is invalid or barber doesn't exist
 */
export async function getAvailableSlots(params: AvailabilityRequest): Promise<TimeSlot[]> {
  const { idBarber, date } = params;
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  // Validate date range (today to 7 days ahead)
  if (selectedDate < today) {
    throw new Error('A data selecionada deve estar entre hoje e os próximos 7 dias');
  }

  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 7);
  if (selectedDate > maxDate) {
    throw new Error('A data selecionada deve estar entre hoje e os próximos 7 dias');
  }

  // Check if it's Sunday (0) or holiday (simplified - no holiday check)
  const dayOfWeek = selectedDate.getDay();
  if (dayOfWeek === 0) {
    return [];
  }

  // Define working hours based on day
  const isSaturday = dayOfWeek === 6;
  const startHour = 9;
  const endHour = isSaturday ? 16 : 19;

  // Generate 30-minute slots
  const slots: TimeSlot[] = [];
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

      // Check if slot is blocked
      const isBlocked = scheduleBlocks.some((block) => {
        const blockDate = new Date(block.blockDate);
        blockDate.setHours(0, 0, 0, 0);
        return (
          block.idBarber === idBarber &&
          blockDate.getTime() === selectedDate.getTime() &&
          time >= block.startTime &&
          time < block.endTime
        );
      });

      // Check if slot is occupied
      const isOccupied = appointments.some((apt) => {
        const aptDate = new Date(apt.appointmentDate);
        aptDate.setHours(0, 0, 0, 0);
        return (
          apt.idBarber === idBarber &&
          aptDate.getTime() === selectedDate.getTime() &&
          apt.status !== AppointmentStatus.Cancelled &&
          time >= apt.startTime &&
          time < apt.endTime
        );
      });

      slots.push({
        time,
        available: !isBlocked && !isOccupied,
      });
    }
  }

  return slots;
}

/**
 * @summary
 * Create a new appointment
 *
 * @function appointmentCreate
 * @module services/appointment
 *
 * @param {AppointmentCreateRequest} params - Appointment creation parameters
 *
 * @returns {Promise<AppointmentEntity>} Created appointment entity
 *
 * @throws {Error} When validation fails or slot is unavailable
 */
export async function appointmentCreate(
  params: AppointmentCreateRequest
): Promise<AppointmentEntity> {
  const {
    idAccount,
    idUser,
    idClient,
    idBarber,
    idService,
    appointmentDate,
    startTime,
    observations,
  } = params;

  // Validate 3-hour minimum advance
  const appointmentDateTime = new Date(`${appointmentDate}T${startTime}`);
  const now = new Date();
  const threeHoursFromNow = new Date(now.getTime() + 3 * 60 * 60 * 1000);

  if (appointmentDateTime < threeHoursFromNow) {
    throw new Error('O agendamento deve ter no mínimo 3 horas de antecedência');
  }

  // Get service duration
  const service = mockServices.get(idService);
  if (!service) {
    throw new Error('O serviço selecionado não existe ou está inativo');
  }

  const duration = service.duration;
  const [hours, minutes] = startTime.split(':').map(Number);
  const endMinutes = minutes + duration;
  const endHours = hours + Math.floor(endMinutes / 60);
  const endTime = `${endHours.toString().padStart(2, '0')}:${(endMinutes % 60)
    .toString()
    .padStart(2, '0')}`;

  // Check availability
  const slots = await getAvailableSlots({ idAccount, idBarber, date: appointmentDate });
  const isAvailable = slots.some((slot) => slot.time === startTime && slot.available);

  if (!isAvailable) {
    throw new Error('O horário selecionado não está disponível');
  }

  // Create appointment
  const appointment: AppointmentEntity = {
    id: uuidv4(),
    idAccount,
    idClient,
    idBarber,
    idService,
    appointmentDate: new Date(appointmentDate),
    startTime,
    endTime,
    duration,
    status: AppointmentStatus.Scheduled,
    observations: observations || null,
    dateCreated: new Date(),
    dateModified: new Date(),
    deleted: false,
  };

  appointments.push(appointment);

  // Schedule reminders
  await scheduleReminders(appointment);

  return appointment;
}

/**
 * @summary
 * List appointments with filters
 *
 * @function appointmentList
 * @module services/appointment
 *
 * @param {AppointmentListRequest} params - List filter parameters
 *
 * @returns {Promise<AppointmentEntity[]>} Array of appointments
 */
export async function appointmentList(
  params: AppointmentListRequest
): Promise<AppointmentEntity[]> {
  const { idAccount, startDate, endDate, idBarber, idClient, status } = params;

  let filtered = appointments.filter((apt) => apt.idAccount === idAccount && !apt.deleted);

  if (startDate) {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    filtered = filtered.filter((apt) => {
      const aptDate = new Date(apt.appointmentDate);
      aptDate.setHours(0, 0, 0, 0);
      return aptDate >= start;
    });
  }

  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    filtered = filtered.filter((apt) => {
      const aptDate = new Date(apt.appointmentDate);
      aptDate.setHours(23, 59, 59, 999);
      return aptDate <= end;
    });
  }

  if (idBarber) {
    filtered = filtered.filter((apt) => apt.idBarber === idBarber);
  }

  if (idClient) {
    filtered = filtered.filter((apt) => apt.idClient === idClient);
  }

  if (status) {
    filtered = filtered.filter((apt) => apt.status === status);
  }

  return filtered.sort((a, b) => {
    const dateCompare = a.appointmentDate.getTime() - b.appointmentDate.getTime();
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });
}

/**
 * @summary
 * Get appointment by ID
 *
 * @function appointmentGet
 * @module services/appointment
 *
 * @param {string} id - Appointment ID
 * @param {number} idAccount - Account ID
 *
 * @returns {Promise<AppointmentEntity>} Appointment entity
 *
 * @throws {Error} When appointment not found
 */
export async function appointmentGet(id: string, idAccount: number): Promise<AppointmentEntity> {
  const appointment = appointments.find(
    (apt) => apt.id === id && apt.idAccount === idAccount && !apt.deleted
  );

  if (!appointment) {
    throw new Error('O agendamento selecionado não existe');
  }

  return appointment;
}

/**
 * @summary
 * Update appointment
 *
 * @function appointmentUpdate
 * @module services/appointment
 *
 * @param {AppointmentUpdateRequest} params - Update parameters
 *
 * @returns {Promise<AppointmentEntity>} Updated appointment entity
 *
 * @throws {Error} When appointment not found or validation fails
 */
export async function appointmentUpdate(
  params: AppointmentUpdateRequest
): Promise<AppointmentEntity> {
  const { idAccount, id, idClient, idBarber, idService, appointmentDate, startTime, observations } =
    params;

  const appointment = await appointmentGet(id, idAccount);

  if (idClient !== undefined) appointment.idClient = idClient;
  if (idBarber !== undefined) appointment.idBarber = idBarber;
  if (idService !== undefined) {
    const service = mockServices.get(idService);
    if (!service) {
      throw new Error('O serviço selecionado não existe ou está inativo');
    }
    appointment.idService = idService;
    appointment.duration = service.duration;
  }
  if (appointmentDate !== undefined) appointment.appointmentDate = new Date(appointmentDate);
  if (startTime !== undefined) {
    appointment.startTime = startTime;
    const [hours, minutes] = startTime.split(':').map(Number);
    const endMinutes = minutes + appointment.duration;
    const endHours = hours + Math.floor(endMinutes / 60);
    appointment.endTime = `${endHours.toString().padStart(2, '0')}:${(endMinutes % 60)
      .toString()
      .padStart(2, '0')}`;
  }
  if (observations !== undefined) appointment.observations = observations;

  appointment.dateModified = new Date();

  return appointment;
}

/**
 * @summary
 * Cancel appointment
 *
 * @function appointmentCancel
 * @module services/appointment
 *
 * @param {AppointmentCancelRequest} params - Cancellation parameters
 *
 * @returns {Promise<AppointmentEntity>} Cancelled appointment entity
 *
 * @throws {Error} When appointment not found or cancellation not allowed
 */
export async function appointmentCancel(
  params: AppointmentCancelRequest
): Promise<AppointmentEntity> {
  const { idAccount, id, cancellationReason } = params;

  const appointment = await appointmentGet(id, idAccount);

  // Validate 3-hour minimum advance for cancellation
  const appointmentDateTime = new Date(
    `${appointment.appointmentDate.toISOString().split('T')[0]}T${appointment.startTime}`
  );
  const now = new Date();
  const threeHoursFromNow = new Date(now.getTime() + 3 * 60 * 60 * 1000);

  if (appointmentDateTime < threeHoursFromNow) {
    throw new Error('O prazo mínimo para cancelamento é de 3 horas antes do horário agendado');
  }

  appointment.status = AppointmentStatus.Cancelled;
  appointment.observations = `${
    appointment.observations || ''
  } | Cancelado: ${cancellationReason}`.trim();
  appointment.dateModified = new Date();

  // Cancel pending reminders
  reminders
    .filter((r) => r.idAppointment === id && r.status === 'pendente')
    .forEach((r) => (r.status = 'falha'));

  return appointment;
}

/**
 * @summary
 * Block schedule for a barber
 *
 * @function blockSchedule
 * @module services/appointment
 *
 * @param {BlockScheduleRequest} params - Block schedule parameters
 *
 * @returns {Promise<ScheduleBlock>} Created schedule block
 *
 * @throws {Error} When validation fails or conflicts exist
 */
export async function blockSchedule(params: BlockScheduleRequest): Promise<ScheduleBlock> {
  const { idAccount, idUser, idBarber, blockDate, startTime, endTime, reason } = params;

  // Validate time range
  if (startTime >= endTime) {
    throw new Error('O horário de término deve ser posterior ao horário de início');
  }

  // Check for existing appointments in the period
  const conflictingAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.appointmentDate);
    aptDate.setHours(0, 0, 0, 0);
    const blockDateObj = new Date(blockDate);
    blockDateObj.setHours(0, 0, 0, 0);

    return (
      apt.idBarber === idBarber &&
      aptDate.getTime() === blockDateObj.getTime() &&
      apt.status !== AppointmentStatus.Cancelled &&
      !(apt.endTime <= startTime || apt.startTime >= endTime)
    );
  });

  if (conflictingAppointments.length > 0) {
    throw new Error('Existem agendamentos confirmados no período selecionado');
  }

  const block: ScheduleBlock = {
    id: uuidv4(),
    idBarber,
    blockDate: new Date(blockDate),
    startTime,
    endTime,
    reason,
    idUserCreated: idUser,
    dateCreated: new Date(),
  };

  scheduleBlocks.push(block);

  return block;
}

/**
 * @summary
 * Schedule reminders for an appointment
 *
 * @function scheduleReminders
 * @module services/appointment
 *
 * @param {AppointmentEntity} appointment - Appointment entity
 *
 * @returns {Promise<void>}
 */
async function scheduleReminders(appointment: AppointmentEntity): Promise<void> {
  const appointmentDateTime = new Date(
    `${appointment.appointmentDate.toISOString().split('T')[0]}T${appointment.startTime}`
  );

  // 24h reminder
  const reminder24h: ReminderEntity = {
    id: uuidv4(),
    idAppointment: appointment.id,
    reminderType: '24h',
    channels: ['email', 'sms'],
    status: 'pendente',
    dateSent: null,
    message: `Lembrete: Você tem um agendamento amanhã às ${appointment.startTime}`,
  };

  // 2h reminder
  const reminder2h: ReminderEntity = {
    id: uuidv4(),
    idAppointment: appointment.id,
    reminderType: '2h',
    channels: ['email', 'sms'],
    status: 'pendente',
    dateSent: null,
    message: `Lembrete: Seu agendamento é daqui a 2 horas, às ${appointment.startTime}`,
  };

  reminders.push(reminder24h, reminder2h);
}
