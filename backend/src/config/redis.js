const redis = require('redis');
require('dotenv').config();

const client = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`
});

client.on('connect', () => {
  console.log('📦 Conectado ao Redis (Fila Omnichannel)');
});

client.on('error', (err) => {
  console.error('❌ Erro no cliente Redis', err);
});

async function connectRedis() {
  if (!client.isOpen) {
    await client.connect();
  }
}

connectRedis();

module.exports = client;
