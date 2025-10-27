/**
 * @types AvailabilityCalendarTypes
 * @summary Type definitions for AvailabilityCalendar component
 * @domain appointment
 * @category components
 */

import type { TimeSlot } from '../../types';

export interface AvailabilityCalendarProps {
  idBarber: number;
  date: string;
  onSlotSelect?: (slot: TimeSlot) => void;
}
