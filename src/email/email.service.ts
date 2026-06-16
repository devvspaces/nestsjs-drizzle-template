import { Injectable, Inject } from '@nestjs/common';
import { IEmailProvider, EmailOptions } from './interfaces/email-provider.interface';
import { TemplateService } from './services/template.service';

@Injectable()
export class EmailService {
  constructor(
    @Inject('EMAIL_PROVIDER')
    private readonly emailProvider: IEmailProvider,
    private readonly templateService: TemplateService,
  ) {}

  async sendEmail(options: EmailOptions): Promise<void> {
    return this.emailProvider.sendEmail(options);
  }

  async sendTemplateEmail(
    to: string | string[],
    subject: string,
    templateName: string,
    templateData: Record<string, any>,
  ): Promise<void> {
    const html = await this.templateService.compile(templateName, templateData);

    return this.emailProvider.sendEmail({
      to,
      subject,
      html,
    });
  }
}
