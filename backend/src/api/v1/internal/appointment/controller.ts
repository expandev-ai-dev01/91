import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '@/utils/response';
import {
  appointmentCreate,
  appointmentList,
  appointmentGet,
  appointmentUpdate,
  appointmentCancel,
  AppointmentStatus,
} from '@/services/appointment';
import { zString, zDateString, zTime, zFK, zNullableString } from '@/utils/validation';

/**
 * @api {post} /internal/appointment Create Appointment
 * @apiName CreateAppointment
 * @apiGroup Appointment
 * @apiVersion 1.0.0
 *
 * @apiDescription Creates a new appointment with validation
 *
 * @apiParam {Number} idClient Client identifier
 * @apiParam {Number} idBarber Barber identifier
 * @apiParam {Number} idService Service identifier
 * @apiParam {String} appointmentDate Appointment date (YYYY-MM-DD)
 * @apiParam {String} startTime Start time (HH:MM)
 * @apiParam {String} [observations] Optional observations
 *
 * @apiSuccess {Object} data Created appointment
 *
 * @apiError {String} ValidationError Invalid parameters
 * @apiError {String} BusinessRuleError Business rule violation
 */
export async function createHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const bodySchema = z.object({
      idClient: zFK,
      idBarber: zFK,
      idService: zFK,
      appointmentDate: zDateString,
      startTime: zTime,
      observations: zNullableString(200),
    });

    const validated = bodySchema.parse(req.body);

    // Mock authentication data
    const idAccount = 1;
    const idUser = 1;

    const appointment = await appointmentCreate({
      idAccount,
      idUser,
      idBarber: validated.idBarber,
      idClient: validated.idClient,
      idService: validated.idService,
      appointmentDate: validated.appointmentDate,
      startTime: validated.startTime,
      observations: validated.observations,
    });

    res.status(201).json(successResponse(appointment));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(400).json(errorResponse(error.message, 'BUSINESS_ERROR'));
    }
  }
}

/**
 * @api {get} /internal/appointment List Appointments
 * @apiName ListAppointments
 * @apiGroup Appointment
 * @apiVersion 1.0.0
 *
 * @apiDescription List appointments with optional filters
 *
 * @apiParam {String} [startDate] Filter start date
 * @apiParam {String} [endDate] Filter end date
 * @apiParam {Number} [idBarber] Filter by barber
 * @apiParam {Number} [idClient] Filter by client
 * @apiParam {String} [status] Filter by status
 *
 * @apiSuccess {Array} data Array of appointments
 */
export async function listHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const querySchema = z.object({
      startDate: zDateString.optional(),
      endDate: zDateString.optional(),
      idBarber: z.coerce.number().int().positive().optional(),
      idClient: z.coerce.number().int().positive().optional(),
      status: z.nativeEnum(AppointmentStatus).optional(),
    });

    const validated = querySchema.parse(req.query);

    // Mock authentication data
    const idAccount = 1;
    const idUser = 1;

    const appointments = await appointmentList({
      idAccount,
      idUser,
      ...validated,
    });

    res.json(successResponse(appointments));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /internal/appointment/:id Get Appointment
 * @apiName GetAppointment
 * @apiGroup Appointment
 * @apiVersion 1.0.0
 *
 * @apiDescription Get appointment by ID
 *
 * @apiParam {String} id Appointment ID
 *
 * @apiSuccess {Object} data Appointment details
 *
 * @apiError {String} NotFoundError Appointment not found
 */
export async function getHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: zString,
    });

    const validated = paramsSchema.parse(req.params);

    // Mock authentication data
    const idAccount = 1;

    const appointment = await appointmentGet(validated.id, idAccount);

    res.json(successResponse(appointment));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(404).json(errorResponse(error.message, 'NOT_FOUND'));
    }
  }
}

/**
 * @api {put} /internal/appointment/:id Update Appointment
 * @apiName UpdateAppointment
 * @apiGroup Appointment
 * @apiVersion 1.0.0
 *
 * @apiDescription Update appointment details
 *
 * @apiParam {String} id Appointment ID
 * @apiParam {Number} [idClient] Client identifier
 * @apiParam {Number} [idBarber] Barber identifier
 * @apiParam {Number} [idService] Service identifier
 * @apiParam {String} [appointmentDate] Appointment date
 * @apiParam {String} [startTime] Start time
 * @apiParam {String} [observations] Observations
 *
 * @apiSuccess {Object} data Updated appointment
 */
export async function updateHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: zString,
    });

    const bodySchema = z.object({
      idClient: zFK.optional(),
      idBarber: zFK.optional(),
      idService: zFK.optional(),
      appointmentDate: zDateString.optional(),
      startTime: zTime.optional(),
      observations: zNullableString(200).optional(),
    });

    const validatedParams = paramsSchema.parse(req.params);
    const validatedBody = bodySchema.parse(req.body);

    // Mock authentication data
    const idAccount = 1;
    const idUser = 1;

    const appointment = await appointmentUpdate({
      idAccount,
      idUser,
      id: validatedParams.id,
      ...validatedBody,
    });

    res.json(successResponse(appointment));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(400).json(errorResponse(error.message, 'BUSINESS_ERROR'));
    }
  }
}

/**
 * @api {delete} /internal/appointment/:id Cancel Appointment
 * @apiName CancelAppointment
 * @apiGroup Appointment
 * @apiVersion 1.0.0
 *
 * @apiDescription Cancel an appointment
 *
 * @apiParam {String} id Appointment ID
 * @apiParam {String} cancellationReason Reason for cancellation
 *
 * @apiSuccess {Object} data Cancelled appointment
 */
export async function deleteHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: zString,
    });

    const bodySchema = z.object({
      cancellationReason: zString.max(200, 'Cancellation reason too long'),
    });

    const validatedParams = paramsSchema.parse(req.params);
    const validatedBody = bodySchema.parse(req.body);

    // Mock authentication data
    const idAccount = 1;
    const idUser = 1;

    const appointment = await appointmentCancel({
      idAccount,
      idUser,
      id: validatedParams.id,
      cancellationReason: validatedBody.cancellationReason,
    });

    res.json(successResponse(appointment));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(400).json(errorResponse(error.message, 'BUSINESS_ERROR'));
    }
  }
}
