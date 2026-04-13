FROM node:20-alpine

WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante do código
COPY . .

# Expõe a porta padrão do Vite (5173)
EXPOSE 5173

# Comando para rodar o Vite aceitando conexões externas (--host)
CMD ["npm", "run", "dev", "--", "--host"]
