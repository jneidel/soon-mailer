import "dotenv/config";
import { Connection as rabbitMq } from "./service/rabbit-mq";
import { firstContactController } from "./controller";

( async () => {
  const rabbitMqConnection = new rabbitMq( { ip: process.env.RABBIT_MQ_IP } );
  await rabbitMqConnection.open();

  const firstContactQueue = rabbitMqConnection.openQueue( process.env.QUEUE_FIRST_CONTACT || "firstContact" );
  firstContactQueue.setController( firstContactController );

  await Promise.all( [
    firstContactQueue.create(),
  ] );

  firstContactQueue.listen();
} )();
