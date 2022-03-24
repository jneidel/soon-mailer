import { phaseUpdateInputType } from "../type";

export function phaseUpdateTemplate( data: phaseUpdateInputType ) {
  return {
    subject: `Status Update: ${data.phaseName}`,
    text   : `Hi ${data.firstName} ${data.lastName}
Your status changed, you are now in: ${data.phaseName}
You can access your applications status at:
https://127.0.0.1:8000/applicants/${data.uuid}`,
    html: `Hi ${data.firstName} ${data.lastName}
Your status changed, you are now in: <b>${data.phaseName}</b>
You can access your applications status <a href="https://127.0.0.1:8000/applicants/${data.uuid}">here</a>.`,
  };
}
