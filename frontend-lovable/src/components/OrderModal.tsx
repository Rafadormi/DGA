import React, { useState } from 'react';
import { Search, Plus, Minus, X } from 'lucide-react';
import { useStore, Customer } from '../store/useStore';

const PRODUCTS = {
  GLP: [
    { id: 'GLP001-CH', name: 'Botijão P13 — CASCO CHEIO', price: 120.00, requiresCasco: true },
    { id: 'GLP001-CV', name: 'Botijão P13 — CASCO VAZIO', price: 77.50, requiresCasco: false },
    { id: 'GLP002-CH', name: 'Botijão P5 — CASCO CHEIO', price: 70.00, requiresCasco: true },
    { id: 'GLP002-CV', name: 'Botijão P5 — CASCO VAZIO', price: 50.00, requiresCasco: false },
    { id: 'GLP003-CH', name: 'Botijão P45 — CASCO CHEIO', price: 470.00, requiresCasco: true },
    { id: 'GLP003-CV', name: 'Botijão P45 — CASCO VAZIO', price: 215.00, requiresCasco: false },
  ],
  AGUA: [
    { id: 'AGU001-CH', name: 'Galão 20L — CHEIO (sem gás)', price: 20.00, requiresCasco: true },
    { id: 'AGU001-GV', name: 'Galão 20L — VAZIO', price: 25.00, requiresCasco: false },
    { id: 'AGU002', name: 'Garrafão 5L', price: 10.00, requiresCasco: false },
    { id: 'AGU003-2L', name: 'Garrafa PET 2L', price: 5.50, requiresCasco: false },
  ],
  ACESSORIOS: [
    { id: 'ACE001', name: 'Regulador de pressão', price: 25.00, requiresCasco: false },
    { id: 'ACE002', name: 'Mangueira para gás', price: 32.50, requiresCasco: false },
  ]
};

export default function OrderModal({ isOpen, onClose, initialCustomerName = '' }: { isOpen: boolean, onClose: () => void, initialCustomerName?: string }) {
  const { customers } = useStore();
  const [search, setSearch] = useState(initialCustomerName);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    customers.find(c => c.name.toLowerCase().includes(initialCustomerName.toLowerCase())) || null
  );
  
  const [cart, setCart] = useState<Record<string, number>>({});
  const [returnCasco, setReturnCasco] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [zone, setZone] = useState('Zona 1');

  if (!isOpen) return null;

  const handleAdd = (id: string) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const handleRemove = (id: string) => setCart(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) - 1) }));

  const allProducts = [...PRODUCTS.GLP, ...PRODUCTS.AGUA, ...PRODUCTS.ACESSORIOS];
  
  const cartItems = Object.entries(cart)
    .filter(([_, qty]) => (qty as number) > 0)
    .map(([id, qty]) => {
      const p = allProducts.find(p => p.id === id)!;
      return { ...p, qty: qty as number };
    });

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const hasCascoProduct = cartItems.some(item => item.requiresCasco);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-[#1e3a5f] text-white rounded-t-xl shrink-0">
          <h2 className="text-lg font-bold">Novo Pedido</h2>
          <button onClick={onClose} className="text-white/80 hover:bg-white/10 p-1 rounded">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-8">
          
          {/* Passo 1 */}
          <section>
            <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-[#1e3a5f] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
              Identificar Cliente
            </h3>
            
            {!selectedCustomer ? (
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text"
                    placeholder="Buscar por nome ou telefone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                  />
                </div>
                {search.length > 2 && (
                  <div className="border rounded-lg divide-y max-h-40 overflow-y-auto">
                    {customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)).map(c => (
                      <div 
                        key={c.id} 
                        className="p-3 hover:bg-gray-50 cursor-pointer flex justify-between items-center"
                        onClick={() => setSelectedCustomer(c)}
                      >
                        <div>
                          <p className="font-medium text-gray-900">{c.name}</p>
                          <p className="text-sm text-gray-500">{c.phone} • {c.address}</p>
                        </div>
                      </div>
                    ))}
                    <div className="p-3 bg-gray-50 text-center">
                      <button className="text-[#1e3a5f] font-medium text-sm hover:underline">
                        + Cadastrar Novo Cliente
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-900">{selectedCustomer.name}</p>
                  <p className="text-sm text-gray-600">{selectedCustomer.phone}</p>
                  <p className="text-sm text-gray-600">{selectedCustomer.address} - {selectedCustomer.zone}</p>
                </div>
                <button 
                  onClick={() => setSelectedCustomer(null)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Trocar
                </button>
              </div>
            )}
          </section>

          {/* Passo 2 */}
          <section>
            <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-[#1e3a5f] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
              Adicionar Produtos
            </h3>
            
            <div className="space-y-6">
              {Object.entries(PRODUCTS).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">{category}</h4>
                  <div className="border rounded-lg divide-y">
                    {items.map(item => (
                      <div key={item.id} className="p-3 flex justify-between items-center hover:bg-gray-50">
                        <div>
                          <p className="font-medium text-gray-900 text-sm sm:text-base">{item.name}</p>
                          <p className="text-sm text-gray-500">R$ {item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => handleRemove(item.id)}
                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-4 text-center font-medium">{cart[item.id] || 0}</span>
                          <button 
                            onClick={() => handleAdd(item.id)}
                            className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white hover:bg-[#1e3a5f]/90"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {hasCascoProduct && (
              <div className="mt-4 bg-orange-50 border border-orange-200 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={returnCasco}
                    onChange={(e) => setReturnCasco(e.target.checked)}
                    className="w-5 h-5 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Cliente vai devolver casco vazio?</p>
                    <p className="text-sm text-gray-600">Se marcado, registra entrada de casco no estoque.</p>
                  </div>
                </label>
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Zona de Entrega</label>
                <select 
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1e3a5f] focus:border-[#1e3a5f]"
                >
                  <option>Zona 1</option>
                  <option>Zona 2</option>
                  <option>Zona 3</option>
                  <option>Centro</option>
                  <option>Industrial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                <input 
                  type="text" 
                  placeholder="Ex: Troco para 50, casa amarela..."
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1e3a5f] focus:border-[#1e3a5f]"
                />
              </div>
            </div>
          </section>

          {/* Passo 3 */}
          <section>
            <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-[#1e3a5f] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
              Resumo e Pagamento
            </h3>
            
            <div className="bg-gray-50 p-4 rounded-lg border">
              <div className="space-y-2 mb-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.qty}x {item.name}</span>
                    <span>R$ {(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                {cartItems.length === 0 && <p className="text-sm text-gray-500 italic">Nenhum item adicionado.</p>}
              </div>
              
              <div className="border-t pt-3 flex justify-between items-center font-bold text-lg">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-gray-700 mb-2">Forma de Pagamento</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['PIX', 'Dinheiro', 'Maquininha'].map(method => (
                    <label 
                      key={method}
                      className={`border rounded-lg p-3 flex items-center gap-2 cursor-pointer transition-colors
                        ${paymentMethod === method ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'bg-white hover:bg-gray-50'}`}
                    >
                      <input 
                        type="radio" 
                        name="payment" 
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="text-[#1e3a5f] focus:ring-[#1e3a5f]"
                      />
                      <span className="font-medium text-gray-900">{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3 shrink-0 rounded-b-xl">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 bg-white border rounded-lg hover:bg-gray-50 font-medium">
            Cancelar
          </button>
          <button 
            disabled={!selectedCustomer || cartItems.length === 0}
            onClick={onClose} 
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirmar Pedido
          </button>
        </div>
      </div>
    </div>
  );
}
