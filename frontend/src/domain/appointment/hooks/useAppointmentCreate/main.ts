/**
 * @hook useAppointmentCreate
 * @summary Manages appointment creation with optimistic updates
 * @domain appointment
 * @type domain-hook
 * @category data
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentService } from '../../services/appointmentService';
import type { UseAppointmentCreateOptions, UseAppointmentCreateReturn } from './types';

export const useAppointmentCreate = (
  options: UseAppointmentCreateOptions = {}
): UseAppointmentCreateReturn => {
  const queryClient = useQueryClient();
  const { onSuccess, onError } = options;

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: appointmentService.create,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      onSuccess?.(data);
    },
    onError: (err: Error) => {
      onError?.(err);
    },
  });

  return {
    create: mutateAsync,
    isCreating: isPending,
    error: error as Error | null,
  };
};
