/**
 * @component AvailabilityCalendar
 * @summary Displays available time slots for a barber on a specific date
 * @domain appointment
 * @type domain-component
 * @category display
 */

import { useAvailability } from '../../hooks/useAvailability';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import { ErrorMessage } from '@/core/components/ErrorMessage';
import type { AvailabilityCalendarProps } from './types';

export const AvailabilityCalendar = (props: AvailabilityCalendarProps) => {
  const { idBarber, date, onSlotSelect } = props;

  const { slots, isLoading, error, refetch } = useAvailability({
    idBarber,
    date,
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Erro ao carregar disponibilidade"
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  if (slots.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-600">Nenhum horário disponível para esta data.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Horários Disponíveis</h3>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {slots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => slot.available && onSlotSelect?.(slot)}
            disabled={!slot.available}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              slot.available
                ? 'bg-blue-100 text-blue-900 hover:bg-blue-200'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
};
