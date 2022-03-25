FROM zachdeibert/typescript
RUN mkdir -p /app
COPY . /app/
WORKDIR /app
RUN npm install
RUN npm run build

ENV NODE_ENV=production
ENV RABBIT_MQ_IP=host.docker.internal
ENV MAILER_PROD_HOST=smtp.ethereal.email
ENV MAILER_PROD_PORT=587
ENV MAILER_PROD_STARTTLS=true
ENV MAILER_PROD_USER=fidel.runolfsson36@ethereal.email
ENV MAILER_PROD_PASS=8WZKYzJhxSApUpNcra

CMD npm run start-prod
