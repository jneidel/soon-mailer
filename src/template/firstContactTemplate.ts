import { firstContactInputType } from "../type";
import { renderFirstContactHtml, renderFirstContactText } from ".";

export function firstContactTemplate( data: firstContactInputType ) {
  return {
    subject: "Soon @ Endava",
    text   : renderFirstContactHtml( data ),
    html   : renderFirstContactText( data ),
  };
}
