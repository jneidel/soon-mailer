import Mailer from "../service/Mailer";
import { firstContactTemplate } from "../template";
import { firstContactInputType } from "../type";
import { firstContactInputValidator } from "../validator";
import { error } from "../service/Logger";

export function firstContactController( mailer: Mailer ) {
  return async ( data: firstContactInputType ) => {
    const validationError = firstContactInputValidator( data );
    if ( validationError !== null ) {
      error( "first-contact", "validation error:", validationError );
      return;
    }

    await mailer.send(
      mailer.formatEmailAddressFirstLast( data ),
      firstContactTemplate( data )
    );
  };
}
