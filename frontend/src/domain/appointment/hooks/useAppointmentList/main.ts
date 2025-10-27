/**
 * @hook useAppointmentList
 * @summary Manages appointment list with filtering and caching
 * @domain appointment
 * @type domain-hook
 * @category data
 */

import { useQuery } from '@tanstack/react-query';
import { appointmentService } from '../../services/appointmentService';
import type { UseAppointmentListOptions, UseAppointmentListReturn } from './types';

export const useAppointmentList = (
  options: UseAppointmentListOptions = {}
): UseAppointmentListReturn => {
  const { filters, enabled = true } = options;

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['appointments', filters],
    queryFn: () => appointmentService.list(filters),
    enabled,
    staleTime: 2 * 60 * 1000,
  });

  return {
    appointments: data || [],
    isLoading,
    error: error as Error | null,
    refetch,
  };
};
