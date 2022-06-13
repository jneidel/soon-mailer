import "dotenv/config";
import * as rabbitMq from "./service/rabbit-mq";

( async () => {
  const rabbitMqConnection = new rabbitMq.Connection( { ip: process.env.RABBIT_MQ_IP } );
  await rabbitMqConnection.open();

  let queueToTest: string;
  queueToTest = "stop bothering me eslint and ts";

  queueToTest = "first-contact";
  // queueToTest = "phase-update";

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

  await queue.send( queueToTest, queueToTest == "firstContact" ? firstContactData : phaseUpdateData );

  setTimeout( () => {
    process.exit( 0 );
  }, 500 );
} )();
