# Soon Mailer

> Microservice to process message queues for sending mail

[![Docker Image Version](https://img.shields.io/docker/v/jneidel/soon-mailer?style=flat-square&label=docker&nbsp;image)](https://hub.docker.com/r/jneidel/soon-mailer/tags)

## Queues

### firstContact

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

### phaseUpdate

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
## Env Variables

See defaults and examples in [`.env`](.env).

To overwrite variables in production add them to `.env.local` or pass them to
the docker container.

## Mail testing

Send testing mails can be viewed through [ethereal.email](https://ethereal.email/messages).
The credentials can be found in [.env](.env).

## Logs

The logs can be found in `logs` as `combined.log` for everything and `error.log`
for just errors.

##In the mailer repo:

`npm install`
`npm run watch`

##To register your changes in the template

`npm run build`

##To trigger the sending of mails

`node dist/send-test.js`

## Attribution

Social icons by [Icon8](https://icons8.com)