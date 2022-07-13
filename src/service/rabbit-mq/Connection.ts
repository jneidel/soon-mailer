import amqp from "amqplib";
import { Queue } from ".";
import RetryIntervalGenerator from "./RetryIntervalGenerator";
import { info, error } from "../Logger";

export class Connection {
  private connectionString: string;
  private _connection: any;

  constructor( connectionString = "127.0.0.1:5672" ) {
    this.connectionString = connectionString;
    info( "rabbitmq", `connection: ${connectionString}` );
  }

  get connection() {
    if ( this._connection === undefined )
      throw new Error( "RabbitMqConnection.open has not been called" );

    return this._connection;
  }

  private retryIntervalGenerator: Generator = RetryIntervalGenerator(); // eslint-disable-line no-undef
  async open() {
    const connect = async () => amqp.connect( `amqp://${this.connectionString}` );

    let connection: undefined|Error|any;
    do {
      const retryInterval = this.retryIntervalGenerator.next().value;
      if ( connection !== undefined )
        error( "rabbitmq", `connection error. Retrying in ${Math.round( retryInterval )}s` );

      await new Promise( resolve => setTimeout( () => resolve( true ), 1000 * retryInterval ) );
      connection = await connect().catch( err => err );
    } while ( connection instanceof Error );

    this._connection = connection;
    info( "rabbitmq", "connected" );
  }

  openQueue( queueName: string ) {
    return new Queue( this, queueName );
  }

  async createChannel() {
    return this.connection.createChannel();
  }
}
