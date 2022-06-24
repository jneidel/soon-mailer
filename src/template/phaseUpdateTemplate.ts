import { phaseUpdateInputType } from "../type";
import { renderTemplates } from ".";
const render = renderTemplates.phaseUpdate;

export function phaseUpdateTemplate( data: phaseUpdateInputType ) {
  data = Object.assign( data, {
    baseUrl: process.env.APPLICATION_BASE_URL,
  } );

  return {
    subject: `Endava Application Status Update: ${data.phaseName}`,
    html   : render.html( data ),
    text   : render.text( data ),
  };
}
