import { phaseUpdateInputType } from "../type";
import { firstContactInputValidator } from ".";

export function phaseUpdateInputValidator( data: phaseUpdateInputType ) {
  const sharedValidation = firstContactInputValidator( data );
  if ( sharedValidation !== null )
    return sharedValidation;

  if ( !data.phaseName )
    return "missing phaseName";

  return null;
}
