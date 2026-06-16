import { Module } from '@nestjs/common';
import { ExampleCommand } from './example.command';

@Module({
  providers: [ExampleCommand],
})
export class CommandsModule {}
