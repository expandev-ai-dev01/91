/**
 * @page AppointmentNewPage
 * @summary Page for creating new appointments
 * @domain appointment
 * @type form-page
 * @category management
 *
 * @routing
 * - Path: /dashboard/appointments/new
 * - Guards: Authentication required
 *
 * @layout
 * - Layout: DashboardLayout
 * - Sections: Form, Availability
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppointmentCreate } from '@/domain/appointment/hooks/useAppointmentCreate';
import { AppointmentForm } from '@/domain/appointment/components/AppointmentForm';
import { AvailabilityCalendar } from '@/domain/appointment/components/AvailabilityCalendar';
import { Button } from '@/core/components/Button';
import type { CreateAppointmentDto, TimeSlot } from '@/domain/appointment/types';

export const AppointmentNewPage = () => {
  const navigate = useNavigate();
  const [selectedBarber, setSelectedBarber] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const { create, isCreating } = useAppointmentCreate({
    onSuccess: () => {
      navigate('/dashboard/appointments');
    },
  });

  const handleSubmit = async (data: CreateAppointmentDto) => {
    try {
      await create(data);
    } catch (error: unknown) {
      console.error('Error creating appointment:', error);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Novo Agendamento</h1>
        <Button variant="secondary" onClick={() => navigate('/dashboard/appointments')}>
          Voltar
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Dados do Agendamento</h2>
          <AppointmentForm
            onSubmit={handleSubmit}
            onCancel={() => navigate('/dashboard/appointments')}
            isLoading={isCreating}
          />
        </div>

        <div className="space-y-6">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Verificar Disponibilidade</h2>
            <div className="space-y-4">
              <div className="w-full">
                <label className="mb-2 block text-sm font-medium text-gray-700">Barbeiro</label>
                <input
                  type="number"
                  placeholder="ID do barbeiro"
                  value={selectedBarber || ''}
                  onChange={(e) => setSelectedBarber(parseInt(e.target.value) || null)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                />
              </div>
              <div className="w-full">
                <label className="mb-2 block text-sm font-medium text-gray-700">Data</label>
                <input
                  type="text"
                  placeholder="YYYY-MM-DD"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                />
              </div>
            </div>
          </div>

          {selectedBarber && selectedDate && (
            <AvailabilityCalendar
              idBarber={selectedBarber}
              date={selectedDate}
              onSlotSelect={(slot) => setSelectedSlot(slot)}
            />
          )}

          {selectedSlot && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-medium text-green-900">
                Horário selecionado: <strong>{selectedSlot.time}</strong>
              </p>
              <p className="mt-1 text-xs text-green-700">
                Use este horário no campo "Horário" do formulário
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentNewPage;
