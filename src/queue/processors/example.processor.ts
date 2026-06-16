import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';

export interface ExampleJobData {
  message: string;
}

@Processor('example-queue')
export class ExampleProcessor extends WorkerHost {
  private readonly logger = new Logger(ExampleProcessor.name);

  async process(job: Job<ExampleJobData>): Promise<any> {
    this.logger.log(`Processing job ${job.id} with data: ${JSON.stringify(job.data)}`);

    // Add your job processing logic here
    await new Promise((resolve) => setTimeout(resolve, 1000));

    this.logger.log(`Job ${job.id} completed`);
    return { status: 'completed', jobId: job.id };
  }
}
