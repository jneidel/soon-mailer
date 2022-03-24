import Mailer from "../service/Mailer";
import { firstContactTemplate } from "../template";
import { firstContactInputType } from "../type";
import { firstContactInputValidator } from "../validator";

export function firstContactController( mailer: Mailer ) {
  return async ( data: firstContactInputType ) => {
    const validationError = firstContactInputValidator( data );
    if ( validationError !== null ) {
      console.error( "firstContact validation error:", validationError, "\nFor input data:", data );
      return;
    }

    await mailer.send(
      mailer.formatEmailAddress( data ),
      firstContactTemplate( data )
    );
  };
}
