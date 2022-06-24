import { firstContactInputType } from "../type";
import { renderTemplates } from ".";
const render = renderTemplates.firstContact;

export function firstContactTemplate( data: firstContactInputType ) {
  data = Object.assign( data, {
    baseUrl: process.env.APPLICATION_BASE_URL,
  } );

  return {
    subject: "Welcome to your Endava application process",
    html   : render.html( data ),
    text   : render.text( data ),
  };
}
