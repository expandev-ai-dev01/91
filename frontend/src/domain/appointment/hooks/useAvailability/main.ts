/**
 * @hook useAvailability
 * @summary Manages availability slots for a barber on a specific date
 * @domain appointment
 * @type domain-hook
 * @category data
 */

import { useQuery } from '@tanstack/react-query';
import { appointmentService } from '../../services/appointmentService';
import type { UseAvailabilityOptions, UseAvailabilityReturn } from './types';

export const useAvailability = (options: UseAvailabilityOptions): UseAvailabilityReturn => {
  const { idBarber, date, enabled = true } = options;

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['availability', idBarber, date],
    queryFn: () => appointmentService.getAvailability({ idBarber, date }),
    enabled: enabled && !!idBarber && !!date,
    staleTime: 1 * 60 * 1000,
  });

  return {
    slots: data || [],
    isLoading,
    error: error as Error | null,
    refetch,
  };
};
