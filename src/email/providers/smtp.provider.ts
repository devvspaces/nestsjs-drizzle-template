import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';
import { IEmailProvider, EmailOptions } from '../interfaces/email-provider.interface';

@Injectable()
export class SmtpEmailProvider implements IEmailProvider {
  private readonly logger = new Logger(SmtpEmailProvider.name);
  private transporter: Transporter;
  private defaultFrom: { email: string; name: string };

  constructor(private configService: ConfigService) {
    const smtpConfig = this.configService.get('email.smtp');

    this.transporter = nodemailer.createTransport({
      host: smtpConfig.host,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
      auth: smtpConfig.auth,
    });

    this.defaultFrom = smtpConfig.from;
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      const from = options.from || this.defaultFrom;
      const fromString = `"${from.name}" <${from.email}>`;

      await this.transporter.sendMail({
        from: fromString,
        to: Array.isArray(options.to) ? options.to.join(', ') : options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments,
      });

      this.logger.log(`Email sent successfully to ${options.to}`);
    } catch (error) {
      this.logger.error(`Failed to send email: ${error.message}`, error.stack);
      throw error;
    }
  }
}
