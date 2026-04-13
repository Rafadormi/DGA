FROM node:20-alpine

WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante do código
COPY . .

# Expõe a porta definida no .env (default 3000)
EXPOSE 3000

# Comando para rodar em desenvolvimento
CMD ["npm", "run", "dev"]
