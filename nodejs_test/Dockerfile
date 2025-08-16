FROM node:latest
WORKDIR /usr/app
COPY . .
RUN npm i
RUN npm i -g nodemon ts-node
EXPOSE 3000
CMD ["npm", "start"]
