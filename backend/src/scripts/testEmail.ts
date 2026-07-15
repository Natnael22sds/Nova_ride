import "dotenv/config";

import transporter from "../notifications/mailer";

console.log("SMTP_HOST:", process.env.SMTP_HOST);
console.log("SMTP_PORT:", process.env.SMTP_PORT);
console.log("SMTP_USER:", process.env.SMTP_USER);

async function main() {
  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: "test@example.com",
    subject: "NovaRide Email Test",
    text: "Congratulations! Your email system is working."
  });

  console.log(info);
}

main();