import React from 'react';
import { useStore, Order } from '../store/useStore';
import { DndContext, DragEndEvent, closestCorners, useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Clock, MapPin, CreditCard, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const COLUMNS = [
  { id: 'NOVO', title: 'Novo', color: 'bg-gray-100 border-gray-300' },
  { id: 'EM_SEPARACAO', title: 'Em Separação', color: 'bg-blue-50 border-blue-200' },
  { id: 'SAIU_ENTREGA', title: 'Saiu para Entrega', color: 'bg-yellow-50 border-yellow-200' },
  { id: 'ENTREGUE', title: 'Entregue', color: 'bg-green-50 border-green-200' },
  { id: 'PROBLEMA', title: 'Problema', color: 'bg-red-50 border-red-200' },
];

function SortableOrderCard({ order }: { order: Order; key?: React.Key }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: order.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing mb-3"
    >
      <div className="flex justify-between items-start mb-2">
        <span className="font-bold text-sm text-[#1e3a5f]">{order.id}</span>
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <Clock size={12} />
          {formatDistanceToNow(new Date(order.createdAt), { addSuffix: true, locale: ptBR })}
        </span>
      </div>
      <p className="font-medium text-gray-900 text-sm mb-1">{order.customerName}</p>
      <p className="text-xs text-gray-600 mb-2 truncate">
        {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
      </p>
      <div className="flex justify-between items-center text-xs text-gray-500 mt-2 pt-2 border-t">
        <span className="flex items-center gap-1"><MapPin size={12} /> {order.zone}</span>
        <span className="flex items-center gap-1"><CreditCard size={12} /> {order.paymentMethod}</span>
      </div>
    </div>
  );
}

function DroppableColumn({ id, title, color, orders }: { id: string, title: string, color: string, orders: Order[]; key?: React.Key }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className={`w-72 flex flex-col rounded-lg border ${color}`}>
      <div className="p-3 border-b border-black/5 font-semibold text-gray-800 flex justify-between items-center">
        {title}
        <span className="bg-white/50 text-gray-600 text-xs px-2 py-1 rounded-full">
          {orders.length}
        </span>
      </div>
      
      <div className="flex-1 p-3 overflow-y-auto" ref={setNodeRef}>
        <SortableContext items={orders.map(o => o.id)} strategy={verticalListSortingStrategy}>
          <div className="min-h-[100px] h-full">
            {orders.map(order => (
              <SortableOrderCard key={order.id} order={order} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}

export default function OrdersKanban() {
  const { orders, updateOrderStatus } = useStore();
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const orderId = active.id as string;
    
    // Find if over.id is a column id directly, or if it's another order, find its column
    let newStatus = over.id as Order['status'];
    if (!COLUMNS.some(c => c.id === newStatus)) {
      const overOrder = orders.find(o => o.id === over.id);
      if (overOrder) {
        newStatus = overOrder.status;
      }
    }

    if (newStatus && COLUMNS.some(c => c.id === newStatus)) {
      updateOrderStatus(orderId, newStatus);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex gap-4 items-center shrink-0">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Buscar por nome ou número do pedido..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
          />
        </div>
        <select className="border rounded-lg px-4 py-2 bg-white text-gray-700">
          <option value="">Todas as Zonas</option>
          <option value="Zona 1">Zona 1</option>
          <option value="Zona 2">Zona 2</option>
          <option value="Centro">Centro</option>
        </select>
      </div>

      <div className="flex-1 overflow-x-auto">
        <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
          <div className="flex gap-4 h-full min-w-max pb-4">
            {COLUMNS.map(column => (
              <DroppableColumn 
                key={column.id}
                id={column.id}
                title={column.title}
                color={column.color}
                orders={filteredOrders.filter(o => o.status === column.id)}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
}
