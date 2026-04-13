const CustomerModel = require('../models/CustomerModel');

class CustomerController {
  async index(req, res) {
    try {
      const { limit = 100, offset = 0, search } = req.query;
      
      if (search) {
        const customers = await CustomerModel.search(search, parseInt(limit), parseInt(offset));
        return res.json(customers);
      }

      const customers = await CustomerModel.findAll(parseInt(limit), parseInt(offset));
      return res.json(customers);
    } catch (error) {
      console.error('Erro ao listar clientes:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const customer = await CustomerModel.findById(id);

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      return res.json(customer);
    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async findByPhone(req, res) {
    try {
      const { phone } = req.params;
      const customer = await CustomerModel.findByPhone(phone);

      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      return res.json(customer);
    } catch (error) {
      console.error('Erro ao buscar cliente por telefone:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async store(req, res) {
    try {
      const { nome, telefone, endereco, bairro, zona, complemento } = req.body;

      if (!nome || !telefone) {
        return res.status(400).json({ error: 'Nome e telefone são obrigatórios' });
      }

      // Verificar se já existe cliente com este telefone
      const existingCustomer = await CustomerModel.findByPhone(telefone);
      if (existingCustomer) {
        return res.status(409).json({ error: 'Já existe um cliente com este telefone' });
      }

      const customer = await CustomerModel.create({
        nome,
        telefone,
        endereco,
        bairro,
        zona,
        complemento
      });

      return res.status(201).json(customer);
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome, telefone, endereco, bairro, zona, complemento } = req.body;

      const customer = await CustomerModel.findById(id);
      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      const updatedCustomer = await CustomerModel.update(id, {
        nome,
        telefone,
        endereco,
        bairro,
        zona,
        complemento
      });

      return res.json(updatedCustomer);
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async destroy(req, res) {
    try {
      const { id } = req.params;

      const customer = await CustomerModel.findById(id);
      if (!customer) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }

      await CustomerModel.delete(id);
      return res.json({ message: 'Cliente removido com sucesso' });
    } catch (error) {
      console.error('Erro ao remover cliente:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async count(req, res) {
    try {
      const total = await CustomerModel.count();
      return res.json({ total });
    } catch (error) {
      console.error('Erro ao contar clientes:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}

module.exports = new CustomerController();
