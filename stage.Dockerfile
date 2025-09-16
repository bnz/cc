FROM registry.dyninno.net/dynatech/alpine-image/node22-runner-travel:1498038 As development

USER root

WORKDIR /usr/src/client

COPY client/package*.json ./

RUN npm install

COPY client .

COPY StatusMonitor ./public/StatusMonitor

RUN cat .env > ./.env

RUN npm run build:stage

RUN pwd && ls -la

#Main Build 
FROM registry.dyninno.net/dynatech/alpine-image/node22:1497948 as main

WORKDIR /usr/share/nginx/html

RUN rm -rf /usr/share/nginx/html/*

COPY --from=development /usr/src/client/build .
COPY --from=development /usr/src/client/public/index.html .

RUN pwd && ls -la

COPY --from=development /usr/src/client/docker/nginx.conf /etc/nginx/conf.d/default.conf

RUN echo "daemon off;" >> /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx"]

