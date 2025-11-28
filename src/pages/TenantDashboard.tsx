import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { Home, Euro, Calendar, Wrench, FileText, AlertCircle } from 'lucide-react';

export default function TenantDashboard() {
  const { user } = useAuth();
  const [contracts, setContracts] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [maintenanceRequests, setMaintenanceRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      const contractsRes = await supabase
        .from('contracts')
        .select('*, properties(title, location, image_url)')
        .eq('tenant_id', user?.id);

      setContracts(contractsRes.data || []);

      if (contractsRes.data && contractsRes.data.length > 0) {
        const contractIds = contractsRes.data.map((c: any) => c.id);

        const [paymentsRes, maintenanceRes] = await Promise.all([
          supabase
            .from('payments')
            .select('*')
            .in('contract_id', contractIds)
            .order('due_date', { ascending: false })
            .limit(10),
          supabase
            .from('maintenance_requests')
            .select('*')
            .in('contract_id', contractIds)
            .order('created_at', { ascending: false }),
        ]);

        setPayments(paymentsRes.data || []);
        setMaintenanceRequests(maintenanceRes.data || []);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const activeContract = contracts.find((c) => c.status === 'active');
  const nextPayment = payments.find((p) => p.status === 'pending');
  const openRequests = maintenanceRequests.filter((r) => r.status === 'open' || r.status === 'in_progress');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard do Inquilino</h1>
          <p className="text-gray-600">Gerencie seu contrato e pagamentos</p>
        </div>

        {!activeContract ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Home className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Nenhum contrato ativo</h2>
            <p className="text-gray-600 mb-6">Você ainda não possui um contrato de locação ativo</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
              Buscar Imóveis
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Home className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-lg font-bold text-gray-900 mb-1">Meu Imóvel</p>
                <p className="text-sm text-gray-600">{activeContract.properties?.title}</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Euro className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  €{parseFloat(activeContract.monthly_rent).toLocaleString('it-IT')}
                </p>
                <p className="text-sm text-gray-600">Aluguel Mensal</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{openRequests.length}</p>
                <p className="text-sm text-gray-600">Chamados Abertos</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-md">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Detalhes do Imóvel</h2>
                </div>
                <div className="p-6">
                  <img
                    src={activeContract.properties?.image_url}
                    alt={activeContract.properties?.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {activeContract.properties?.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{activeContract.properties?.location}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data de início:</span>
                      <span className="font-semibold">
                        {new Date(activeContract.start_date).toLocaleDateString('it-IT')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data de término:</span>
                      <span className="font-semibold">
                        {new Date(activeContract.end_date).toLocaleDateString('it-IT')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Depósito:</span>
                      <span className="font-semibold">
                        €{parseFloat(activeContract.deposit_amount).toLocaleString('it-IT')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-md">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">Próximo Pagamento</h2>
                  </div>
                  <div className="p-6">
                    {nextPayment ? (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            <span className="text-sm text-gray-600">Vencimento</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">
                            {new Date(nextPayment.due_date).toLocaleDateString('it-IT')}
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-blue-600 mb-3">
                          €{parseFloat(nextPayment.amount).toLocaleString('it-IT')}
                        </p>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-all">
                          Pagar Agora
                        </button>
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-gray-600">Nenhum pagamento pendente</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-gray-900">Manutenção</h2>
                      <button className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all">
                        Novo Chamado
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    {maintenanceRequests.length === 0 ? (
                      <div className="text-center py-4">
                        <Wrench className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Nenhum chamado registrado</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {maintenanceRequests.slice(0, 3).map((request) => (
                          <div key={request.id} className="border border-gray-200 rounded-lg p-3">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-900 text-sm">{request.title}</h4>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                request.status === 'open' ? 'bg-yellow-100 text-yellow-700' :
                                request.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {request.status === 'open' ? 'Aberto' :
                                 request.status === 'in_progress' ? 'Em andamento' : 'Resolvido'}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600">
                              {new Date(request.created_at).toLocaleDateString('it-IT')}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Histórico de Pagamentos</h2>
              </div>
              <div className="p-6">
                {payments.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">Nenhum pagamento registrado</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Mês</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Vencimento</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Valor</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((payment) => (
                          <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-gray-900">{payment.reference_month}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              {new Date(payment.due_date).toLocaleDateString('it-IT')}
                            </td>
                            <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                              €{parseFloat(payment.amount).toLocaleString('it-IT')}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                                payment.status === 'paid' ? 'bg-green-100 text-green-700' :
                                payment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {payment.status === 'paid' ? 'Pago' :
                                 payment.status === 'pending' ? 'Pendente' : 'Atrasado'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
