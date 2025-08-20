import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = async () => {
  const backupFile = `backup_${new Date().toISOString().split('T')[0]}.sql`;
  const command = `pg_dump ${process.env.DATABASE_URL} > ${backupFile}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      Logger.error(`Error executing backup: ${stderr}`);
      throw error;
    }
    Logger.info(`Database backup successful: ${backupFile}`);
  });
};