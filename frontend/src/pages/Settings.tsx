import React from 'react';

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Configurações</h2>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Dados da Empresa</h3>
          <p className="mt-1 text-sm text-gray-500">Informações básicas que aparecem nos recibos e mensagens.</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nome Fantasia</label>
              <input type="text" defaultValue="Danielle Gás e Água" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#1e3a5f] focus:border-[#1e3a5f] sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Telefone (WhatsApp)</label>
              <input type="text" defaultValue="(44) 99999-9999" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#1e3a5f] focus:border-[#1e3a5f] sm:text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Endereço Completo</label>
              <input type="text" defaultValue="Av. Principal, 1000 - Centro, Umuarama - PR" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#1e3a5f] focus:border-[#1e3a5f] sm:text-sm" />
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-[#1e3a5f] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#1e3a5f]/90">
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Zonas de Entrega e Frete</h3>
          <p className="mt-1 text-sm text-gray-500">Configure os valores cobrados por região.</p>
        </div>
        <div className="p-6">
          <table className="min-w-full divide-y divide-gray-200 mb-4">
            <thead>
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Zona</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Valor do Frete (R$)</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="py-3 text-sm text-gray-900">Zona 1</td>
                <td className="py-3 text-sm text-gray-900">0,00</td>
                <td className="py-3 text-sm text-right text-blue-600 cursor-pointer hover:underline">Editar</td>
              </tr>
              <tr>
                <td className="py-3 text-sm text-gray-900">Zona 2</td>
                <td className="py-3 text-sm text-gray-900">5,00</td>
                <td className="py-3 text-sm text-right text-blue-600 cursor-pointer hover:underline">Editar</td>
              </tr>
              <tr>
                <td className="py-3 text-sm text-gray-900">Centro</td>
                <td className="py-3 text-sm text-gray-900">0,00</td>
                <td className="py-3 text-sm text-right text-blue-600 cursor-pointer hover:underline">Editar</td>
              </tr>
              <tr>
                <td className="py-3 text-sm text-gray-900">Industrial</td>
                <td className="py-3 text-sm text-gray-900">10,00</td>
                <td className="py-3 text-sm text-right text-blue-600 cursor-pointer hover:underline">Editar</td>
              </tr>
            </tbody>
          </table>
          <button className="text-[#1e3a5f] font-medium text-sm hover:underline">
            + Adicionar Nova Zona
          </button>
        </div>
      </div>
    </div>
  );
}
