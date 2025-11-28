import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { Home, TrendingUp, Users, AlertCircle, Plus, Euro } from 'lucide-react';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<any[]>([]);
  const [contracts, setContracts] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      const [propertiesRes, contractsRes] = await Promise.all([
        supabase.from('properties').select('*').eq('owner_id', user?.id),
        supabase.from('contracts').select('*, properties(title), user_profiles!contracts_tenant_id_fkey(full_name)').eq('owner_id', user?.id),
      ]);

      setProperties(propertiesRes.data || []);
      setContracts(contractsRes.data || []);

      if (contractsRes.data && contractsRes.data.length > 0) {
        const contractIds = contractsRes.data.map((c: any) => c.id);
        const paymentsRes = await supabase
          .from('payments')
          .select('*')
          .in('contract_id', contractIds)
          .order('due_date', { ascending: false });

        setPayments(paymentsRes.data || []);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalProperties: properties.length,
    rentedProperties: properties.filter((p) => p.status === 'rented').length,
    availableProperties: properties.filter((p) => p.status === 'available').length,
    monthlyIncome: contracts
      .filter((c) => c.status === 'active')
      .reduce((sum, c) => sum + parseFloat(c.monthly_rent || 0), 0),
    pendingPayments: payments.filter((p) => p.status === 'pending').length,
  };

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard do Proprietário</h1>
          <p className="text-gray-600">Gerencie seus imóveis e contratos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.totalProperties}</p>
            <p className="text-sm text-gray-600">Total de Imóveis</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.rentedProperties}</p>
            <p className="text-sm text-gray-600">Imóveis Alugados</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Euro className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">
              €{stats.monthlyIncome.toLocaleString('it-IT')}
            </p>
            <p className="text-sm text-gray-600">Renda Mensal</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.pendingPayments}</p>
            <p className="text-sm text-gray-600">Pagamentos Pendentes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Meus Imóveis</h2>
                <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all">
                  <Plus className="w-4 h-4" />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>
            <div className="p-6">
              {properties.length === 0 ? (
                <div className="text-center py-8">
                  <Home className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">Nenhum imóvel cadastrado</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {properties.map((property) => (
                    <div key={property.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                      <div className="flex items-start space-x-4">
                        <img
                          src={property.image_url}
                          alt={property.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{property.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{property.location}</p>
                          <div className="flex items-center space-x-3">
                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                              property.status === 'rented'
                                ? 'bg-green-100 text-green-700'
                                : property.status === 'available'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {property.status === 'rented' ? 'Alugado' :
                               property.status === 'available' ? 'Disponível' : 'Manutenção'}
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                              €{parseFloat(property.price).toLocaleString('it-IT')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Contratos Ativos</h2>
            </div>
            <div className="p-6">
              {contracts.filter((c) => c.status === 'active').length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">Nenhum contrato ativo</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {contracts
                    .filter((c) => c.status === 'active')
                    .map((contract) => (
                      <div key={contract.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {contract.properties?.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              Inquilino: {contract.user_profiles?.full_name}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-green-600">
                            €{parseFloat(contract.monthly_rent).toLocaleString('it-IT')}/mês
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            Início: {new Date(contract.start_date).toLocaleDateString('it-IT')}
                          </span>
                          <span className="text-gray-600">
                            Fim: {new Date(contract.end_date).toLocaleDateString('it-IT')}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
