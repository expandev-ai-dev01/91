import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '@/utils/response';
import { blockSchedule } from '@/services/appointment';
import { zDateString, zTime, zFK, zString } from '@/utils/validation';

/**
 * @api {post} /internal/schedule-block Block Schedule
 * @apiName BlockSchedule
 * @apiGroup ScheduleBlock
 * @apiVersion 1.0.0
 *
 * @apiDescription Block time slots in a barber's schedule
 *
 * @apiParam {Number} idBarber Barber identifier
 * @apiParam {String} blockDate Date to block (YYYY-MM-DD)
 * @apiParam {String} startTime Start time (HH:MM)
 * @apiParam {String} endTime End time (HH:MM)
 * @apiParam {String} reason Reason for blocking
 *
 * @apiSuccess {Object} data Created schedule block
 *
 * @apiError {String} ValidationError Invalid parameters
 * @apiError {String} ConflictError Existing appointments in period
 */
export async function createHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const bodySchema = z.object({
      idBarber: zFK,
      blockDate: zDateString,
      startTime: zTime,
      endTime: zTime,
      reason: zString.max(200, 'Reason too long'),
    });

    const validated = bodySchema.parse(req.body);

    // Mock authentication data (admin only)
    const idAccount = 1;
    const idUser = 1;

    const block = await blockSchedule({
      idAccount,
      idUser,
      ...validated,
    });

    res.status(201).json(successResponse(block));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(400).json(errorResponse(error.message, 'BUSINESS_ERROR'));
    }
  }
}
