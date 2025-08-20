import { Queue, Worker, QueueScheduler } from 'bullmq';
import { connection } from './redisConnection';

const queueName = 'taskQueue';

export const taskQueue = new Queue(queueName, { connection });
new QueueScheduler(queueName, { connection });

export const addTaskToQueue = async (name: string, data: any) => {
  try {
    await taskQueue.add(name, data);
  } catch (error) {
    console.error('Queue add task error:', error);
  }
};

export const processQueue = (name: string, processor: (job: any) => Promise<void>) => {
  try {
    new Worker(queueName, async (job) => {
      if (job.name === name) {
        await processor(job);
      }
    }, { connection });
  } catch (error) {
    console.error('Queue process error:', error);
  }
};