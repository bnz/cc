FROM node:12.19-alpine As development

WORKDIR /usr/src/client

COPY package*.json ./

RUN npm install

COPY . .

CMD [ "npm", "run", "start" ]
