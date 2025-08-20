import { Request, Response, NextFunction } from 'express';

interface RolePermissions {
  [key: string]: string[];
}

const rolePermissions: RolePermissions = {
  'admin': ['read', 'write', 'delete'],
  'provider': ['read', 'write'],
  'user': ['read']
};

export const checkPermissions = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    if (!rolePermissions[userRole] || !rolePermissions[userRole].includes(requiredPermission)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};