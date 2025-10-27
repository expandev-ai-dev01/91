/**
 * @page AppointmentsPage
 * @summary Main appointments management page
 * @domain appointment
 * @type list-page
 * @category management
 *
 * @routing
 * - Path: /dashboard/appointments
 * - Guards: Authentication required
 *
 * @layout
 * - Layout: DashboardLayout
 * - Sections: Filters, List, Actions
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppointmentList } from '@/domain/appointment/hooks/useAppointmentList';
import { useAppointmentCancel } from '@/domain/appointment/hooks/useAppointmentCancel';
import { AppointmentList } from '@/domain/appointment/components/AppointmentList';
import { Button } from '@/core/components/Button';
import { Input } from '@/core/components/Input';
import type { Appointment, AppointmentListParams } from '@/domain/appointment/types';

export const AppointmentsPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<AppointmentListParams>({});
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [cancellationReason, setCancellationReason] = useState('');

  const { appointments, isLoading, refetch } = useAppointmentList({ filters });
  const { cancel, isCanceling } = useAppointmentCancel({
    onSuccess: () => {
      setShowCancelModal(false);
      setSelectedAppointment(null);
      setCancellationReason('');
      refetch();
    },
  });

  const handleCancelClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowCancelModal(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedAppointment || !cancellationReason.trim()) {
      return;
    }

    try {
      await cancel(selectedAppointment.id, { cancellationReason });
    } catch (error: unknown) {
      console.error('Error canceling appointment:', error);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Agendamentos</h1>
        <Button variant="primary" onClick={() => navigate('/dashboard/appointments/new')}>
          Novo Agendamento
        </Button>
      </div>

      <div className="mb-6 rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Filtros</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            label="Data Inicial"
            type="text"
            placeholder="YYYY-MM-DD"
            value={filters.startDate || ''}
            onChange={(value) => setFilters({ ...filters, startDate: value })}
          />
          <Input
            label="Data Final"
            type="text"
            placeholder="YYYY-MM-DD"
            value={filters.endDate || ''}
            onChange={(value) => setFilters({ ...filters, endDate: value })}
          />
          <div className="w-full">
            <label className="mb-2 block text-sm font-medium text-gray-700">Status</label>
            <select
              value={filters.status || ''}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  status: e.target.value as any,
                })
              }
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <option value="">Todos</option>
              <option value="agendado">Agendado</option>
              <option value="confirmado">Confirmado</option>
              <option value="concluído">Concluído</option>
              <option value="cancelado">Cancelado</option>
              <option value="faltou">Faltou</option>
            </select>
          </div>
        </div>
      </div>

      <AppointmentList
        appointments={appointments}
        isLoading={isLoading}
        onView={(appointment) => navigate(`/dashboard/appointments/${appointment.id}`)}
        onCancel={handleCancelClick}
      />

      {showCancelModal && selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Cancelar Agendamento</h2>
            <p className="mb-4 text-gray-600">
              Tem certeza que deseja cancelar o agendamento de{' '}
              <strong>
                {selectedAppointment.clientName || `Cliente #${selectedAppointment.idClient}`}
              </strong>
              ?
            </p>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Motivo do Cancelamento *
              </label>
              <textarea
                value={cancellationReason}
                onChange={(e) => setCancellationReason(e.target.value)}
                placeholder="Informe o motivo do cancelamento"
                rows={3}
                maxLength={200}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              />
              <p className="mt-1 text-sm text-gray-500">
                {cancellationReason.length}/200 caracteres
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="danger"
                fullWidth
                onClick={handleCancelConfirm}
                isLoading={isCanceling}
                isDisabled={!cancellationReason.trim()}
              >
                Confirmar Cancelamento
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setShowCancelModal(false);
                  setSelectedAppointment(null);
                  setCancellationReason('');
                }}
              >
                Voltar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsPage;
