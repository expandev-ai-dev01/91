import { Link } from 'react-router-dom';
import { Button } from '@/core/components/Button';

/**
 * @page HomePage
 * @summary Landing page for the BarberPro application
 * @domain core
 * @type landing-page
 * @category public
 */
export const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900">BarberPro</h1>
        <p className="mb-8 text-xl text-gray-600">Sistema de Gestão para Barbearias</p>
        <p className="mb-12 max-w-2xl text-gray-600">
          Gerencie agendamentos, clientes, serviços, pagamentos e muito mais. Tudo em um só lugar
          para facilitar a rotina da sua barbearia.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/auth/login">
            <Button variant="primary" size="lg">
              Acessar Sistema
            </Button>
          </Link>
        </div>
      </div>
      <div className="mt-16 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-3">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">Agendamentos</h3>
          <p className="text-gray-600">
            Gerencie horários e evite conflitos com sistema inteligente
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">Clientes</h3>
          <p className="text-gray-600">
            Mantenha histórico completo e preferências de cada cliente
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">Relatórios</h3>
          <p className="text-gray-600">Acompanhe o desempenho do negócio com análises detalhadas</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
