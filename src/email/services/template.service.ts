import { Injectable } from '@nestjs/common';
import * as Handlebars from 'handlebars';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class TemplateService {
  private templateCache: Map<string, HandlebarsTemplateDelegate> = new Map();

  async compile(templateName: string, data: Record<string, any>): Promise<string> {
    let template = this.templateCache.get(templateName);

    if (!template) {
      const templatePath = path.join(
        process.cwd(),
        'src',
        'email',
        'templates',
        `${templateName}.hbs`,
      );
      const templateContent = await fs.readFile(templatePath, 'utf-8');
      template = Handlebars.compile(templateContent);
      this.templateCache.set(templateName, template);
    }

    return template(data);
  }

  clearCache() {
    this.templateCache.clear();
  }
}
