import Queue from 'bull';

export class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');
    this.processJobs();
  }

  public addJob(data: any) {
    this.jobQueue.add(data);
  }

  private processJobs() {
    this.jobQueue.process(async (job, done) => {
      try {
        // Process job logic
        done();
      } catch (error) {
        done(error);
      }
    });
  }
}
