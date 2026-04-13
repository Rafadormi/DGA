const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const [, token] = authHeader.split(' ');

    if (!token) {
      return res.status(401).json({ error: 'Token malformado' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.usuarioId = decoded.id;
    req.usuarioPerfil = decoded.perfil_id;
    req.usuarioNivel = decoded.nivel;

    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

module.exports = authMiddleware;
