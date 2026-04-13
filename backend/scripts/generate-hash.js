// Script para gerar hash bcrypt da senha do dono
const bcrypt = require('bcrypt');

async function generatePasswordHash() {
  const password = 'Do040487';
  const saltRounds = 12;
  
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    console.log('Senha:', password);
    console.log('Hash bcrypt:', hash);
    console.log('\nCopie este hash para o schema.sql:');
    console.log(hash);
  } catch (error) {
    console.error('Erro:', error);
  }
}

generatePasswordHash();
