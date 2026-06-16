import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';

export interface SendSmsOptions {
  to: string;
  body: string;
  from?: string;
}

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);
  private readonly client: Twilio;
  private readonly defaultFrom: string;

  constructor(private configService: ConfigService) {
    const accountSid = this.configService.get<string>('twilio.accountSid');
    const authToken = this.configService.get<string>('twilio.authToken');
    this.defaultFrom = this.configService.get<string>('twilio.phoneNumber');

    this.client = new Twilio(accountSid, authToken);
  }

  async sendSms(options: SendSmsOptions): Promise<void> {
    try {
      const message = await this.client.messages.create({
        body: options.body,
        to: options.to,
        from: options.from || this.defaultFrom,
      });

      this.logger.log(`SMS sent successfully to ${options.to}. SID: ${message.sid}`);
    } catch (error) {
      this.logger.error(`Failed to send SMS: ${error.message}`, error.stack);
      throw error;
    }
  }

  async sendBulkSms(recipients: string[], body: string): Promise<void> {
    const promises = recipients.map((to) => this.sendSms({ to, body }));
    await Promise.all(promises);
  }
}
