import { firstContactInputType } from "../type";
import { renderFirstContactHtml, renderFirstContactText } from ".";

export function firstContactTemplate( data: firstContactInputType ) {
  data = Object.assign( data, {
    baseUrl: process.env.APPLICATION_BASE_URL
  } );

  return {
    subject: "Soon @ Endava",
    html   : renderFirstContactHtml( data ),
    text   : renderFirstContactText( data ),
  };
}
