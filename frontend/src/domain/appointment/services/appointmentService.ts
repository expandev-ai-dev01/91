/**
 * @service appointmentService
 * @summary Appointment management service for authenticated endpoints
 * @domain appointment
 * @type rest-service
 * @apiContext internal
 *
 * @description
 * All methods in this service use authenticatedClient which targets:
 * /api/v1/internal/appointment/...
 *
 * Authentication token is automatically added by interceptor.
 */

import { authenticatedClient } from '@/core/lib/api';
import type {
  Appointment,
  CreateAppointmentDto,
  UpdateAppointmentDto,
  AppointmentListParams,
  TimeSlot,
  AvailabilityParams,
  CreateScheduleBlockDto,
  ScheduleBlock,
  CancelAppointmentDto,
} from '../types';

export const appointmentService = {
  /**
   * @endpoint GET /api/v1/internal/appointment
   * @summary Fetches list of appointments with filters
   */
  async list(params?: AppointmentListParams): Promise<Appointment[]> {
    const response = await authenticatedClient.get('/appointment', { params });
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/internal/appointment/:id
   * @summary Fetches single appointment by ID
   */
  async getById(id: string): Promise<Appointment> {
    const response = await authenticatedClient.get(`/appointment/${id}`);
    return response.data.data;
  },

  /**
   * @endpoint POST /api/v1/internal/appointment
   * @summary Creates new appointment
   */
  async create(data: CreateAppointmentDto): Promise<Appointment> {
    const response = await authenticatedClient.post('/appointment', data);
    return response.data.data;
  },

  /**
   * @endpoint PUT /api/v1/internal/appointment/:id
   * @summary Updates existing appointment
   */
  async update(id: string, data: UpdateAppointmentDto): Promise<Appointment> {
    const response = await authenticatedClient.put(`/appointment/${id}`, data);
    return response.data.data;
  },

  /**
   * @endpoint DELETE /api/v1/internal/appointment/:id
   * @summary Cancels appointment
   */
  async cancel(id: string, data: CancelAppointmentDto): Promise<Appointment> {
    const response = await authenticatedClient.delete(`/appointment/${id}`, { data });
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/internal/availability
   * @summary Gets available time slots for a barber on a specific date
   */
  async getAvailability(params: AvailabilityParams): Promise<TimeSlot[]> {
    const response = await authenticatedClient.get('/availability', { params });
    return response.data.data;
  },

  /**
   * @endpoint POST /api/v1/internal/schedule-block
   * @summary Blocks time slots in a barber's schedule
   */
  async blockSchedule(data: CreateScheduleBlockDto): Promise<ScheduleBlock> {
    const response = await authenticatedClient.post('/schedule-block', data);
    return response.data.data;
  },
};
