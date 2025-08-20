import { Request } from 'express';

export class AuditLogService {
  static logSecurityEvent(req: Request, message: string) {
    console.log(`[${new Date().toISOString()}] - ${message} - IP: ${req.ip}`);
    // Implement a real logging mechanism here
  }
}