# Soon Mailer

> Microservice to process message queues for sending mail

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

To overwrite variables in production add them to `.env.local`.
