import { Connection } from ".";
import { info, error } from "../Logger";

export class Queue {
  connection: Connection;
  queueName: string;
  private _channel: any = undefined;
  private _controller: Function|undefined = undefined;

  constructor( conn: Connection, queueName: string ) {
    this.connection = conn;
    this.queueName = queueName;
  }

  async create() {
    this._channel = await this.connection.createChannel();
  }
  get channel() {
    if ( this._channel === undefined )
      throw new Error( "Queue.create has not been called" );

    return this._channel;
  }

  setController( func: Function ) {
    this._controller = func;
  }
  get controller() {
    if ( this._controller === undefined )
      throw new Error( "Queue.setController has not been called" );

    return this._controller;
  }

  listen() {
    const { channel, queueName } = this;

    channel.assertQueue( queueName, {
      durable: true,
    } );
    channel.prefetch( 1 );
    info( "rabbitmq", `listening to queue: ${queueName}` );

    channel.consume( queueName, async ( msg: any ) => {
      const messageContent = msg.content.toString( "utf8" );
      info( "rabbitmq", `[${queueName}] received message: ${messageContent}` );
      try {
        const jsonContent = JSON.parse( messageContent );

        this.controller( jsonContent )
          .catch( err => {
            error( "rabbitmq", "Error in handling controller:", err );
          } ).then( () => {
            channel.ack( msg );
          } );
      } catch ( err: any ) {
        error( "rabbitmq", `Invalid json content for message: ${messageContent}:`, err );
      }
    } );
  }

  async send( destinationQueueName: String, data: any ) {
    const { channel } = this;

    await channel.sendToQueue(
      destinationQueueName,
      Buffer.from( JSON.stringify( data ) )
    );
  }
}
