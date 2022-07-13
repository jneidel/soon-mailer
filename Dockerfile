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

ENV NODE_ENV=production
ENV FORCE_COLOR=3

CMD npm run start-prod
