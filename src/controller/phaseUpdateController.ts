import Mailer from "../service/Mailer";
import { phaseUpdateTemplate } from "../template";
import { phaseUpdateInputType } from "../type";
import { phaseUpdateInputValidator } from "../validator";
import { error } from "../service/Logger";

export function phaseUpdateController( mailer: Mailer ) {
  return async ( data: phaseUpdateInputType ) => {
    const validationError = phaseUpdateInputValidator( data );
    if ( validationError !== null ) {
      error( `phaseUpdate validation error:${  validationError  }\nFor input data:`, data );
      return;
    }

    await mailer.send(
      mailer.formatEmailAddressFirstLast( data ),
      phaseUpdateTemplate( data )
    );
  };
}
