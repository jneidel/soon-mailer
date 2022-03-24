import pug from "pug" ;
import path from "path";

const templatesDirectoryPath = path.resolve( __dirname, "../..", "email-templates" );

const firstContactHtmlTemplatePath = path.resolve( templatesDirectoryPath, "firstContact.pug" );
const firstContactTextTemplatePath =  path.resolve( templatesDirectoryPath, "firstContact.txt.pug" );

export const renderFirstContactHtml = pug.compileFile( firstContactHtmlTemplatePath );
export const renderFirstContactText = pug.compileFile( firstContactTextTemplatePath );

const phaseUpdateHtmlTemplatePath = path.resolve( templatesDirectoryPath, "phaseUpdate.pug" );
const phaseUpdateTextTemplatePath =  path.resolve( templatesDirectoryPath, "phaseUpdate.txt.pug" );

export const renderPhaseUpdateHtml = pug.compileFile( phaseUpdateHtmlTemplatePath );
export const renderPhaseUpdateText = pug.compileFile( phaseUpdateTextTemplatePath );
