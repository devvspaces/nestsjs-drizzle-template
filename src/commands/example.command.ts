import { Command, CommandRunner, Option } from 'nest-commander';
import { Logger } from '@nestjs/common';

interface ExampleCommandOptions {
  name?: string;
}

@Command({ name: 'example', description: 'An example command' })
export class ExampleCommand extends CommandRunner {
  private readonly logger = new Logger(ExampleCommand.name);

  async run(passedParams: string[], options?: ExampleCommandOptions): Promise<void> {
    const name = options?.name || 'World';
    this.logger.log(`Hello, ${name}!`);
    this.logger.log(`Passed parameters: ${passedParams.join(', ')}`);
  }

  @Option({
    flags: '-n, --name <name>',
    description: 'Name to greet',
  })
  parseName(val: string): string {
    return val;
  }
}
