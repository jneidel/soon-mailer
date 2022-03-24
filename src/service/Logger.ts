import path from "path";
import { createLogger, format, transports } from "winston";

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
  ],
} );

if ( process.env.NODE_ENV !== "production" ) {
  Logger.add( new transports.Console( {
    format: format.combine(
      format.colorize(),
      format.simple()
    ),
  } ) );
}

export const { info } = Logger;
export const { error } = Logger;
