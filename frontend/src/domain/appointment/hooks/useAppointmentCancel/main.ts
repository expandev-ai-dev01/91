/**
 * @hook useAppointmentCancel
 * @summary Manages appointment cancellation
 * @domain appointment
 * @type domain-hook
 * @category data
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentService } from '../../services/appointmentService';
import type { UseAppointmentCancelOptions, UseAppointmentCancelReturn } from './types';

export const useAppointmentCancel = (
  options: UseAppointmentCancelOptions = {}
): UseAppointmentCancelReturn => {
  const queryClient = useQueryClient();
  const { onSuccess, onError } = options;

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => appointmentService.cancel(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      onSuccess?.(data);
    },
    onError: (err: Error) => {
      onError?.(err);
    },
  });

  return {
    cancel: (id, data) => mutateAsync({ id, data }),
    isCanceling: isPending,
    error: error as Error | null,
  };
};
