import amqp from "amqplib";
import { Queue } from ".";

export class Connection {
  private ip: string;
  private port: number;
  private _connection: any = undefined;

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

  async open() {
    this._connection = await amqp.connect( `amqp://${this.ip}:${this.port}` );
  }

  openQueue( queueName: string ) {
    return new Queue( this, queueName );
  }

  async createChannel() {
    return this.connection.createChannel();
  }
}
