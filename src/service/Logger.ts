import path from "path";
import { createLogger, format, transports } from "winston";
import chalk from "chalk";

const logsDirectory = path.resolve( __dirname, "../../logs" );
const errorLogPath = path.resolve( logsDirectory, "error.log" );
const combinedLogPath = path.resolve( logsDirectory, "combined.log" );

export const Logger = createLogger( {
  level : "info",
  format: format.combine(
    format.timestamp( {
      format: "YYYY-MM-DD HH:mm:ss",
    } ),
    format.json(),
  ),
  transports: [
    new transports.File( { filename: errorLogPath, level: "error" } ), // only errors
    new transports.File( { filename: combinedLogPath } ), // all logs
    new transports.Console( {
      format: format.combine(
        format.colorize(),
        format.simple()
      ),
    } ),
  ],
} );

function handleTag( tag: string|null ) {
  switch ( tag ) {
    case "rabbitmq":
      return `${chalk.bgYellow.black( "[rabbitmq]" )  } `;
    case "smtp":
      return `${chalk.bgBlue.white( "[SMTP]" )  } `;
    case null:
      return "";
    default:
      return `[${tag}] `;
  }
}
function handleMsg( msg: string ) {
  switch ( msg ) {
    case "connected":
      return chalk.bgGreen.black( "connected" );
    default:
      return msg;
  }
}

export function info( tag: string|null, msg: string, obj: any = null ) {
  if ( obj )
    return Logger.info( `${handleTag( tag )}${handleMsg( msg )}`, obj );
  else
    return Logger.info( `${handleTag( tag )}${handleMsg( msg )}` );
}
export function error( tag: string|null, msg: string, obj: any = null ) {
  if ( obj )
    return Logger.error( `${handleTag( tag )}${handleMsg( msg )}`, obj );
  else
    return Logger.error( `${handleTag( tag )}${handleMsg( msg )}` );
}
