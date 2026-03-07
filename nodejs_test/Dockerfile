FROM node:24.6-alpine AS builder
WORKDIR /usr/app
COPY package*.json .
RUN npm i

FROM node:24.6-alpine
EXPOSE 3000
WORKDIR /usr/app
COPY . .
CMD ["npm", "start"]
