# Soon Mailer

> Microservice to process message queues for sending mail

[![Docker Image Version](https://img.shields.io/docker/v/jneidel/soon-mailer?style=flat-square&label=docker%20image)](https://hub.docker.com/r/jneidel/soon-mailer/tags)

## Queues

### `QUEUE_FIRST_CONTACT`

Send the applicant a first contact mail.

**Input:**

```json
{
  "email": "applicants email address",
  "uuid": "applicants uuid",
  "firstName": "first name",
  "lastName": "last name"
}
```

The name of this queue can be configured through the `QUEUE_FIRST_CONTACT`
environmental variable.

### `QUEUE_PHASE_UPDATE`

Notify the applicant of a status update (a change of phase).

**Input:**

```json
{
  "email": "applicants email address",
  "uuid": "applicants uuid",
  "firstName": "first name",
  "lastName": "last name",
  "phaseName": "name of the phase"
}
```

The name of this queue can be configured through the `QUEUE_PHASE_UPDATE`
environmental variable.

### `QUEUE_PASSWORD_RESET`

Send a password reset url to a user that who has forgotten their password.

**Input:**

```json
{
  "email": "users email address",
  "username": "name of the user",
  "url": "password reset url, as full url"
}
```

The name of this queue can be configured through the `QUEUE_PASSWORD_RESET`
environmental variable.

## Env Variables

See defaults and examples in [`.env`](.env).

To overwrite variables in production add them to `.env.local` or pass them to
the docker container.

## Logs

The logs can be found in `logs` as `combined.log` for everything and `error.log`
for just errors.

## Development

### Install

```sh
npm install
```

### Build the project

To build or rebuild the templates:

```sh
npm run build
```

Continuously:

```sh
npm run watch
```

Send a test email into the queue:

```sh
node dist/send-test.js
```

## Attribution

Social icons by [Icon8](https://icons8.com)
