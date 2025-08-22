import { Request, Response, NextFunction } from 'express';
import { UserRole, Permissions } from '../types/auth';

export const authorizeRole = (requiredRole: UserRole) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    if (userRole >= requiredRole) {
      next();
    } else {
      res.sendStatus(403);
    }
  };
};

export const authorizePermission = (permission: Permissions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user.permissions.includes(permission)) {
      next();
    } else {
      res.sendStatus(403);
    }
  };
};
