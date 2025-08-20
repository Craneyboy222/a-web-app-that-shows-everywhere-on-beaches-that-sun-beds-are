import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

export class EmailService {
  private transporter;

  constructor(private logger: Logger) {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.example.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  async sendEmail(to: string, subject: string, text: string, html: string) {
    try {
      const info = await this.transporter.sendMail({
        from: process.env.SMTP_FROM || 'no-reply@example.com',
        to,
        subject,
        text,
        html
      });
      this.logger.info('Email sent', { messageId: info.messageId });
    } catch (error) {
      this.logger.error('Error sending email', { error });
      throw new Error('Email delivery failed');
    }
  }
}