import React, { useState } from 'react';
import { Package, AlertTriangle, Plus, ArrowRightLeft } from 'lucide-react';

export default function Inventory() {
  const [activeTab, setActiveTab] = useState<'venda' | 'casco'>('venda');

  const vendaItems = [
    { id: 'GLP001-CH', name: 'Botijão P13 — CASCO CHEIO', qty: 40, min: 10, status: 'OK' },
    { id: 'GLP002-CH', name: 'Botijão P5 — CASCO CHEIO', qty: 15, min: 5, status: 'OK' },
    { id: 'GLP003-CH', name: 'Botijão P45 — CASCO CHEIO', qty: 8, min: 5, status: 'OK' },
    { id: 'AGU001-CH', name: 'Galão 20L — CHEIO', qty: 50, min: 20, status: 'OK' },
    { id: 'AGU002', name: 'Garrafão 5L', qty: 12, min: 15, status: 'BAIXO' },
    { id: 'ACE001', name: 'Regulador de pressão', qty: 4, min: 10, status: 'BAIXO' },
  ];

  const cascoItems = [
    { id: 'GLP001-CV', name: 'P13 VAZIO', qty: 25, min: 10, status: 'OK' },
    { id: 'GLP002-CV', name: 'P5 VAZIO', qty: 8, min: 5, status: 'OK' },
    { id: 'GLP003-CV', name: 'P45 VAZIO', qty: 3, min: 3, status: 'BAIXO' },
    { id: 'AGU001-GV', name: 'Galão 20L VAZIO', qty: 15, min: 20, status: 'BAIXO' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Estoque</h2>
        <button className="bg-[#1e3a5f] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1e3a5f]/90 flex items-center gap-2">
          <ArrowRightLeft size={16} />
          Registrar Movimento
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex border-b">
          <button 
            className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'venda' ? 'border-b-2 border-[#1e3a5f] text-[#1e3a5f]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('venda')}
          >
            Estoque de Venda
          </button>
          <button 
            className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'casco' ? 'border-b-2 border-[#1e3a5f] text-[#1e3a5f]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('casco')}
          >
            Estoque de Casco
          </button>
        </div>

        <div className="p-4">
          {activeTab === 'venda' ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produto</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd Atual</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mínimo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {vendaItems.map((item) => (
                    <tr key={item.id} className={item.status === 'BAIXO' ? 'bg-red-50' : ''}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-bold">{item.qty}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.min}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {item.status === 'BAIXO' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <AlertTriangle size={12} /> Baixo
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            OK
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-[#1e3a5f] hover:text-[#1e3a5f]/80 flex items-center justify-end gap-1 w-full">
                          <Plus size={16} /> Entrada
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cascoItems.map(item => (
                <div key={item.id} className={`border rounded-xl p-6 text-center ${item.status === 'BAIXO' ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{item.name}</h3>
                  <p className={`text-4xl font-black mb-4 ${item.status === 'BAIXO' ? 'text-red-600' : 'text-[#1e3a5f]'}`}>
                    {item.qty}
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <span>Mín: {item.min}</span>
                    {item.status === 'BAIXO' ? (
                      <span className="text-red-500 font-bold">🔴</span>
                    ) : (
                      <span className="text-green-500 font-bold">✅</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
