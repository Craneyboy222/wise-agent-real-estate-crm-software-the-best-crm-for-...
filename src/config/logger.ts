/* Logging configuration */
import { createLogger, transports, format } from 'winston';

const logger = createLogger({
  level: ENVIRONMENT === 'production' ? 'error' : 'debug',
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`)
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'application.log' })
  ]
});

export default logger;