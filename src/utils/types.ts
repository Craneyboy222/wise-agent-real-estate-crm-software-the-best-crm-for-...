export type User = {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
};

export type Contact = {
  contactID: number;
  userID: number;
  name: string;
  email: string;
  phone: string;
};

export type Lead = {
  leadID: number;
  userID: number;
  contactID: number;
  status: string;
};

export type Task = {
  taskID: number;
  userID: number;
  title: string;
  dueDate: string;
  status: string;
};