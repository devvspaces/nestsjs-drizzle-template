import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailService } from './email.service';
import { TemplateService } from './services/template.service';
import { SmtpEmailProvider } from './providers/smtp.provider';
import { SendGridEmailProvider } from './providers/sendgrid.provider';

@Module({
  providers: [
    EmailService,
    TemplateService,
    SmtpEmailProvider,
    SendGridEmailProvider,
    {
      provide: 'EMAIL_PROVIDER',
      useFactory: (configService: ConfigService, smtp: SmtpEmailProvider, sendgrid: SendGridEmailProvider) => {
        const provider = configService.get<string>('email.provider');
        return provider === 'sendgrid' ? sendgrid : smtp;
      },
      inject: [ConfigService, SmtpEmailProvider, SendGridEmailProvider],
    },
  ],
  exports: [EmailService],
})
export class EmailModule {}
