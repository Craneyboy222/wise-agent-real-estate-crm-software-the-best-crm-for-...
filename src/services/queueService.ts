/* Queue service with job processing */
import { Queue, Worker } from 'bullmq';

export class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('jobQueue');
    this.processJobs();
  }

  public async addJob(jobName: string, data: any) {
    try {
      await this.queue.add(jobName, data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  }

  private processJobs() {
    new Worker('jobQueue', async job => {
      try {
        // Logic to process each job
        console.log(`Processing job: ${job.name}`);
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });
  }
}