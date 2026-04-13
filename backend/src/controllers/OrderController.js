const OrderModel = require('../models/OrderModel');

class OrderController {
  async index(req, res) {
    try {
      const { limit = 100, offset = 0, status } = req.query;

      if (status) {
        const statusArray = status.split(',');
        const orders = await OrderModel.findByStatus(statusArray);
        return res.json(orders);
      }

      const orders = await OrderModel.findAll(parseInt(limit), parseInt(offset));
      return res.json(orders);
    } catch (error) {
      console.error('Erro ao listar pedidos:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const order = await OrderModel.findById(id);

      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      return res.json(order);
    } catch (error) {
      console.error('Erro ao buscar pedido:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async store(req, res) {
    try {
      const { cliente_id, items, forma_pagamento, observacoes, zona } = req.body;

      if (!cliente_id || !items || items.length === 0) {
        return res.status(400).json({ error: 'Cliente e itens são obrigatórios' });
      }

      // Calcular total
      let total = 0;
      for (const item of items) {
        total += item.quantidade * item.preco_unitario;
      }

      const order = await OrderModel.createWithItems(
        {
          cliente_id,
          status: 'NOVO',
          forma_pagamento,
          total,
          observacoes,
          zona
        },
        items
      );

      return res.status(201).json(order);
    } catch (error) {
      console.error('Erro ao criar pedido:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, observacoes } = req.body;

      const validStatuses = ['NOVO', 'EM_SEPARACAO', 'SAIU_ENTREGA', 'ENTREGUE', 'PROBLEMA'];
      
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: 'Status inválido' });
      }

      const order = await OrderModel.findById(id);
      if (!order) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }

      const updatedOrder = await OrderModel.updateStatus(id, status, observacoes);
      return res.json(updatedOrder);
    } catch (error) {
      console.error('Erro ao atualizar status do pedido:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async todayOrders(req, res) {
    try {
      const orders = await OrderModel.getTodayOrders();
      return res.json(orders);
    } catch (error) {
      console.error('Erro ao buscar pedidos de hoje:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async todayRevenue(req, res) {
    try {
      const total = await OrderModel.getTodayRevenue();
      return res.json({ total_revenue: total });
    } catch (error) {
      console.error('Erro ao buscar faturamento de hoje:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async count(req, res) {
    try {
      const total = await OrderModel.count();
      return res.json({ total });
    } catch (error) {
      console.error('Erro ao contar pedidos:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}

module.exports = new OrderController();
