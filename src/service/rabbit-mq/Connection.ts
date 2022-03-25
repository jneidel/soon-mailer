import amqp from "amqplib";
import { Queue } from ".";
import RetryIntervalGenerator from "./RetryIntervalGenerator";
import { info, error } from "../Logger";

export class Connection {
  private ip: string;
  private port: number;
  private _connection: any;

  constructor( providedOptions: object = {} ) {
    const defaults = {
      ip  : "127.0.0.1",
      port: 5672,
    };
    const options = Object.assign( defaults, providedOptions );

    this.ip = options.ip;
    this.port = options.port;
  }

  get connection() {
    if ( this._connection === undefined )
      throw new Error( "RabbitMqConnection.open has not been called" );

    return this._connection;
  }

  private retryIntervalGenerator: Generator = RetryIntervalGenerator(); // eslint-disable-line no-undef
  async open() {
    const connect = async () => amqp.connect( `amqp://${this.ip}:${this.port}` );

    let connection: undefined|Error|any;
    do {
      const retryInterval = this.retryIntervalGenerator.next().value;
      if ( connection !== undefined )
        error( `RabbitMq Connection error. Retrying in ${Math.round( retryInterval )} secs` );

      await new Promise( resolve => setTimeout( () => resolve( true ), 1000 * retryInterval ) );
      connection = await connect().catch( err => err );
    } while ( connection instanceof Error );

    this._connection = connection;
    info( "Successfully connected to rabbitmq" );
  }

  openQueue( queueName: string ) {
    return new Queue( this, queueName );
  }

  async createChannel() {
    return this.connection.createChannel();
  }
}
