import "dotenv/config";
import * as rabbitMq from "./service/rabbit-mq";

( async () => {
  const rabbitMqConnection = new rabbitMq.Connection( { ip: process.env.RABBIT_MQ_IP } );
  await rabbitMqConnection.open();

  const queueName = process.env.QUEUE_FIRST_CONTACT || "firstContact";
  const queue = rabbitMqConnection.openQueue( queueName );
  await queue.create();

  const req: any = {
    "test": "ok",
  };

  await queue.send( queueName, req );

  setTimeout( () => {
    process.exit( 0 );
  }, 500 );
} )();
