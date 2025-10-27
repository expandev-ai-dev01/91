import { Router } from 'express';
import * as appointmentController from '@/api/v1/internal/appointment/controller';
import * as availabilityController from '@/api/v1/internal/availability/controller';
import * as scheduleBlockController from '@/api/v1/internal/schedule-block/controller';

const router = Router();

// Appointment routes
router.post('/appointment', appointmentController.createHandler);
router.get('/appointment', appointmentController.listHandler);
router.get('/appointment/:id', appointmentController.getHandler);
router.put('/appointment/:id', appointmentController.updateHandler);
router.delete('/appointment/:id', appointmentController.deleteHandler);

// Availability routes
router.get('/availability', availabilityController.getHandler);

// Schedule block routes
router.post('/schedule-block', scheduleBlockController.createHandler);

export default router;
