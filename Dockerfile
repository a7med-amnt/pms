FROM node:
FROM node:22-alpine

WORKDIR /app

COPY package*.json .

RUN npm i --production

RUN npm i -g @nestjs/cli

COPY . .

EXPOSE 3000

CMD ["npm", "run", "build", "&", "npm", "run", "start:prod"]

