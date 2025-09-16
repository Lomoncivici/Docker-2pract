FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 8954

CMD ["npm", "run", "dev", "--", "--host"]

#npm ci — чистая установка зависимостей.
#EXPOSE 8954 — укажем порт Vite.
#--host — Vite слушает на 0.0.0.0, иначе из контейнера снаружи не достучаться.