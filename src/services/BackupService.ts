import { exec } from 'child_process';

class BackupService {
  async createBackup(): Promise<void> {
    const command = `pg_dump -U $PGUSER -h $PGHOST -p $PGPORT -d $PGDATABASE -F c -b -v -f backup.dump`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw new Error('Backup failed.');
      }
      console.log('Backup completed successfully:', stdout);
    });
  }
}

export default new BackupService();