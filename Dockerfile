FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPP . .

EXPOSE 5000

CMD ["node", "index.js"]
