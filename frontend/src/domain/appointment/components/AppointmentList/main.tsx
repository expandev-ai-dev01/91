/**
 * @component AppointmentList
 * @summary Displays a list of appointments with actions
 * @domain appointment
 * @type domain-component
 * @category display
 */

import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import type { AppointmentListProps } from './types';

export const AppointmentList = (props: AppointmentListProps) => {
  const { appointments, isLoading, onView, onCancel } = props;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (appointments.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <p className="text-gray-600">Nenhum agendamento encontrado.</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const colors = {
      agendado: 'bg-blue-100 text-blue-800',
      confirmado: 'bg-green-100 text-green-800',
      concluído: 'bg-gray-100 text-gray-800',
      cancelado: 'bg-red-100 text-red-800',
      faltou: 'bg-orange-100 text-orange-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      agendado: 'Agendado',
      confirmado: 'Confirmado',
      concluído: 'Concluído',
      cancelado: 'Cancelado',
      faltou: 'Faltou',
    };
    return labels[status as keyof typeof labels] || status;
  };

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {appointment.clientName || `Cliente #${appointment.idClient}`}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(
                    appointment.status
                  )}`}
                >
                  {getStatusLabel(appointment.status)}
                </span>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Barbeiro:</span>{' '}
                  {appointment.barberName || `#${appointment.idBarber}`}
                </p>
                <p>
                  <span className="font-medium">Serviço:</span>{' '}
                  {appointment.serviceName || `#${appointment.idService}`}
                </p>
                <p>
                  <span className="font-medium">Data:</span>{' '}
                  {format(new Date(appointment.appointmentDate), "dd 'de' MMMM 'de' yyyy", {
                    locale: ptBR,
                  })}
                </p>
                <p>
                  <span className="font-medium">Horário:</span> {appointment.startTime} -{' '}
                  {appointment.endTime}
                </p>
                {appointment.observations && (
                  <p>
                    <span className="font-medium">Observações:</span> {appointment.observations}
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              {onView && (
                <button
                  onClick={() => onView(appointment)}
                  className="rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 transition-colors"
                >
                  Ver
                </button>
              )}
              {onCancel && appointment.status === 'agendado' && (
                <button
                  onClick={() => onCancel(appointment)}
                  className="rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 transition-colors"
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
