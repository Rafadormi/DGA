const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/UserModel');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;

class AuthController {
  async login(req, res) {
    try {
      const { telefone, senha } = req.body;

      if (!telefone || !senha) {
        return res.status(400).json({ error: 'Telefone e senha são obrigatórios' });
      }

      const usuario = await UserModel.findByPhone(telefone);

      if (!usuario) {
        // Log para auditoria de segurança
        console.warn(`[security] tentativa de login com telefone inválido: ${telefone}`);
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      if (!usuario.ativo) {
        console.warn(`[security] tentativa de login com usuário desativado: ${usuario.nome}`);
        return res.status(403).json({ error: 'Usuário desativado' });
      }

      const passwordMatch = await bcrypt.compare(senha, usuario.senha);

      if (!passwordMatch) {
        // Log para auditoria de segurança (NUNCA logar a senha)
        console.warn(`[security] senha inválida para usuário: ${usuario.nome} (${usuario.telefone})`);
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      // Gerar access token
      const accessToken = jwt.sign(
        {
          id: usuario.id,
          perfil_id: usuario.perfil_id,
          nivel: usuario.nivel
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
      );

      // Gerar refresh token
      const refreshToken = jwt.sign(
        { id: usuario.id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
      );

      // Atualizar último acesso
      await UserModel.updatePerfil_acesso(usuario.id, new Date());

      // Log de login bem-sucedido para auditoria
      console.info(`[security] login bem-sucedido: ${usuario.nome} (${usuario.telefone})`);

      return res.json({
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          telefone: usuario.telefone,
          perfil_id: usuario.perfil_id,
          perfil_nome: usuario.perfil_nome,
          nivel: usuario.nivel
        },
        accessToken,
        refreshToken
      });
    } catch (error) {
      // NUNCA expor erros internos ao cliente
      console.error('[security] erro interno no login:', error.message);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async refresh(req, res) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token é obrigatório' });
      }

      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

      const usuario = await UserModel.findById(decoded.id);

      if (!usuario || !usuario.ativo) {
        console.warn(`[security] refresh token falhou: usuário não encontrado ou desativado (ID: ${decoded.id})`);
        return res.status(401).json({ error: 'Usuário não encontrado ou desativado' });
      }

      const newAccessToken = jwt.sign(
        {
          id: usuario.id,
          perfil_id: usuario.perfil_id,
          nivel: usuario.nivel
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
      );

      return res.json({ accessToken: newAccessToken });
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        console.warn('[security] refresh token expirado');
        return res.status(401).json({ error: 'Refresh token expirado' });
      }
      console.warn('[security] refresh token inválido:', error.message);
      return res.status(401).json({ error: 'Refresh token inválido' });
    }
  }

  async me(req, res) {
    try {
      const usuario = await UserModel.findById(req.usuarioId);

      if (!usuario) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }

      return res.json({
        id: usuario.id,
        nome: usuario.nome,
        telefone: usuario.telefone,
        perfil_id: usuario.perfil_id,
        perfil_nome: usuario.perfil_nome,
        nivel: usuario.nivel
      });
    } catch (error) {
      console.error('[security] erro ao buscar usuário:', error.message);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}

module.exports = new AuthController();
