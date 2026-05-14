const nodemailer = require('nodemailer');

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      : undefined
  });
}

exports.sendEmail = async ({ to, subject, html }) => {
  if (!process.env.SMTP_HOST || !process.env.EMAIL_FROM) {
    console.warn(`Email skipped: ${subject} -> ${to}`);
    return;
  }

  await createTransport().sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html
  });
};
