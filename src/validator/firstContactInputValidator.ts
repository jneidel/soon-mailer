import { firstContactInputType } from "../type";

export function firstContactInputValidator( data: firstContactInputType ) {
  if ( !data )
    return "no data at all delivered";

  if ( !data.firstName )
    return "missing firstName";
  if ( !data.lastName )
    return "missing lastName";

  if ( !data.email )
    return "missing email";
  if ( !data.email.match( /@.+\./ ) )
    return "not a valid email";

  return null;
}
