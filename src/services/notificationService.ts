import { EventEmitter } from 'events';
import { Logger } from '../utils/logger';

export class NotificationService extends EventEmitter {
  constructor(private logger: Logger) {
    super();
  }

  sendNotification(userId: number, message: string) {
    try {
      this.emit('notification', { userId, message });
      this.logger.info('Notification sent', { userId, message });
    } catch (error) {
      this.logger.error('Error sending notification', { error });
      throw new Error('Notification delivery failed');
    }
  }

  onNotification(callback: (data: { userId: number; message: string }) => void) {
    this.on('notification', callback);
  }
}