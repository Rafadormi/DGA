import React from 'react';
import { useStore } from '../store/useStore';
import { Phone, MapPin, CheckCircle2, CreditCard } from 'lucide-react';

export default function Deliveries() {
  const { orders, updateOrderStatus } = useStore();
  
  const pendingDeliveries = orders.filter(o => o.status === 'SAIU_ENTREGA');
  const completedDeliveries = orders.filter(o => o.status === 'ENTREGUE');

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">Minhas Entregas — Hoje</h2>
        <div className="flex gap-2">
          <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full">
            {pendingDeliveries.length} pendentes
          </span>
          <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
            {completedDeliveries.length} concluídas
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {pendingDeliveries.map(order => (
          <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-sm font-bold text-[#1e3a5f]">{order.id}</span>
                  <h3 className="font-bold text-lg text-gray-900">{order.customerName}</h3>
                </div>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full">
                  A Caminho
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                {/* Mock address since we don't have it in order directly, just zone */}
                Rua Exemplo, 123 - {order.zone}
              </p>

              <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm">
                <p className="font-medium text-gray-700 mb-1">Itens:</p>
                <ul className="list-disc list-inside text-gray-600">
                  {order.items.map(item => (
                    <li key={item.id}>{item.quantity}x {item.name}</li>
                  ))}
                </ul>
                <div className="mt-2 pt-2 border-t flex justify-between items-center font-medium">
                  <span className="flex items-center gap-1 text-gray-700">
                    <CreditCard size={16} /> {order.paymentMethod}
                  </span>
                  <span className="text-gray-900">R$ {order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50">
                  <Phone size={18} /> Ligar
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 bg-blue-50 text-blue-700 rounded-lg font-medium hover:bg-blue-100">
                  <MapPin size={18} /> Navegar
                </button>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 border-t">
              <button 
                onClick={() => updateOrderStatus(order.id, 'ENTREGUE')}
                className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
              >
                <CheckCircle2 size={20} /> Confirmar Entrega
              </button>
            </div>
          </div>
        ))}

        {pendingDeliveries.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <CheckCircle2 size={48} className="mx-auto text-green-500 mb-4 opacity-50" />
            <p className="text-gray-500 font-medium">Nenhuma entrega pendente no momento.</p>
          </div>
        )}
      </div>
    </div>
  );
}
