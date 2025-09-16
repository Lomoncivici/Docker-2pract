FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

EXPOSE 5000

CMD ["node", "index.mjs"]

#FROM node:18-alpine — лёгкий образ Linux + Node.
#WORKDIR /app — все последующие команды/пути относительны этой папки.
#COPY package*.json ./ + npm ci — быстрый и воспроизводимый инсталл зависимостей.
#EXPOSE 5000 — документируем внутренний порт (проброс наружу делаем в compose).
#CMD [...] — процесс по умолчанию в контейнере.