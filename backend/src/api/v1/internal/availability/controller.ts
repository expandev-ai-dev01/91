import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '@/utils/response';
import { getAvailableSlots } from '@/services/appointment';
import { zDateString, zFK } from '@/utils/validation';

/**
 * @api {get} /internal/availability Get Available Slots
 * @apiName GetAvailableSlots
 * @apiGroup Availability
 * @apiVersion 1.0.0
 *
 * @apiDescription Get available time slots for a barber on a specific date
 *
 * @apiParam {Number} idBarber Barber identifier
 * @apiParam {String} date Date to check availability (YYYY-MM-DD)
 *
 * @apiSuccess {Array} data Array of time slots with availability status
 *
 * @apiError {String} ValidationError Invalid parameters
 */
export async function getHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const querySchema = z.object({
      idBarber: z.coerce.number().int().positive(),
      date: zDateString,
    });

    const validated = querySchema.parse(req.query);

    // Mock authentication data
    const idAccount = 1;

    const slots = await getAvailableSlots({
      idAccount,
      ...validated,
    });

    res.json(successResponse(slots));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Validation failed', 'VALIDATION_ERROR', error.errors));
    } else {
      res.status(400).json(errorResponse(error.message, 'BUSINESS_ERROR'));
    }
  }
}
