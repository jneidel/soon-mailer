import { passwordResetInputType } from "../type";

export function passwordResetInputValidator( data: passwordResetInputType ) {
  if ( !data )
    return "no data provided";

  if ( !data.username )
    return "missing username";

  if ( !data.url )
    return "missing url";
  if ( !data.url.match( /^https?:\/\/.+?\// ) )
    return "invalid url";

  if ( !data.email )
    return "missing email";
  if ( !data.email.match( /@.+\./ ) )
    return "invalid email";
  return null;
}
