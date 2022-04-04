import { phaseUpdateInputType } from "../type";
import { renderPhaseUpdateHtml, renderPhaseUpdateText } from ".";

export function phaseUpdateTemplate( data: phaseUpdateInputType ) {
  data = Object.assign( data, {
    baseUrl: process.env.APPLICATION_BASE_URL,
  } );

  return {
    subject: `Endava Application Status Update: ${data.phaseName}`,
    text   : renderPhaseUpdateText( data ),
    html   : renderPhaseUpdateHtml( data ),
  };
}
