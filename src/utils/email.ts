import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.mailtrap.io',
  port: 2525,
  auth: {
    user: 'your_mailtrap_user',
    pass: 'your_mailtrap_pass'
  }
});

export const sendEmail = async (to: string, subject: string, text: string, html: string) => {
  const mailOptions = {
    from: 'no-reply@yourdomain.com',
    to,
    subject,
    text,
    html
  };

  await transporter.sendMail(mailOptions);
};