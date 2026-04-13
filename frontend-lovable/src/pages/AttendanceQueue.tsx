import React, { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { MessageCircle, Phone, MapPin, Send, Plus, X, CheckCircle2, RefreshCw } from 'lucide-react';
import { cn } from '../components/Layout';
import OrderModal from '../components/OrderModal';
import { AttendanceService } from '../services/attendance.service';

export default function AttendanceQueue() {
  const { messages, assumeMessage, fetchMessages, loading } = useStore();
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const waitingMessages = messages.filter(m => m.status === 'aguardando');
  const inProgressMessages = messages.filter(m => m.status === 'em_atendimento');

  const handleAssume = async (msg: any) => {
    await assumeMessage(msg.id);
    const updated = await AttendanceService.getFila();
    setSelectedMessage(updated.find((m: any) => m.id === msg.id));
  };

  const getTimeColor = (minutes: number) => {
    if (minutes >= 6) return 'text-red-600 font-bold animate-pulse';
    if (minutes >= 4) return 'text-yellow-600 font-medium';
    return 'text-green-600';
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-4">
      {/* Left Panel: Queue */}
      <div className={cn(
        "bg-white rounded-lg shadow flex flex-col w-full md:w-1/3 lg:w-1/4",
        selectedMessage ? "hidden md:flex" : "flex"
      )}>
        <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
          <h2 className="font-semibold text-gray-800">Fila de Atendimento</h2>
          <div className="flex gap-2">
            {waitingMessages.length > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                {waitingMessages.length} aguardando
              </span>
            )}
            <button
              onClick={fetchMessages}
              disabled={loading}
              className="p-1 hover:bg-gray-200 rounded disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Carregando...</div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Nenhuma mensagem na fila</div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => msg.status === 'em_atendimento' && setSelectedMessage(msg)}
                className={cn(
                  "p-3 rounded-lg border cursor-pointer transition-colors",
                  selectedMessage?.id === msg.id ? "border-[#1e3a5f] bg-blue-50" : "border-gray-200 hover:bg-gray-50",
                  msg.status === 'aguardando' ? "bg-white" : "opacity-80"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium text-gray-900 truncate pr-2">{msg.cliente_nome}</span>
                  <span className={cn("text-xs whitespace-nowrap", getTimeColor(msg.minutos_fila || 0))}>
                    há {Math.round(msg.minutos_fila || 0)} min
                  </span>
                </div>
                <p className="text-sm text-gray-600 truncate mb-2">{msg.ultimo_conteudo}</p>

                {msg.status === 'aguardando' ? (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAssume(msg); }}
                    className="w-full py-1.5 bg-[#1e3a5f] text-white text-sm rounded hover:bg-[#1e3a5f]/90 transition-colors"
                  >
                    Assumir
                  </button>
                ) : (
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-green-500" /> Em atendimento
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Panel: Chat */}
      <div className={cn(
        "bg-white rounded-lg shadow flex-1 flex flex-col",
        !selectedMessage ? "hidden md:flex items-center justify-center bg-gray-50" : "flex"
      )}>
        {!selectedMessage ? (
          <div className="text-center text-gray-500">
            <MessageCircle size={48} className="mx-auto mb-4 opacity-50" />
            <p>Selecione uma conversa para iniciar o atendimento</p>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
              <div className="flex items-center gap-3">
                <button
                  className="md:hidden p-1 mr-2 text-gray-500 hover:bg-gray-200 rounded"
                  onClick={() => setSelectedMessage(null)}
                >
                  <X size={20} />
                </button>
                <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-bold">
                  {selectedMessage.cliente_nome.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedMessage.cliente_nome}</h3>
                  <p className="text-xs text-gray-500 capitalize">{selectedMessage.canal}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-2"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">Criar Pedido</span>
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#e5ddd5]">
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg rounded-tl-none max-w-[80%] shadow-sm">
                  <p className="text-sm text-gray-800">{selectedMessage.ultimo_conteudo}</p>
                  <span className="text-[10px] text-gray-500 mt-1 block text-right">
                    {new Date(selectedMessage.data_hora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-3 bg-gray-100 border-t">
              {/* Quick Replies */}
              <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
                {["Olá! Como posso ajudar?", "Catálogo de Produtos", "Confirmar Pedido", "Status da Entrega"].map(reply => (
                  <button
                    key={reply}
                    onClick={() => setChatInput(reply)}
                    className="whitespace-nowrap bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-full text-xs hover:bg-gray-50 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Digite uma mensagem..."
                  className="flex-1 rounded-full border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                />
                <button className="bg-[#1e3a5f] text-white p-2.5 rounded-full hover:bg-[#1e3a5f]/90 transition-colors">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        initialCustomerName={selectedMessage?.cliente_nome}
      />
    </div>
  );
}
