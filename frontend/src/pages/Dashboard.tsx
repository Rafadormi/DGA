import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { ShoppingCart, Truck, Clock, DollarSign, AlertTriangle, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const { orders, fetchOrders, loading } = useStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  const todayOrders = orders.filter(o => new Date(o.criado_em).toDateString() === new Date().toDateString());
  const pendingDeliveries = orders.filter(o => ['NOVO', 'EM_SEPARACAO', 'SAIU_ENTREGA'].includes(o.status));
  const totalRevenue = todayOrders.reduce((acc, order) => acc + Number(order.total), 0);

  const stats = [
    { name: 'Pedidos Hoje', value: todayOrders.length.toString(), icon: ShoppingCart, color: 'bg-blue-500' },
    { name: 'Entregas Pendentes', value: pendingDeliveries.length.toString(), icon: Truck, color: 'bg-orange-500' },
    { name: 'Tempo Médio Resposta', value: '4m', icon: Clock, color: 'bg-green-500' },
    { name: 'Faturamento do Dia', value: `R$ ${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'bg-purple-500' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NOVO': return 'bg-gray-100 text-gray-800';
      case 'EM_SEPARACAO': return 'bg-blue-100 text-blue-800';
      case 'SAIU_ENTREGA': return 'bg-yellow-100 text-yellow-800';
      case 'ENTREGUE': return 'bg-green-100 text-green-800';
      case 'PROBLEMA': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header com botão de refresh */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <button
          onClick={() => fetchOrders()}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#1e3a5f]/90 disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Atualizar
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`p-3 rounded-md ${item.color}`}>
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                      <dd className="text-2xl font-semibold text-gray-900">{item.value}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Últimos Pedidos</h3>
          {loading ? (
            <div className="text-center py-8 text-gray-500">Carregando...</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Nenhum pedido encontrado</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pedido</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.slice(0, 10).map((order) => (
                    <tr key={order.id}>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{order.numero_pedido}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{order.cliente_nome}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">R$ {Number(order.total).toFixed(2)}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Alerts */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="text-yellow-500" size={20} />
            Alertas
          </h3>
          <div className="space-y-4">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Clock className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Sistema integrado com backend. Dados em tempo real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
