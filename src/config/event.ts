/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 100,
  defaultTimeout: 30000, // 30 seconds
  errorHandling: {
    logErrors: true,
    notifyOnCritical: true,
    notificationEmail: 'devops@example.com'
  }
};