import { Queue, Worker, QueueScheduler } from 'bullmq';

const queue = new Queue('tasks');
const scheduler = new QueueScheduler('tasks');

export function addToQueue(name: string, data: any): void {
  try {
    queue.add(name, data);
    console.log(`Task added to queue: ${name}`);
  } catch (error) {
    console.error('Error adding to queue:', error);
  }
}

export function processQueue(name: string, callback: Function): void {
  new Worker(name, async job => {
    try {
      await callback(job);
      console.log(`Task processed: ${job.id}`);
    } catch (error) {
      console.error('Error processing task:', error);
    }
  });
}