/* TypeScript types */
export interface User {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
}

export interface Contact {
  contactID: number;
  userID: number;
  name: string;
  email: string;
  phone: string;
}

export interface Lead {
  leadID: number;
  userID: number;
  contactID: number;
  status: string;
}

export interface Task {
  taskID: number;
  userID: number;
  title: string;
  dueDate: Date;
  status: string;
}