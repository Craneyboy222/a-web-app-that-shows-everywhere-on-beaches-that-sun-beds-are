/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  time: '02:00', // Time of day to perform backup
  storageLocation: '/backups/', // Directory path for storing backups
  retentionPeriod: 30, // Number of days to retain backups
  enableEncryption: true, // Whether to encrypt backups
  encryptionAlgorithm: 'AES-256',
  notificationEmail: 'admin@beachapp.com' // Email for backup success/failure notifications
};