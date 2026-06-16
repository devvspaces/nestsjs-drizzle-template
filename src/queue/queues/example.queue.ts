import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { ExampleJobData } from '../processors/example.processor';

@Injectable()
export class ExampleQueue {
  constructor(
    @InjectQueue('example-queue')
    private readonly queue: Queue<ExampleJobData>,
  ) {}

  async addJob(data: ExampleJobData) {
    return await this.queue.add('example-job', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
    });
  }
}
