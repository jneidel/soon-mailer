import nodemailer from "nodemailer";
import { mailDataType } from "../type";
import { error } from "./Logger";

export default class Mailer {
  private transporter: any;
  private mailDefaults: object;

  constructor( defaults: object = {} ) {
    this.mailDefaults = defaults;
  }

  async create() {
    const isProduction = ( process.env.NODE_ENV || "development" ) === "production";

    if ( isProduction ) {
      const { MAILER_HOST, MAILER_PORT, MAILER_STARTTLS, MAILER_USER, MAILER_PASS }: any = process.env;

      this.transporter = nodemailer.createTransport( {
        host  : MAILER_HOST,
        port  : MAILER_PORT,
        secure: !MAILER_STARTTLS,
        auth  : {
          user: MAILER_USER,
          pass: MAILER_PASS,
        },
      } );
    } else {
      const { MAILER_TEST_USER, MAILER_TEST_PASS } = process.env;
      if ( MAILER_TEST_USER ) {
        this.transporter = nodemailer.createTransport( {
          host: "smtp.ethereal.email",
          port: 587,
          auth: {
            user: MAILER_TEST_USER,
            pass: MAILER_TEST_PASS,
          },
        } );
      } else { // use random test account - cant look at mails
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
    if ( sentMail.accepted.length !== 1 )
      error( "mail sending unsuccessful", sentMail );

  }

  formatEmailAddressFirstLast( data: {
  firstName: string;
  lastName: string;
  email: string;
} ) {
    return `"${data.firstName} ${data.lastName}" ${data.email}`;
  }
  formatEmailAddressUsername( data: {
  username: string;
  email: string;
} ) {
    return `"${data.username}" ${data.email}`;
  }
}
