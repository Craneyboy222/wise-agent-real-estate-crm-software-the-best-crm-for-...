import fs from 'fs';
import path from 'path';

const logFilePath = path.join(__dirname, '../../logs/audit.log');

export const logSecurityEvent = (event: string) => {
  const logEntry = `${new Date().toISOString()} - ${event}\n`;
  fs.appendFileSync(logFilePath, logEntry);
};

// Hook into relevant parts of your application to log security events
