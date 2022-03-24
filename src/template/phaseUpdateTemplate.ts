import { phaseUpdateInputType } from "../type";
import { renderPhaseUpdateHtml, renderPhaseUpdateText } from ".";

export function phaseUpdateTemplate( data: phaseUpdateInputType ) {
  return {
    subject: `Endava Application Status Update: ${data.phaseName}`,
    text   : renderPhaseUpdateText( data ),
    html   : renderPhaseUpdateHtml( data ),
  };
}
