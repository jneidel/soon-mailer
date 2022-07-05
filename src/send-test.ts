import "dotenv/config";
import * as rabbitMq from "./service/rabbit-mq";

( async () => {
  const rabbitMqConnection = new rabbitMq.Connection( process.env.RABBIT_MQ_CONNECTION );
  await rabbitMqConnection.open();

  let queueToTest: string;
  queueToTest = "stop bothering me eslint and ts";

  // queueToTest = "first-contact";
  // queueToTest = "phase-update";
  queueToTest = "reset-user-password";

  const queue = rabbitMqConnection.openQueue( queueToTest );
  await queue.create();

  const firstContactData: any = {
    email    : "uff@jneidel.com",
    uuid     : "1eca9e96-7020-6088-a06e-d7f3fd8298ad",
    firstName: "Jonathan",
    lastName : "Neidel",
  };

  const phaseUpdateData: any = {
    email    : "uff@jneidel.com",
    uuid     : "1eca9e96-7020-6088-a06e-d7f3fd8298ad",
    firstName: "Jonathan",
    lastName : "Neidel",
    phaseName: "Technical Interview Passed",
  };

  const passwordResetData: any = {
    email   : "test@jneidel.com",
    username: "jneidel",
    url     : "https://git.exozet.com/soon-at-endava/soon-at-endava",
  };

  let sendPromise: any;
  switch ( queueToTest ) {
    case "first-contact":
      sendPromise = queue.send( queueToTest, firstContactData );
      break;
    case "phase-update":
      sendPromise = queue.send( queueToTest, phaseUpdateData );
      break;
    case "reset-user-password":
      sendPromise = queue.send( queueToTest, passwordResetData );
      break;
  }
  sendPromise
    .then( () => console.log( `message put into queue: ${  queueToTest}` ) )
    .catch( () => console.log( "putting message into queue failed" ) );

  setTimeout( () => {
    process.exit( 0 );
  }, 500 );
} )();
