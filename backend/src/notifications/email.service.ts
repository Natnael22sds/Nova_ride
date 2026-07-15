import transporter from "./mailer";


interface SendEmailOptions {

  to: string;

  subject: string;

  html: string;

}



export async function sendEmail(
  options: SendEmailOptions
) {

  const email = await transporter.sendMail({

    from:
      process.env.SMTP_FROM,

    to:
      options.to,

    subject:
      options.subject,

    html:
      options.html

  });


  return email;

}