FROM zachdeibert/typescript as build

ENV DIR=/app
WORKDIR $DIR

COPY package.json package-lock.json ./
RUN npm install

COPY tsconfig.json $DIR/
COPY email-templates $DIR/email-templates
COPY src $DIR/src

RUN npm run build \
  && npm prune --production

FROM bitnami/node as run
ENV DIR=/app
WORKDIR $DIR
COPY --from=build $DIR/node_modules node_modules
COPY --from=build $DIR/dist dist
COPY --from=build $DIR/package.json .
COPY --from=build $DIR/email-templates email-templates

ENV NODE_ENV=production \
  RABBIT_MQ_IP=host.docker.internal \
  MAILER_PROD_HOST=smtp.ethereal.email \
  MAILER_PROD_PORT=587 \
  MAILER_PROD_STARTTLS=true \
  MAILER_PROD_USER=fidel.runolfsson36@ethereal.email \
  MAILER_PROD_PASS=8WZKYzJhxSApUpNcra

CMD npm run start-prod
