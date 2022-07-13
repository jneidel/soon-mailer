import { config as loadEnvVars } from "dotenv";
import path from "path";
import { Connection as rabbitMq } from "./service/rabbit-mq";
import { firstContactController, phaseUpdateController, passwordResetController } from "./controller";
import Mailer from "./service/Mailer";
import { info, error } from "./service/Logger";

loadEnvVars( { path: path.resolve( __dirname, "../.env" ) } );
loadEnvVars( { path: path.resolve( __dirname, "../.env.local" ), override: true } );
info( null, `Starting app in NODE_ENV=${  process.env.NODE_ENV}` );

process.on( "unhandledRejection", reason => {
  error( null, "Unhandled promise:", reason );
} );

( async () => {
  const rabbitMqConnection = new rabbitMq( process.env.RABBIT_MQ_CONNECTION );

  const mailer = new Mailer( {
    from: process.env.MAILER_FROM_ADDRESS || `"Soon @ Endava" <no-reply@endava.com>`,
  } );

  await Promise.all( [
    rabbitMqConnection.open(),
    mailer.create(),
  ] );

  const firstContactQueue = rabbitMqConnection.openQueue( process.env.QUEUE_FIRST_CONTACT || "firstContact" );
  const phaseUpdateQueue = rabbitMqConnection.openQueue( process.env.QUEUE_PHASE_UPDATE || "phaseUpdate" );
  const passwordResetQueue = rabbitMqConnection.openQueue( process.env.QUEUE_PASSWORD_RESET || "passwordReset" );

  await Promise.all( [
    firstContactQueue.create(),
    phaseUpdateQueue.create(),
    passwordResetQueue.create(),
  ] );

  firstContactQueue.setController( firstContactController( mailer ) );
  firstContactQueue.listen();

  phaseUpdateQueue.setController( phaseUpdateController( mailer ) );
  phaseUpdateQueue.listen();

  passwordResetQueue.setController( passwordResetController( mailer ) );
  passwordResetQueue.listen();
} )().catch( err => error( null, "Error:", err ) );
