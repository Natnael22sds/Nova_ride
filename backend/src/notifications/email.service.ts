import { Resend } from "resend";


interface SendEmailOptions {

  to: string;

  subject: string;

  html: string;

}



const resend = new Resend(
  process.env.RESEND_API_KEY
);



export async function sendEmail(
  options: SendEmailOptions
) {


  const email = await resend.emails.send({

    from:
      process.env.EMAIL_FROM!,

    to:
      options.to,

    subject:
      options.subject,

    html:
      options.html

  });


  return email;

}