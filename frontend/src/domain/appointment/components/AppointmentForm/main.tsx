/**
 * @component AppointmentForm
 * @summary Form for creating new appointments
 * @domain appointment
 * @type domain-component
 * @category form
 */

import { useState } from 'react';
import { Input } from '@/core/components/Input';
import { Button } from '@/core/components/Button';
import type { AppointmentFormProps, AppointmentFormData } from './types';

export const AppointmentForm = (props: AppointmentFormProps) => {
  const { onSubmit, onCancel, isLoading } = props;

  const [formData, setFormData] = useState<AppointmentFormData>({
    idClient: '',
    idBarber: '',
    idService: '',
    appointmentDate: '',
    startTime: '',
    observations: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AppointmentFormData, string>> = {};

    if (!formData.idClient) {
      newErrors.idClient = 'Cliente é obrigatório';
    }
    if (!formData.idBarber) {
      newErrors.idBarber = 'Barbeiro é obrigatório';
    }
    if (!formData.idService) {
      newErrors.idService = 'Serviço é obrigatório';
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'Data é obrigatória';
    }
    if (!formData.startTime) {
      newErrors.startTime = 'Horário é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      idClient: parseInt(formData.idClient),
      idBarber: parseInt(formData.idBarber),
      idService: parseInt(formData.idService),
      appointmentDate: formData.appointmentDate,
      startTime: formData.startTime,
      observations: formData.observations || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Cliente"
        type="number"
        name="idClient"
        placeholder="ID do cliente"
        value={formData.idClient}
        onChange={(value) => setFormData({ ...formData, idClient: value })}
        error={errors.idClient}
        required
      />

      <Input
        label="Barbeiro"
        type="number"
        name="idBarber"
        placeholder="ID do barbeiro"
        value={formData.idBarber}
        onChange={(value) => setFormData({ ...formData, idBarber: value })}
        error={errors.idBarber}
        required
      />

      <Input
        label="Serviço"
        type="number"
        name="idService"
        placeholder="ID do serviço"
        value={formData.idService}
        onChange={(value) => setFormData({ ...formData, idService: value })}
        error={errors.idService}
        required
      />

      <Input
        label="Data"
        type="text"
        name="appointmentDate"
        placeholder="YYYY-MM-DD"
        value={formData.appointmentDate}
        onChange={(value) => setFormData({ ...formData, appointmentDate: value })}
        error={errors.appointmentDate}
        helperText="Formato: YYYY-MM-DD (ex: 2024-01-15)"
        required
      />

      <Input
        label="Horário"
        type="text"
        name="startTime"
        placeholder="HH:MM"
        value={formData.startTime}
        onChange={(value) => setFormData({ ...formData, startTime: value })}
        error={errors.startTime}
        helperText="Formato: HH:MM (ex: 14:30)"
        required
      />

      <div className="w-full">
        <label htmlFor="observations" className="mb-2 block text-sm font-medium text-gray-700">
          Observações
        </label>
        <textarea
          id="observations"
          name="observations"
          placeholder="Observações adicionais (opcional)"
          value={formData.observations}
          onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
          rows={3}
          maxLength={200}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        />
        <p className="mt-1 text-sm text-gray-500">{formData.observations.length}/200 caracteres</p>
      </div>

      <div className="flex gap-3">
        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Criar Agendamento
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};
