import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sgMail from '@sendgrid/mail';
import { IEmailProvider, EmailOptions } from '../interfaces/email-provider.interface';

@Injectable()
export class SendGridEmailProvider implements IEmailProvider {
  private readonly logger = new Logger(SendGridEmailProvider.name);
  private defaultFrom: { email: string; name: string };

  constructor(private configService: ConfigService) {
    const sendgridConfig = this.configService.get('email.sendgrid');
    sgMail.setApiKey(sendgridConfig.apiKey);
    this.defaultFrom = sendgridConfig.from;
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      const from = options.from || this.defaultFrom;

      const msg: sgMail.MailDataRequired = {
        to: options.to,
        from: {
          email: from.email,
          name: from.name,
        },
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments?.map((att) => ({
          content: Buffer.isBuffer(att.content)
            ? att.content.toString('base64')
            : Buffer.from(att.content).toString('base64'),
          filename: att.filename,
          type: att.contentType,
        })),
      };

      await sgMail.send(msg);
      this.logger.log(`Email sent successfully via SendGrid to ${options.to}`);
    } catch (error) {
      this.logger.error(`Failed to send email via SendGrid: ${error.message}`, error.stack);
      throw error;
    }
  }
}
