import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { QueueModule } from './queue/queue.module';
import { EmailModule } from './email/email.module';
import { SmsModule } from './sms/sms.module';
import { LoggingModule } from './logging/logging.module';
import { SecurityModule } from './security/security.module';
import { CommandsModule } from './commands/commands.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    QueueModule,
    EmailModule,
    SmsModule,
    LoggingModule,
    SecurityModule,
    CommandsModule,
    HealthModule,
  ],
})
export class AppModule {}
