import nodemailer from "nodemailer";
import { mailDataType } from "../type";
import { firstContactInputType, phaseUpdateInputType } from "../type";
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
      const { MAILER_PROD_HOST, MAILER_PROD_PORT, MAILER_PROD_STARTTLS, MAILER_PROD_USER, MAILER_PROD_PASS }: any = process.env;

      this.transporter = nodemailer.createTransport( {
        host  : MAILER_PROD_HOST,
        port  : MAILER_PROD_PORT,
        secure: !MAILER_PROD_STARTTLS,
        auth  : {
          user: MAILER_PROD_USER,
          pass: MAILER_PROD_PASS,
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

  formatEmailAddress( data: firstContactInputType|phaseUpdateInputType ) {
    return `"${data.firstName} ${data.lastName}" ${data.email}`;
  }
}
