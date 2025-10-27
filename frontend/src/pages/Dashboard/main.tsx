/**
 * @page DashboardPage
 * @summary Main dashboard page with business metrics and overview
 * @domain dashboard
 * @type dashboard-page
 * @category management
 */
export const DashboardPage = () => {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-600">Agendamentos Hoje</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">12</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-600">Clientes Ativos</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">248</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-600">Faturamento Mensal</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">R$ 15.420</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-sm font-medium text-gray-600">Profissionais</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">5</p>
        </div>
      </div>

      <div className="mt-8 rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">Próximos Agendamentos</h2>
        <p className="text-gray-600">Lista de agendamentos será implementada aqui.</p>
      </div>
    </div>
  );
};

export default DashboardPage;
