import pug from "pug" ;
import path from "path";

const templatesDirectoryPath = path.resolve( __dirname, "../..", "email-templates" );

const templatesNames = [
  "firstContact",
  "phaseUpdate",
  "passwordReset",
];
export const renderTemplates = templatesNames.map( name => {
  const htmlPath = path.resolve( templatesDirectoryPath, `${name}.pug` );
  const textPath = path.resolve( templatesDirectoryPath, `${name}.txt.pug` );

  return {
    [name]: {
      html: pug.compileFile( htmlPath ),
      text: pug.compileFile( textPath ),
    },
  };
} ).reduce( ( acc, cur ) => Object.assign( acc, cur ), {} );
