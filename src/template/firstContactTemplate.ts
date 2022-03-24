import { firstContactInputType } from "../type";

export function firstContactTemplate( data: firstContactInputType ) {
  return {
    subject: "First Contact",
    text   : `Hi ${data.firstName} ${data.lastName}
You can access your applications status at:
https://127.0.0.1:8000/applicants/${data.uuid}`,
    html: `Hi ${data.firstName} ${data.lastName}
You can access your <b>applications status</b> <a href="https://127.0.0.1:8000/applicants/${data.uuid}">here</a>.`,
  };
}
