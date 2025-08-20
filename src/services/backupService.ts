import schedule from 'node-schedule';
import { exec } from 'child_process';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  public scheduleBackup() {
    schedule.scheduleJob('0 0 * * *', () => {
      this.performBackup();
    });
  }

  private performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error}`);
        return;
      }
      console.log('Backup successful:', stdout);
    });
  }
}
