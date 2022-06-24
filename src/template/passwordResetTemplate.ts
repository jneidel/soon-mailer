import { passwordResetInputType } from "../type";
import { renderTemplates } from ".";
const render = renderTemplates.passwordReset;

export function passwordResetTemplate( data: passwordResetInputType ) {
  data = Object.assign( data, {
    baseUrl: process.env.APPLICATION_BASE_URL,
  } );

  return {
    subject: "Soon @ Endava Password Reset",
    html   : render.html( data ),
    text   : render.text( data ),
  };
}
