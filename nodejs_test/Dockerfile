FROM node:24.6-alpine AS builder
WORKDIR /usr/app
COPY package.json package-lock.json ./
RUN npm i
COPY . .
EXPOSE 3000

FROM node:24.6-alpine
WORKDIR /usr/app
COPY . .
CMD ["npm", "start"]
