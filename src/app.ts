import { config as loadEnvVars } from "dotenv";
import path from "path";
import { Connection as rabbitMq } from "./service/rabbit-mq";
import { firstContactController, phaseUpdateController } from "./controller";
import Mailer from "./service/Mailer";

loadEnvVars( { path: path.resolve( __dirname, "../.env" ) } );
loadEnvVars( { path: path.resolve( __dirname, "../.env.local" ), override: true } );

( async () => {
  const rabbitMqConnection = new rabbitMq( { ip: process.env.RABBIT_MQ_IP } );
  await rabbitMqConnection.open();

  const firstContactQueue = rabbitMqConnection.openQueue( process.env.QUEUE_FIRST_CONTACT || "firstContact" );
  const phaseUpdateQueue = rabbitMqConnection.openQueue( process.env.QUEUE_PHASE_UPDATE || "phaseUpdate" );

  const mailer = new Mailer( {
    from: process.env.MAILER_FROM_ADDRESS || `"Soon @ Endava" <no-reply@endava.com>`,
  } );

  await Promise.all( [
    firstContactQueue.create(),
    phaseUpdateQueue.create(),
    mailer.create(),
  ] );

  firstContactQueue.setController( firstContactController( mailer ) );
  firstContactQueue.listen();

  phaseUpdateQueue.setController( phaseUpdateController( mailer ) );
  phaseUpdateQueue.listen();
} )().catch( console.error );
