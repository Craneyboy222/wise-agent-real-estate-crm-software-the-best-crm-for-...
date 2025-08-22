/**
 * Represents a user in the system.
 */
export interface User {
  userId: number;
  name: string;
  email: string;
  passwordHash: string;
  /**
   * The subscription tier of the user.
   */
  subscriptionTier: 'Basic' | 'Professional' | 'Enterprise';
}

/**
 * Represents a contact associated with a user.
 */
export interface Contact {
  contactId: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
}

/**
 * Represents a lead in the system.
 */
export interface Lead {
  leadId: number;
  userId: number;
  contactId: number;
  status: string;
}

/**
 * Represents a task associated with a user.
 */
export interface Task {
  taskId: number;
  userId: number;
  title: string;
  dueDate: Date;
  status: string;
}