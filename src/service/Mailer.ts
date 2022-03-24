import nodemailer from "nodemailer";
import { mailDataType } from "../type";
import { firstContactInputType, phaseUpdateInputType } from "../type";

export default class Mailer {
  private transporter: any;
  private mailDefaults: object;

  constructor( defaults: object = {} ) {
    this.mailDefaults = defaults;
  }

  async create() {
    const isProduction = ( process.env.NODE_ENV || "development" ) === "production";

    if ( isProduction ) {
      console.error( "production transporter not configured" );
      process.exit( 0 );
    } else {
      if ( process.env.NODEMAILER_TEST_ACCOUNT_USER ) {

        this.transporter = nodemailer.createTransport( {
          host: "smtp.ethereal.email",
          port: 587,
          auth: {
            user: process.env.NODEMAILER_TEST_ACCOUNT_USER,
            pass: process.env.NODEMAILER_TEST_ACCOUNT_PASS,
          },
        } );

      } else {
        const account = await nodemailer.createTestAccount();
        this.transporter = nodemailer.createTransport( {
          host  : account.smtp.host,
          port  : account.smtp.port,
          secure: account.smtp.secure,
          auth  : {
            user: account.user,
            pass: account.pass,
          },
        } );
      }
    }
  }

  async send( email: string, mailData: mailDataType ) {
    const mailOptions = Object.assign(
      this.mailDefaults,
      { to: email },
      mailData );

    const sentMail = await this.transporter.sendMail( mailOptions );
    if ( sentMail.accepted.length !== 1 ) {
      console.error( "mail sending unsuccessful", sentMail )
    }
  }

  formatEmailAddress( data: firstContactInputType|phaseUpdateInputType ) {
    return `"${data.firstName} ${data.lastName}" ${data.email}`;
  }
}
