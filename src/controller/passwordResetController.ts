import Mailer from "../service/Mailer";
import { passwordResetTemplate } from "../template";
import { passwordResetInputType } from "../type";
import { passwordResetInputValidator } from "../validator";
import { error } from "../service/Logger";

export function passwordResetController( mailer: Mailer ) {
  return async ( data: passwordResetInputType ) => {
    const validationError = passwordResetInputValidator( data );
    if ( validationError !== null ) {
      error( `passwordReset validation error:${ validationError }\nFor input data:`, data );
      return;
    }

    data.url = data.url.split( "/" ).slice( 3 ).join( "/" ); // take off the host part of the url

    await mailer.send(
      mailer.formatEmailAddressUsername( data ),
      passwordResetTemplate( data )
    );
  };
}
