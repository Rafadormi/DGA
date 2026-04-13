const InventoryModel = require('../models/InventoryModel');

class InventoryController {
  async getEstoqueVenda(req, res) {
    try {
      const estoque = await InventoryModel.getEstoqueVenda();
      return res.json(estoque);
    } catch (error) {
      console.error('Erro ao buscar estoque de venda:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async updateEstoqueVenda(req, res) {
    try {
      const { produto_id } = req.params;
      const { quantidade_disponivel, quantidade_reservado } = req.body;

      const updated = await InventoryModel.updateEstoqueVenda(
        produto_id,
        quantidade_disponivel,
        quantidade_reservado
      );

      if (!updated) {
        return res.status(404).json({ error: 'Produto não encontrado no estoque' });
      }

      return res.json(updated);
    } catch (error) {
      console.error('Erro ao atualizar estoque de venda:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async getLowStock(req, res) {
    try {
      const lowStock = await InventoryModel.getLowStock();
      return res.json(lowStock);
    } catch (error) {
      console.error('Erro ao buscar estoque baixo:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async getEstoqueCasco(req, res) {
    try {
      const estoque = await InventoryModel.getEstoqueCasco();
      return res.json(estoque);
    } catch (error) {
      console.error('Erro ao buscar estoque de casco:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async updateEstoqueCasco(req, res) {
    try {
      const { tipo_casco, localizacao } = req.params;
      const { quantidade } = req.body;

      const updated = await InventoryModel.updateEstoqueCasco(
        tipo_casco,
        localizacao,
        quantidade
      );

      if (!updated) {
        return res.status(404).json({ error: 'Casco não encontrado no estoque' });
      }

      return res.json(updated);
    } catch (error) {
      console.error('Erro ao atualizar estoque de casco:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async getResumoEstoque(req, res) {
    try {
      const resumo = await InventoryModel.getResumoEstoque();
      return res.json(resumo);
    } catch (error) {
      console.error('Erro ao buscar resumo de estoque:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}

module.exports = new InventoryController();
